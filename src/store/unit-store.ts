import { Subject } from 'rxjs';
import { Id } from 'models/share/idenfifiable';
import { UnitDto } from 'dtos/game/unit/unit-dto';
import { Position } from 'models/share/position';

export class UnitStore {
  units_ = new Map<Id, UnitDto>();
  editUpdates$ = new Subject<UnitDto[]>();
  removeUpdates$ = new Subject<UnitDto[]>();

  load(newUnits: UnitDto[]){
    this.units_.clear();
    newUnits.forEach(unit => {
      this.units_.set(unit.id!, unit);
    });
    this.editUpdates$.next(newUnits);
  }

  edit(editedUnits: UnitDto[]){
    editedUnits.forEach(unit => {
      this.units_.set(unit.id!, unit);
    });
    this.editUpdates$.next(editedUnits);
  }
}
