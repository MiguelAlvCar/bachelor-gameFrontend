import { BehaviorSubject } from 'rxjs';
import { Action, ListDataAction as DataListAction, SingleDataAction } from 'store/action';
import { Identifiable } from 'models/share/idenfifiable';

export const LOAD = 'LOAD';
export const ADD = 'ADD';
export const EDIT = 'EDIT';
export const REMOVE = 'REMOVE';

export class Store<T extends Identifiable> {
  items_: T[] = [];
  items$ = new BehaviorSubject<T[]>([]);

  dispatch(action: Action) {
    if (action.type == LOAD){
      this.items_ = this._load(this.items_, action as DataListAction) as T[];
    }
    else{
      this.items_ = this._reduce(this.items_, action as SingleDataAction) as T[];
    }
    this.items$.next(this.items_);
  }

  _reduce(items: T[], action: SingleDataAction) {
    switch (action.type) {
      case ADD:
        return [...items.filter(item => item.id != action.data.id), action.data];
      case EDIT:
        return items.map(item => {
          const editedTask = action.data;
          if (item.id !== editedTask.id) {
            return item;
          }
          return editedTask;
        });
      case REMOVE:
        return items.filter(task => task.id !== action.data.id);
      default:
        return items;
    }
  }

  _load(items: T[], action: DataListAction) {
    return [...action.data];
  }
}
