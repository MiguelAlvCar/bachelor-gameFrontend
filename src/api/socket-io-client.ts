import { Injectable } from '@angular/core';
import { io, Socket } from 'socket.io-client';
import { Observable } from 'rxjs';

import { ClientIdService } from 'services/client-id.service';
import {BASE_URL} from 'services/base_url';
import { Id } from 'models/share/idenfifiable';

@Injectable({
  providedIn: 'root'
})
export class SocketIoService {
  private socket?: Socket;

  constructor(private clientIdService: ClientIdService) { }

  connect(gameId: Id): void {
    const clientId = this.clientIdService.getClientId();
    this.socket = io(BASE_URL, {
      query: { user_id: clientId, game_id: gameId }
    });
    this.socket.connect();
  }

  disconnect(): void {
    this.socket!.disconnect();
  }

  sendMessage<T>(event: string, data: T): void;
  sendMessage(event: string): void;
  sendMessage<T>(event: string, data?: T): void{
    if (data !== undefined) {
      this.socket!.emit(event, data);
    } else {
      this.socket!.emit(event);
    }
  }

  onMessage<T>(event: string): Observable<T> {
    return new Observable(observer => {
      this.socket!.on(event, (data: T) => {
        observer.next(data);
      });
    });
  }
}
