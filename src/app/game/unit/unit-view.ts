import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import {CommonModule} from '@angular/common';

import { Unit } from 'models/game/unit';
import { GameService } from 'services/game.service';
import { UnitType } from 'dtos/game/unit/unit-type';
import { Tertiary } from 'models/share/tertiary';

@Component({
  selector: 'app-unit-view',
  imports: [CommonModule],
  templateUrl: './unit-view.html',
  styleUrl: './unit-view.scss'
})
export class UnitView implements OnChanges {
  @Input() unit!: Unit;
  @Input() isSelected = false;
  UnitType = UnitType;
  Tertiary = Tertiary;
  OrganisationLevel?: Tertiary;

  constructor(private gameService: GameService){ }

  ngOnChanges(changes: SimpleChanges){
    if (changes['unit']){
      if (this.unit.organisation > this.gameService.limit_organisation_attack!)
        this.OrganisationLevel = Tertiary.GREEN
      else if (this.unit.organisation > this.gameService.limit_organisation_retreat!)
        this.OrganisationLevel = Tertiary.YELLOW
      else
        this.OrganisationLevel = Tertiary.RED
    }
  }

  onMouseDown(event: MouseEvent): void {
    if (event.button === 0) {
      this.gameService.selectUnit(this.unit);
    }
  }
}
