import { UnitType } from "dtos/game/unit/unit-type";
import { Identifiable } from 'models/share/idenfifiable';

export interface UnitDto extends Identifiable {
  life: number;
  organisation: number;
  type: UnitType;
  position: [number, number];
  movement: number;
}
