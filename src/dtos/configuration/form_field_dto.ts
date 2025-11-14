import { FieldType } from './field_type';

export interface FormFieldDto {
  key: string;
  label: string;
  type: FieldType;
  required: boolean;
  options?: string[];
}
