import { Injectable } from '@angular/core';
import { v4 as uuidv4 } from 'uuid';

@Injectable({ providedIn: 'root' })
export class ClientIdService {
  private _clientIdKey = 'client_id';

  getClientId(): string {
    let id = localStorage.getItem(this._clientIdKey);
    if (!id) {
      id = uuidv4();
      localStorage.setItem(this._clientIdKey, id);
    }
    return id;
  }
}
