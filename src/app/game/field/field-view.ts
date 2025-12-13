import { Component, Input, HostListener } from '@angular/core';
import {CommonModule} from '@angular/common';

import { Field } from 'models/game/field';
import { UnitView } from 'app/game/unit/unit-view';
import { GameService } from 'services/game.service';

@Component({
  selector: 'app-field-view',
  imports: [CommonModule, UnitView],
  templateUrl: './field-view.html',
  styleUrl: './field-view.scss'
})
export class FieldView {
  @Input() field!: Field;
  @Input() isSelectable = false;
  @Input() isRedOccupied?: boolean = undefined;

  constructor(private gameService: GameService){ }

  @HostListener('contextmenu', ['$event'])
  onComponentClick(event: MouseEvent) {
    event.preventDefault();
    if (this.isSelectable){
      this.gameService.move(this.field.position);
    }
  }
}
