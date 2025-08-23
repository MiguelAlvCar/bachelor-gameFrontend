import { Component, Input } from '@angular/core';
import {CommonModule} from '@angular/common';

import { GameService } from 'services/game.service';

@Component({
  selector: 'app-info-bar',
  imports: [CommonModule],
  templateUrl: './info-bar.html',
  styleUrl: './info-bar.scss'
})
export class InfoBar {
  @Input() isRedTurn!: boolean;
  @Input() isTurnButtonActive!: boolean;

  constructor(private gameService: GameService){ }

  onTurnButtonClicked(): void{
    this.gameService.nextTurn();
  }
}
