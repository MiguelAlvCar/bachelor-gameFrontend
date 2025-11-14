import { FormFieldDto } from 'dtos/configuration/form_field_dto';

export interface GameFormDto {
  game_name: string;
  fields: FormFieldDto[];
}
