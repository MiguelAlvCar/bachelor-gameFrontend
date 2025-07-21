import { FieldDto } from 'dtos/game/field/field-dto';
import { FieldType } from 'dtos/game/field/field_type';
import { Unit } from 'models/game/unit';

export class Field {
  type: FieldType;
  unit?: Unit;

  constructor(fieldDto: FieldDto) {
    this.type = fieldDto.type;
  }
}
