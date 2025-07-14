import { Field } from 'models/map/Field';
import { Identifiable } from 'models/share/idenfifiable';

export interface Map extends Identifiable {
  fields: Field[][];
}
