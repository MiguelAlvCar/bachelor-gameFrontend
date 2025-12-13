export interface TurnChangedEvent {
  is_red_turn: boolean;
  turn_number: number;
  remaining_turns: number;
  game_value: number;
  movements: number[];
  organisations: number[];
}

