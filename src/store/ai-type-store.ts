import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

import { Id } from 'models/share/idenfifiable';
import { AiTypeDto } from 'dtos/configuration/ai_type';

@Injectable({ providedIn: 'root' })
export class AiTypeStore {
  aiTypes_ = new Map<Id, AiTypeDto>();
  aiTypes$ = new Subject<AiTypeDto[]>();

  load(newAiTypes: AiTypeDto[]){
    this.aiTypes_.clear();
    newAiTypes.forEach(aiType => {
      this.aiTypes_.set(aiType.id!, aiType);
    });
    this.aiTypes$.next(newAiTypes);
  }
}
