import { FieldDto } from 'dtos/game/field/field-dto';
import { Identifiable } from 'models/share/idenfifiable';

export interface MapDto extends Identifiable{
  fields: FieldDto[][];
}
