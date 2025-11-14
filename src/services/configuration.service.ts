import { Injectable } from '@angular/core';
import { Observable, Subscription, Subject } from 'rxjs';
import { HttpClient } from '@angular/common/http';

import {BASE_URL} from 'services/base_url';
import { GameFormDto } from 'dtos/configuration/game_form_dto';

@Injectable({ providedIn: 'root' })
export class ConfigurationService {
  game_form$ = new Subject<GameFormDto[]>();

  constructor(private http: HttpClient) { }

  loadConfiguration (){
    this.http.get<GameFormDto[]>(`${BASE_URL}configuration`)
      .subscribe(aiTypes =>
        this.game_form$.next(aiTypes)
      );
  }
}
