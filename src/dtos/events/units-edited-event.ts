import { UnitDto } from 'dtos/game/unit/unit-dto';

export interface UnitsEditedEvent {
  red_units: UnitDto[];
  blue_units: UnitDto[];
}

