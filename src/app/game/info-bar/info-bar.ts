import { Component, Input } from '@angular/core';
import {CommonModule} from '@angular/common';

import { GameService } from 'services/game.service';
import { UnitType } from 'dtos/game/unit/unit-type';
import { TerrainType } from 'dtos/game/terrain/terrain_type';

@Component({
  selector: 'app-info-bar',
  imports: [CommonModule],
  templateUrl: './info-bar.html',
  styleUrl: './info-bar.scss'
})
export class InfoBar {
  @Input() isRedTurn!: boolean;
  @Input() isTurnButtonActive!: boolean;

  constructor(public gameService: GameService){ }

  get getSelectedUnitTypeName(): string {
    const type = this.gameService.selectedUnit?.type;
    return type !== undefined ? UnitType[type] : ' ';
  }

  get getTotalMovement(): string {
    const type = this.gameService.selectedUnit?.type;
    if (type === undefined)
      return ''
    return this.gameService.unitModificatorsDict.get(type)!.movement.toString()
  }

  get getStrengh(): string {
    const type = this.gameService.selectedUnit?.type;
    if (type === undefined)
      return ''
    return this.gameService.unitModificatorsDict.get(type)!.strengh.toString()
  }

  get getOrganisationVulneravility(): string {
    const type = this.gameService.selectedUnit?.type;
    if (type === undefined)
      return ''
    return this.gameService.unitModificatorsDict.get(type)!.organisation_vulnerability.toString()
  }

  get getAttackModifiers(): [string, number][] {
    const type = this.gameService.selectedUnit?.type;
    if (type === undefined)
      return []
    return this.gameService.unitModificatorsDict.get(type)!.attack_unit.map(attack => [UnitType[attack[0]], attack[1]])
  }

  get getAttackTerrainModifiers(): [string, number][] {
    const type = this.gameService.selectedUnit?.type;
    if (type === undefined)
      return []
    return this.gameService.unitModificatorsDict.get(type)!.attack_terrain.map(attack => [TerrainType[attack[0]], attack[1]])
  }

  get getDefendTerrainModifiers(): [string, number][] {
    const type = this.gameService.selectedUnit?.type;
    if (type === undefined)
      return []
    return this.gameService.unitModificatorsDict.get(type)!.defend_terrain.map(defend => [TerrainType[defend[0]], defend[1]])
  }

  onTurnButtonClicked(): void{
    this.gameService.nextTurn();
  }
}
