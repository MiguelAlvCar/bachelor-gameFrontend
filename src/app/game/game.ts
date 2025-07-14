import { Component } from '@angular/core';
import { MapService } from 'services/map.service'
import { Map } from 'models/map/map'
import { Observable } from 'rxjs';
import { ActivatedRoute } from '@angular/router';
import { filter, map, mergeMap } from 'rxjs/operators';
import {CommonModule} from '@angular/common';
import { Field } from "./field/field";

@Component({
  selector: 'app-game',
  imports: [CommonModule, Field],
  templateUrl: './game.html',
  styleUrl: './game.scss'
})
export class Game {
  map$?: Observable<Map | undefined>;

  constructor(private mapService: MapService, private route: ActivatedRoute) { }

  ngOnInit() {
    this.map$ = this.route.params
      .pipe(
        map(params => params['id']),
        filter(id => id !== undefined),
        mergeMap(id => this.mapService.maps$
          .pipe(
            map(maps => maps.find(updatedMap => updatedMap.id == id)))));
  }
}
