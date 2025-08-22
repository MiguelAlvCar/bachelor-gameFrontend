import { FieldDto } from 'dtos/game/field/field-dto';
import { FieldType } from 'dtos/game/field/field_type';
import { Unit } from 'models/game/unit';
import { Position } from 'models/share/position';

export class Field {
  position: Position;
  type: FieldType;
  unit?: Unit;
  isSelectable: boolean = false;

  constructor(fieldDto: FieldDto, position: Position) {
    this.type = fieldDto.type;
    this.position = position;
  }
}
