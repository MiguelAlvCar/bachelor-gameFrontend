import { RouterModule } from '@angular/router';
import {FormsModule} from '@angular/forms';
import {CommonModule} from '@angular/common';

import { Component, OnInit, OnDestroy } from '@angular/core';
import { SocketService } from './socket.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-root',
  imports: [FormsModule, CommonModule, RouterModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements OnInit,  OnDestroy  {

  message: string = '';
  messages: { text: string; user: string }[] = [];
  sub!: Subscription;

  constructor(private socketService: SocketService) { }

  ngOnInit() {
    this.socketService.connect();
    this.sub = this.socketService.onMessage().subscribe(msg => {
      this.messages.push(msg);
    });
  }

  send() {
    this.socketService.sendMessage({ text: this.message, user: 'Max' });
    this.message = '';
  }

  ngOnDestroy() {
    this.sub.unsubscribe();
    this.socketService.disconnect();
  }
}
