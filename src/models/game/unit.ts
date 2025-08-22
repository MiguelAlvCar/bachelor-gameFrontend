import { UnitType } from 'dtos/game/unit/unit-type';
import { UnitDto } from 'dtos/game/unit/unit-dto';
import { Id } from 'models/share/idenfifiable';

export class Unit {
  life: number;
  type: UnitType;
  isRed: boolean;
  isSelected: boolean = false;
  id: Id;

  constructor(unitDto: UnitDto, isRed: boolean) {
    this.type = unitDto.type;
    this.life = unitDto.life;
    this.isRed = isRed;
    this.id = unitDto.id!;
  }
}
