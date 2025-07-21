import { Map } from 'models/game/map';
import { GameDto } from 'dtos/game/game-dto';
import { Unit } from './unit';

export class Game {
  map: Map;

  constructor(gameDto: GameDto) {
    this.map = new Map(gameDto.map);
    for (const redUnit of gameDto.red_units) {
      this.map.fields[redUnit.position[1]][redUnit.position[0]].unit = new Unit(redUnit, true);
    }
    for (const blueUnit of gameDto.blue_units) {
      this.map.fields[blueUnit.position[1]][blueUnit.position[0]].unit = new Unit(blueUnit, false);
    }
  }
}
