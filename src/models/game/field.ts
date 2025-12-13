import { TerrainDto } from 'dtos/game/terrain/terrain_dto';
import { TerrainType } from 'dtos/game/terrain/terrain_type';
import { Unit } from 'models/game/unit';
import { Position } from 'models/share/position';

export class Field {
  position: Position;
  type: TerrainType;
  unit?: Unit;
  isSelectable: boolean = false;
  isRedOccupied?: boolean = undefined;

  constructor(fieldDto: TerrainDto, position: Position) {
    this.type = fieldDto.type;
    this.position = position;
  }
}
