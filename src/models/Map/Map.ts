import { Field } from 'models/map/Field';
import { Identifiable } from 'models/share/Idenfifiable';

export interface Map extends Identifiable {
  fields: Field[][];
}
