import { MapDto } from 'dtos/game/map-dto';
import { Identifiable } from 'models/share/idenfifiable';
import { UnitDto } from 'dtos/game/unit/unit-dto';

export interface GameDto extends Identifiable {
  map: MapDto;
  red_units: UnitDto[];
  blue_units: UnitDto[];
}
