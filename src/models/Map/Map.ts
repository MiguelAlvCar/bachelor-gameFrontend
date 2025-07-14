import { Field } from 'models/map/field';
import { Identifiable } from 'models/share/idenfifiable';

export interface Map extends Identifiable {
  fields: Field[][];
}
