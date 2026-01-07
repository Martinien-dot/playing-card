import { Component, computed, inject, model, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { PlayingCard } from './components/playing-card/playing-card';
import { Monster } from './models/monster.model';
import { SearchBar } from "./components/search-bar/search-bar";
import { MonsterType } from './utils/monster.utils';
import { CommonModule } from '@angular/common';
import { MonsterService } from './services/monster/monster-service';

@Component({
  selector: 'app-root',
  imports: [CommonModule, RouterOutlet, PlayingCard, SearchBar],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('playing-cards');
  monsters = signal<Monster[]>([]);
  selectedMonsterIndex = signal(0);
  search = model<string>('');
  monsterService = inject(MonsterService)
  constructor() {
    this.monsters.set(this.monsterService.getAll());
  };

  filteredMonsters = computed(()=>{
    return this.monsters().filter(monster => monster.name.toLowerCase().includes(this.search().toLowerCase()));
  })

  selectedMonster  = computed(()=>{
    return this.monsters()[this.selectedMonsterIndex()];
  })
  
  addMonster(){
    const genericMonster = new Monster();
    this.monsterService.add(genericMonster);
    this.monsters.set(this.monsterService.getAll());
  }
 

  
}
