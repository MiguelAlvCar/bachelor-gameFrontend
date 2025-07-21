import { Identifiable } from 'models/share/idenfifiable';

export const LOAD = 'LOAD';
export const ADD = 'ADD';
export const EDIT = 'EDIT';
export const REMOVE = 'REMOVE';

export type ActionType = typeof  LOAD | typeof  ADD | typeof  EDIT | typeof  REMOVE;

export interface Action {
  type: ActionType;
  data: Identifiable | Identifiable[];
}

export interface ListDataAction{
  type: ActionType;
  data: Identifiable[];
}

export interface SingleDataAction{

  type: ActionType;
  data: Identifiable;
}
