import { RouterModule } from '@angular/router';
import {FormsModule} from '@angular/forms';
import {CommonModule} from '@angular/common';

import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  imports: [FormsModule, CommonModule, RouterModule],
  template: '<router-outlet></router-outlet>'
})
export class App { }
