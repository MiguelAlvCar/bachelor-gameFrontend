import { UnitType } from "dtos/game/unit/unit-type";
import { TerrainType } from 'dtos/game/terrain/terrain_type';

export interface UnitModifiers {
  unit_type: UnitType;
  movement: number;
  strengh: number;
  organisation_vulnerability: number;
  defend_terrain: [TerrainType, number][];
  attack_terrain: [TerrainType, number][];
  movement_bonus_terrain: [TerrainType, number][];
  attack_unit: [UnitType, number][];
}
