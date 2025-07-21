import { UnitType } from 'dtos/game/unit/unit-type';
import { UnitDto } from 'dtos/game/unit/unit-dto';

export class Unit {
  life: number;
  type: UnitType;
  isRed: boolean;

  constructor(unitDto: UnitDto, isRed: boolean) {
    this.type = unitDto.type;
    this.life = unitDto.life;
    this.isRed = isRed;
  }
}
