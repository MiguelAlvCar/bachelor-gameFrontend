import { Injectable } from '@angular/core';
import { io, Socket } from 'socket.io-client';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SocketService {
  private socket: Socket;
  private readonly url = 'http://localhost:8000';  // oder produktive URL

  constructor() {
    this.socket = io(this.url);
  }

  // Verbindung
  connect(): void {
    this.socket.connect();
  }

  disconnect(): void {
    this.socket.disconnect();
  }

  // Nachricht senden
  sendMessage(data: { text: string; user: string }) {
    this.socket.emit('send_message', data);
  }

  // Nachricht empfangen
  onMessage(): Observable<{ text: string; user: string }> {
    return new Observable(observer => {
      this.socket.on('receive_message', (data) => {
        observer.next(data);
      });
    });
  }
}
