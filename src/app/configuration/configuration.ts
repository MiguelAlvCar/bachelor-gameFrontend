import { Component } from '@angular/core';
import {FormsModule} from '@angular/forms';
import {Router} from '@angular/router';
import { CommonModule } from '@angular/common';

import { ConfigurationDto } from 'dtos/configuration/configuration_dto';
import { GameService } from 'services/game.service'
import { AiTypeService } from 'services/ai-type.service';
import { AiTypeDto } from 'dtos/configuration/ai_type';

@Component({
  selector: 'app-configuration',
  imports: [ FormsModule, CommonModule ],
  templateUrl: './configuration.html',
  styleUrl: './configuration.scss'
})
export class Configuration {

  configuration: ConfigurationDto = { ai_type_id: null}
  aiTypes: AiTypeDto[] = []

  constructor(private router: Router,
    private gameService: GameService,
    aiTypeService: AiTypeService) {
      aiTypeService.loadAiTypes();
      aiTypeService.aiTypes$.subscribe(aiTypes =>{
        this.aiTypes = aiTypes
      });
    }

  createGame(value: ConfigurationDto) {
    this.gameService.createGame(this.configuration).subscribe(gameId => {
      const relativeUrl = `game/${gameId}`;
      this.router.navigate([relativeUrl]);
    });
  }
}
