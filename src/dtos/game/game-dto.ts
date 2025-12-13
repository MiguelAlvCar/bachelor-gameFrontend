import { MapDto } from 'dtos/game/map-dto';
import { UnitDto } from 'dtos/game/unit/unit-dto';
import { Position } from 'models/share/position';

export interface GameDto {
  map: MapDto;
  red_units: UnitDto[];
  blue_units: UnitDto[];
  is_red_turn: boolean;
  is_red_player: boolean;
  has_ai: boolean
  blue_occupied_terrains: Position[]
  red_occupied_terrains: Position[]
}
