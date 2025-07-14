import { Injectable } from '@angular/core';
import { ActionType, ADD, EDIT, LOAD, REMOVE } from 'store/action';
import { BehaviorSubject, Observable } from 'rxjs';
import { Map } from 'models/map/map'
import { HttpClient } from '@angular/common/http';
import {BASE_URL} from 'services/base_url';
import { tap, map, catchError } from 'rxjs/operators';
import { Id } from 'models/share/idenfifiable'
import { MapStore } from 'store/stores';

@Injectable({
  providedIn: 'root'
})
export class MapService {

  maps$: BehaviorSubject<Map[]>;

  constructor(private http: HttpClient, private mapStore: MapStore) {
    this.maps$  = mapStore.items$;
  }

  createGame(): Observable<Id> {
    return this.http.get<Map>(`${BASE_URL}game`)
      .pipe(
        tap(newMap => {
          const action = { type: ADD as ActionType, data: newMap };
          this.mapStore.dispatch(action);
        }),
        map(newMap => newMap.id!),
        catchError(err => {
          throw err;
        })
    );
  }
}
