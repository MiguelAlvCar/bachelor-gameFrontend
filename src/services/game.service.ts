import { Injectable } from '@angular/core';
import { Observable, Subject } from 'rxjs';
import { GameDto } from 'dtos/game/game-dto';
import { HttpClient } from '@angular/common/http';
import { tap, map, catchError } from 'rxjs/operators';

import {BASE_URL} from 'services/base_url';
import { Id } from 'models/share/idenfifiable';
import { RedUnitStore, BlueUnitStore } from 'store/stores';
import { Game } from 'models/game/game';
import { Unit } from 'models/game/unit';
import { Position } from 'models/share/position';
import { Field } from 'models/game/field';
import { SocketIoService } from 'api/socket-io-client';
import { UnitsEditedEvent } from 'dtos/events/units-edited-event';
import { MoveCommand } from 'dtos/message/move-command';
import { TurnChangedEvent } from 'dtos/events/turn-change-event';
import { FinishedEvent } from 'dtos/events/finished-event';
import { UnitDto } from 'dtos/game/unit/unit-dto';
import { ConfigurationDto } from 'dtos/configuration/configuration_dto';
import { UnitModifiers } from 'dtos/game/rules/unit-modifiers';
import { Rules } from 'dtos/game/rules/rules';
import { UnitType } from "dtos/game/unit/unit-type";
import { OccupiedTerrainsEvent } from 'dtos/events/occupied-terrains-event';

@Injectable({ providedIn: 'root' })
export class GameService {
  _blueUnitPositions = new Map<Id, Position>();
  _redUnitPositions = new Map<Id, Position>();
  private _selectableFields: Field[] = [];
  private isUnitModificatorsLoaded = false;
  private gameDto?: GameDto;

  gameId?: Id;
  game = new Game();
  selectedUnit?: Unit;
  isRedTurn: boolean = false;
  isRedPlayer?: boolean;
  isFinished$ = new Subject<FinishedEvent>();
  turn_number: number = 0;
  remaining_turns: number = 0;
  has_ai: boolean = false;
  game_value: number | null = null;
  unitModificatorsDict = new Map<UnitType, UnitModifiers>();
  limit_organisation_attack?: number;
  limit_organisation_retreat?: number;
  red_ocupied_terrains: [number, number][] = []
  blue_ocupied_terrains: [number, number][] = []

  constructor(private http: HttpClient,
    private redUnitStore: RedUnitStore,
    private blueUnitStore: BlueUnitStore,
    private socketService: SocketIoService
  ) {
    blueUnitStore.editUpdates$.subscribe(units =>{
      this.updateUnits(units, this._blueUnitPositions, false);
    });
    redUnitStore.editUpdates$.subscribe(units =>{
      this.updateUnits(units, this._redUnitPositions, true);
    });

    this.http.get<Rules>(`${BASE_URL}rules`)
      .pipe(
        tap(rules => {
          this.limit_organisation_attack = rules.limit_organisation_attack;
          this.limit_organisation_retreat = rules.limit_organisation_retreat;
          rules.unit_modifiers.forEach(unitModificators => {
            this.unitModificatorsDict.set(unitModificators.unit_type, unitModificators);
          });
          this.isUnitModificatorsLoaded = true;
          if (this.gameDto != null)
            this.initializeGame(this.gameDto);
        }),
        catchError(err => {
          throw err;
        })
      )
      .subscribe();
  }

  createGame(configuration: ConfigurationDto): Observable<Id> {
    return this.http.post<GameDto>(`${BASE_URL}game`, configuration)
      .pipe(
        tap(newGame => this.initializeGame(newGame)),
        map(newGame => newGame.map.id!),
        catchError(err => {
          throw err;
        })
      );
  }

  getGame(id: number): void{
    this.http.get<GameDto>(`${BASE_URL}game/${id}`)
      .pipe(
        tap(game => {
          if (this.isUnitModificatorsLoaded)
            this.initializeGame(game);
          else
            this.gameDto = game}),
        catchError(err => {
          throw err;
        })
      )
      .subscribe();
  }

  selectUnit(unit: Unit) {
    if (this.selectedUnit == unit){
      this.unselect();
      return;
    }
    this.unselect();
    this.selectedUnit = unit;
    this.selectedUnit.isSelected = true;
    this.showSelectableFields();
  }

  move(position: Position){
    if (this.selectedUnit){
      this.socketService.sendMessage<MoveCommand>("move_command", {unit_index: this.selectedUnit.id , position: position});
    }
  }

  nextTurn(){
    this.socketService.sendMessage("next_turn_command");
  }

  private updateUnits(units: UnitDto[], unitPositions: Map<Id, Position>, isRed: boolean) {
    for (const unit of units) {
      const oldPosition = unitPositions.get(unit.id!)!;
      if (oldPosition == undefined){
        console.log("oldPosition == undefined")
        console.log(unit)
        console.log(unitPositions)
      }

      let currentField = this.game.map!.fields[oldPosition[0]][oldPosition[1]]

      if (unit.life <= 0){
        if (currentField.unit?.id == unit.id && isRed == currentField.unit?.isRed){
          if (this.game.map!.fields[oldPosition[0]][oldPosition[1]].unit?.isSelected)
            this.selectedUnit = undefined;
          this.game.map!.fields[oldPosition[0]][oldPosition[1]].unit = undefined;
        }
        continue;
      }

      const oldUnit = this.game.map!.fields[oldPosition[0]][oldPosition[1]].unit!;
      if (oldUnit == undefined){
        console.log("oldUnit == undefined")
        console.log(oldPosition)
      }
      const newUnit = new Unit(unit, isRed, this.unitModificatorsDict);
      if (oldUnit.isSelected && this.selectedUnit == oldUnit) {
        newUnit.isSelected = oldUnit.isSelected;
        this.selectedUnit = newUnit;
      }
      if (currentField.unit?.id == unit.id && isRed == currentField.unit?.isRed)
        currentField.unit = undefined;
      this.game.map!.fields[unit.position[0]][unit.position[1]].unit = newUnit;
      unitPositions.set(unit.id!, unit.position);
    }
  }

  private unselect(){
    while (this._selectableFields.length > 0){
      const field = this._selectableFields.pop();
      field!.isSelectable = false;
    }
    if (this.selectedUnit){
      this.selectedUnit.isSelected = false;
      this.selectedUnit = undefined;
    }
  }

  private showSelectableFields() {
    if (this.isRedTurn !== this.isRedPlayer! || this.selectedUnit?.isRed !== this.isRedTurn || this.selectedUnit?.movement <= 0)
      return

    let position: Position;
    if (!this.isRedTurn) {
      position = this._blueUnitPositions.get(this.selectedUnit.id)!;
    }
    else {
      position = this._redUnitPositions.get(this.selectedUnit.id)!;
    }
    this.http.get<Position[]>(`${BASE_URL}game/${this.gameId}/possible-fields`, {
      params: { x: position[0], y: position[1] }
    })
      .pipe(
        tap(positions => {
          if (this.isRedTurn === this.isRedPlayer! && this.selectedUnit?.isRed === this.isRedTurn && this.selectedUnit?.movement > 0){
            for (const [x, y] of positions) {
              const field = this.game.map!.fields[x][y];
              this._selectableFields.push(field);
              field.isSelectable = true;
            }
          }
        }),
        catchError(err => {
          throw err;
        })
      )
      .subscribe();
  }

  private initializeGame(game: GameDto) {
    this.turn_number = 0;
    this.game_value = 0;
    this.game.mapGame(game, this.unitModificatorsDict);

    game.blue_units.map(u => this._blueUnitPositions.set(u.id!,[u.position[0], u.position[1]]));
    game.red_units.map(u => this._redUnitPositions.set(u.id!,[u.position[0], u.position[1]]));

    this.blueUnitStore.load(game.blue_units);
    this.redUnitStore.load(game.red_units);

    this.isRedPlayer = game.is_red_player;
    this.isRedTurn = game.is_red_turn;
    this.gameId = game.map.id;
    this.has_ai = game.has_ai;

    this.blue_ocupied_terrains = game.blue_occupied_terrains;
    this.red_ocupied_terrains = game.red_occupied_terrains;
    this.blue_ocupied_terrains.forEach(position =>
      this.game.map!.fields[position[0]][position[1]].isRedOccupied = false
    );
    this.red_ocupied_terrains.forEach(position =>
      this.game.map!.fields[position[0]][position[1]].isRedOccupied = true
    );

    this.socketService.connect(this.gameId!);

    this.socketService.onMessage<UnitsEditedEvent>("units_edited")
      .subscribe(respond => {
        this.deselect_fields();
        console.log("units_edited")
        console.log(respond.red_units)
        console.log(respond.blue_units)
        if (respond.blue_units && respond.blue_units.length > 0) {
          this.blueUnitStore.edit(respond.blue_units);
        }
        if (respond.red_units && respond.red_units.length > 0) {
          this.redUnitStore.edit(respond.red_units);
        }
        this.showSelectableFields();
      });

    this.socketService.onMessage<TurnChangedEvent>("turn_changed")
      .subscribe(respond => {
        const oldIsRedTurn = this.isRedTurn;
        this.isRedTurn = respond.is_red_turn;
        this.turn_number = respond.turn_number;
        this.remaining_turns = respond.remaining_turns;
        this.game_value = respond.game_value;
        console.log("turn_changed")
        console.log(respond.is_red_turn)
        console.log(respond.organisations)
        if (respond.is_red_turn) {
          this.redUnitStore.update_movements_orgs(respond.movements, respond.organisations);
        }
        else {
          this.blueUnitStore.update_movements_orgs(respond.movements, respond.organisations);
        }

        if (oldIsRedTurn !== respond.is_red_turn){
          this.deselect_fields();
          this.showSelectableFields();
        }
      });

    this.socketService.onMessage<OccupiedTerrainsEvent>("occupied_terrains")
      .subscribe(respond => {
        this.blue_ocupied_terrains.forEach(position =>
          this.game.map!.fields[position[0]][position[1]].isRedOccupied = undefined
        );
        this.red_ocupied_terrains.forEach(position =>
          this.game.map!.fields[position[0]][position[1]].isRedOccupied = undefined
        );
        this.blue_ocupied_terrains = respond.blue_terrains;
        this.red_ocupied_terrains = respond.red_terrains;
        this.blue_ocupied_terrains.forEach(position =>
          this.game.map!.fields[position[0]][position[1]].isRedOccupied = false
        );
        this.red_ocupied_terrains.forEach(position =>
          this.game.map!.fields[position[0]][position[1]].isRedOccupied = true
        );
      });

    this.socketService.onMessage<FinishedEvent>("finished")
      .subscribe(respond =>{
        this.isFinished$.next(respond);
      });
  }

  private deselect_fields() {
    while (this._selectableFields.length > 0) {
      const field = this._selectableFields.pop();
      field!.isSelectable = false;
    }
  }

  dispose() {
    this.socketService.disconnect();
  }
}
