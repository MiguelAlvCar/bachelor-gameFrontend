import { Map } from 'models/map/map'
import { Store } from 'store/generic-store'
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class MapStore extends Store<Map> { }
