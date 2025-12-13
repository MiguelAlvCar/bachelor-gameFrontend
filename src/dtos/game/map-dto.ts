import { TerrainDto } from 'dtos/game/terrain/terrain_dto';
import { Identifiable } from 'models/share/idenfifiable';

export interface MapDto extends Identifiable{
  fields: TerrainDto[][];
}
