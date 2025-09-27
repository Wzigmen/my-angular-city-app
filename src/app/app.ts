import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { CityInfoComponent } from './city-info/city-info.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CityInfoComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('my-angular-city-app');
}
