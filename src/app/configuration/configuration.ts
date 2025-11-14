import { Component, OnInit } from '@angular/core';
import {ReactiveFormsModule} from '@angular/forms';
import {Router} from '@angular/router';
import { CommonModule } from '@angular/common';

import { ConfigurationDto } from 'dtos/configuration/configuration_dto';
import { GameService } from 'services/game.service'
import { ConfigurationService } from 'services/configuration.service';
import { Game } from 'models/game/game';
import { GameFormDto } from 'dtos/configuration/game_form_dto';
import { FormBuilder, FormGroup, FormControl, Validators } from '@angular/forms';
import { FieldType } from 'dtos/configuration/field_type';

@Component({
  selector: 'app-configuration',
  imports: [ ReactiveFormsModule, CommonModule ],
  templateUrl: './configuration.html',
  styleUrl: './configuration.scss'
})
export class Configuration implements OnInit {

  configuration: ConfigurationDto = { }
  gameForms: GameFormDto[] = [];

  form!: FormGroup;
  selectedGame?: GameFormDto;
  FieldType = FieldType;

  constructor(private router: Router,
    private gameService: GameService,
    private configurationService: ConfigurationService,
    private fb: FormBuilder) {
      configurationService.loadConfiguration();
      configurationService.game_form$.subscribe(game_forms =>{
        this.gameForms = game_forms;
      });
    }

  ngOnInit(): void {
    this.form = this.fb.group({
      selected_game: [null, Validators.required],
      fields: this.fb.group({})
    });
  }

  onGameChange(gameName: string) {
    this.selectedGame = this.gameForms.find(g => g.game_name === gameName);
    const group: any = {};

    this.selectedGame?.fields.forEach(f => {
      group[f.key] = ['', f.required ? Validators.required : []];
    });

    this.form.setControl('fields', this.fb.group(group));
  }

  submit() {
    console.log(this.form.value);
    this.gameService.createGame(this.form.value).subscribe(gameId => {
      const relativeUrl = `game/${gameId}`;
      this.router.navigate([relativeUrl]);
    });
  }
}
