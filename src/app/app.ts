import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { Test } from './models/Test'

const BASE_URL = `http://127.0.0.1:8000/`;

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  public hola!: Test;

  constructor(private http: HttpClient) { }

  ngOnInit() {
    this.http.get<Test>(`${BASE_URL}`)
    .subscribe({
      next: t =>this.hola = t,
      error: e => { this.hola = { message: 'Error fetching data' } }
    });

  }
}
