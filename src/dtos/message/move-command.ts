import { Position } from 'models/share/position';
import { Id } from 'models/share/idenfifiable';

export interface MoveCommand {
  unit_index: Id;
  position: Position;
}
