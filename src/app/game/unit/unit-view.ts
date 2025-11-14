import { Component, Input, Output, EventEmitter } from '@angular/core';
import {CommonModule} from '@angular/common';

import { Unit } from 'models/game/unit';
import { GameService } from 'services/game.service';
import { UnitType } from 'dtos/game/unit/unit-type';

@Component({
  selector: 'app-unit-view',
  imports: [CommonModule],
  templateUrl: './unit-view.html',
  styleUrl: './unit-view.scss'
})
export class UnitView {
  @Input() unit!: Unit;
  @Input() isSelected = false;
  UnitType = UnitType;

  constructor(private gameService: GameService){ }

  onMouseDown(event: MouseEvent): void {
    if (event.button === 0) {
      this.gameService.selectUnit(this.unit);
    }
  }
}
