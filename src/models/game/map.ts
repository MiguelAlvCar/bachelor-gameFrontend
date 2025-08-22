import { MapDto } from 'dtos/game/map-dto';
import { Field } from 'models/game/field';

export class Map {
  fields: Field[][] = [];

  constructor(mapDto: MapDto) {
    for (let rowNumber = 0; rowNumber < mapDto.fields.length; rowNumber++) {
      let row: Field[] = [];
      for (let colNumber = 0; colNumber < mapDto.fields[rowNumber].length; colNumber++) {
        const fieldDto = mapDto.fields[rowNumber][colNumber];
        row.push(new Field(fieldDto, [rowNumber, colNumber]));
      }
      this.fields.push(row);
    }
  }
}
