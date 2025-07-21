import { UnitType } from "dtos/game/unit/unit-type";

export interface UnitDto {
  life: number;
  type: UnitType;
  position: [number, number];
}
