import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-city-info',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="container">
      <!-- Интерполяция и пайпы -->
      <h1>{{ cityName | uppercase }}</h1>
      <p>Год основания: {{ foundedYear }}</p>
      
      <!-- Свойства и привязка -->
      <div [class]="isAncient ? 'ancient' : 'modern'">
        Возраст: {{ getAge() }} лет
      </div>
      
      <!-- Обработка событий -->
      <button (click)="toggleAncient()">
        {{ isAncient ? 'Современный вид' : 'Древний вид' }}
      </button>
      
      <!-- ngIf директива -->
      <div *ngIf="population > 0">
        <p>Население: {{ population | number }} человек</p>
        <p>Площадь: {{ area }} км²</p>
      </div>
      
      <!-- Двусторонняя привязка -->
      <div>
        <input [(ngModel)]="visitorName" placeholder="Ваше имя">
        <p *ngIf="visitorName">Добро пожаловать в {{ cityName }}, {{ visitorName }}!</p>
      </div>
      
      <!-- ngFor директива -->
      <h3>Достопримечательности:</h3>
      <ul>
        <li *ngFor="let sight of sights; let i = index">
          {{ i + 1 }}. {{ sight.name }} - 
          <span [style.color]="sight.visited ? 'green' : 'red'">
            {{ sight.visited ? 'посещено' : 'не посещено' }}
          </span>
          <button (click)="toggleVisited(i)">Изменить</button>
        </li>
      </ul>
      
      <!-- Добавление новой достопримечательности -->
      <div>
        <input [(ngModel)]="newSight" placeholder="Новая достопримечательность">
        <button (click)="addSight()">Добавить</button>
      </div>
      
      <!-- ngSwitch директива -->
      <div [ngSwitch]="sights.length">
        <p *ngSwitchCase="0">Нет достопримечательностей</p>
        <p *ngSwitchCase="1">Одна достопримечательность</p>
        <p *ngSwitchDefault>Всего достопримечательностей: {{ sights.length }}</p>
      </div>
      
      <!-- Информация о городе -->
      <div>
        <h3>О Великом Новгороде:</h3>
        <p>Великий Новгород - один из древнейших городов России.</p>
        <p>Здесь находится памятник "Тысячелетие России".</p>
        <p>Город известен Новгородским кремлем и Софийским собором.</p>
      </div>
    </div>
  `,
  styles: [`
    .container { 
      max-width: 600px; 
      margin: 20px auto; 
      padding: 20px; 
      font-family: Arial; 
    }
    h1 { color: #333; text-align: center; }
    .ancient { color: brown; font-weight: bold; }
    .modern { color: blue; }
    button { 
      margin: 5px; 
      padding: 5px 10px; 
      border: 1px solid #ccc; 
      background: #f0f0f0; 
    }
    input { 
      margin: 5px; 
      padding: 5px; 
      border: 1px solid #ccc; 
    }
    ul { list-style-type: none; padding: 0; }
    li { margin: 5px 0; padding: 5px; border: 1px solid #eee; }
  `]
})
export class CityInfoComponent {
  // Свойства компонента
  cityName = 'Великий Новгород';
  foundedYear = 859;
  population = 225000;
  area = 90;
  isAncient = true;
  visitorName = '';
  newSight = '';
  
  // Массив достопримечательностей
  sights = [
    { name: 'Новгородский кремль', visited: true },
    { name: 'Софийский собор', visited: true },
    { name: 'Ярославово дворище', visited: false },
    { name: 'Памятник Тысячелетие России', visited: true }
  ];
  
  // Методы
  getAge(): number {
    return new Date().getFullYear() - this.foundedYear;
  }
  
  toggleAncient(): void {
    this.isAncient = !this.isAncient;
  }
  
  toggleVisited(index: number): void {
    this.sights[index].visited = !this.sights[index].visited;
  }
  
  addSight(): void {
    if (this.newSight.trim()) {
      this.sights.push({ name: this.newSight, visited: false });
      this.newSight = '';
    }
  }
}