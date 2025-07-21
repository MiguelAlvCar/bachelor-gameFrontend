import { Component, Input } from '@angular/core';
import {CommonModule} from '@angular/common';

import { Field } from 'models/game/field';
import { UnitView } from 'app/game/unit/unit-view'

@Component({
  selector: 'app-field-view',
  imports: [CommonModule, UnitView],
  templateUrl: './field-view.html',
  styleUrl: './field-view.scss'
})
export class FieldView {
  @Input() field!: Field;
}
