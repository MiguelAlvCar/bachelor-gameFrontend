import { Map as MapModel } from 'models/game/map';
import { GameDto } from 'dtos/game/game-dto';
import { Unit } from 'models/game/unit';
import { UnitModifiers } from 'dtos/game/rules/unit-modifiers';
import { UnitType } from "dtos/game/unit/unit-type";

export class Game {
  map?: MapModel;

  mapGame(gameDto: GameDto, unitModificatorsDict: Map<UnitType, UnitModifiers>) {
    this.map = new MapModel(gameDto.map);
    for (const redUnit of gameDto.red_units) {
      this.map.fields[redUnit.position[0]][redUnit.position[1]].unit = new Unit(redUnit, true, unitModificatorsDict);
    }
    for (const blueUnit of gameDto.blue_units) {
      this.map.fields[blueUnit.position[0]][blueUnit.position[1]].unit = new Unit(blueUnit, false, unitModificatorsDict);
    }
  }
}
