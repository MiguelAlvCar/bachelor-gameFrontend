import { UnitModifiers } from 'dtos/game/rules/unit-modifiers';

export interface Rules {
  unit_modifiers: UnitModifiers[];
  limit_organisation_attack: number;
  limit_organisation_retreat: number;
}
