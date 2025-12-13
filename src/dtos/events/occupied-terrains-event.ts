import { UnitDto } from 'dtos/game/unit/unit-dto';

export interface OccupiedTerrainsEvent {
  red_terrains: [number, number][];
  blue_terrains: [number, number][];
}

