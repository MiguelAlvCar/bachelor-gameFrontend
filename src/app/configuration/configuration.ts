import { Component, ViewChild } from '@angular/core';
import {NgForm} from '@angular/forms';
import {FormsModule} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import { ConfigurationDto } from 'models/configuration/configuration_dto';
import { MapService } from 'services/map.service'


@Component({
  selector: 'app-configuration',
  imports: [ FormsModule ],
  templateUrl: './configuration.html',
  styleUrl: './configuration.scss'
})
export class Configuration {
  @ViewChild(NgForm) form!: NgForm;

  configuration: ConfigurationDto = { }

  constructor(private router: Router, private route: ActivatedRoute, private mapService: MapService) { }

  createGame(value: ConfigurationDto) {

    this.mapService.createGame().subscribe(gameId => {
      const relativeUrl = `game/${gameId}`;
      this.router.navigate([relativeUrl]);
    });
  }
}
