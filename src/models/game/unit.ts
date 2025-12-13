import { UnitType } from 'dtos/game/unit/unit-type';
import { UnitDto } from 'dtos/game/unit/unit-dto';
import { Id } from 'models/share/idenfifiable';
import { UnitModifiers } from 'dtos/game/rules/unit-modifiers';
import { Tertiary } from 'models/share/tertiary';

export class Unit {
  id: Id;
  life: number;
  organisation: number;
  type: UnitType;
  isRed: boolean;
  isSelected: boolean = false;
  movement: number;
  restMovement: Tertiary;

  constructor(unitDto: UnitDto, isRed: boolean, unitModificatorsDict: Map<UnitType, UnitModifiers>) {
    this.id = unitDto.id!;
    this.type = unitDto.type;
    this.life = unitDto.life;
    this.organisation = unitDto.organisation;
    this.isRed = isRed;
    this.movement = unitDto.movement;
    if (this.movement <= 0)
      this.restMovement = Tertiary.RED;
    else {
      const unitType = unitModificatorsDict.get(unitDto.type);
      if (unitType != null && this.movement >= unitType.movement)
        this.restMovement = Tertiary.GREEN;
      else
        this.restMovement = Tertiary.YELLOW;
    }

  }
}
