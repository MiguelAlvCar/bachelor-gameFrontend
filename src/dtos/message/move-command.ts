import { Position } from 'models/share/position';
import { Id } from 'models/share/idenfifiable';

export interface MoveComand {
  unit_index: Id;
  position: Position;
}
