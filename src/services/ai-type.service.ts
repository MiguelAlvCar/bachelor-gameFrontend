import { Injectable } from '@angular/core';
import { Observable, Subscription, Subject } from 'rxjs';
import { HttpClient } from '@angular/common/http';

import {BASE_URL} from 'services/base_url';
import { AiTypeStore } from 'store/ai-type-store';
import { AiTypeDto } from 'dtos/configuration/ai_type';

@Injectable({ providedIn: 'root' })
export class AiTypeService {
  aiTypes$ = new Subject<AiTypeDto[]>();

  constructor(private http: HttpClient,
    private aiTypeStore: AiTypeStore
  ) {
    this.aiTypes$ = aiTypeStore.aiTypes$;
  }

  loadAiTypes (){
    this.http.get<AiTypeDto[]>(`${BASE_URL}ai-type`)
      .subscribe(aiTypes => this.aiTypeStore.load(aiTypes));
  }
}
