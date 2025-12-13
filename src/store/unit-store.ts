import { Subject } from 'rxjs';
import { Id } from 'models/share/idenfifiable';
import { UnitDto } from 'dtos/game/unit/unit-dto';

export class UnitStore {
  units_ = new Map<Id, UnitDto>();
  editUpdates$ = new Subject<UnitDto[]>();
  removeUpdates$ = new Subject<UnitDto[]>();

  load(newUnits: UnitDto[]){
    this.units_.clear();
    newUnits.forEach(unit => {
      if (unit.life > 0)
        this.units_.set(unit.id!, unit);
    });
    this.editUpdates$.next(newUnits);
  }

  edit(editedUnits: UnitDto[]){
    console.log("edit in store")
    console.log(editedUnits)
    editedUnits.forEach(unit => {
      if (unit.life <= 0)
        this.units_.delete(unit.id!)
      else
        this.units_.set(unit.id!, unit);
    });
    this.editUpdates$.next(editedUnits);
  }

  update_movements_orgs(movements: number[], organisations: number[]){
    const editedUnits: UnitDto[] = [];
    for (let i = 0; i < movements.length; i++) {
      const editedUnit = this.units_.get(i);
      if (editedUnit == undefined)
        continue
      editedUnit.movement = movements[i];
      editedUnit.organisation = organisations[i];
      this.units_.set(editedUnit.id!, editedUnit);
      editedUnits.push(editedUnit);
    }
    this.editUpdates$.next(editedUnits);


  }
}
