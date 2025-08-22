import { Map } from 'models/game/map';
import { GameDto } from 'dtos/game/game-dto';
import { Unit } from 'models/game/unit';

export class Game {
  map?: Map;

  mapGame(gameDto: GameDto) {
    this.map = new Map(gameDto.map);
    for (const redUnit of gameDto.red_units) {
      this.map.fields[redUnit.position[0]][redUnit.position[1]].unit = new Unit(redUnit, true);
    }
    for (const blueUnit of gameDto.blue_units) {
      this.map.fields[blueUnit.position[0]][blueUnit.position[1]].unit = new Unit(blueUnit, false);
    }
  }
}
