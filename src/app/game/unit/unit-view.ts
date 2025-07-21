import { Component, Input } from '@angular/core';
import {CommonModule} from '@angular/common';

import { Unit } from 'models/game/unit';

@Component({
  selector: 'app-unit-view',
  imports: [CommonModule],
  templateUrl: './unit-view.html',
  styleUrl: './unit-view.scss'
})
export class UnitView {
  @Input() unit!: Unit;
}
