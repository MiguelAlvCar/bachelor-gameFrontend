import { Component, Input } from '@angular/core';
import { FieldView } from "../field/field-view";
import { CommonModule } from '@angular/common';
import { Map } from 'models/game/map';

@Component({
  selector: 'app-map-view',
  imports: [CommonModule, FieldView],
  templateUrl: './map-view.html',
  styleUrl: './map-view.scss'
})
export class MapView {
  @Input() map!: Map;
}
