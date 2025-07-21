import { GameDto } from 'dtos/game/game-dto';
import { Store } from 'store/generic-store';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class MapStore extends Store<GameDto> { }
