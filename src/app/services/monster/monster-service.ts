import { Injectable } from '@angular/core';
import { Monster } from '../../models/monster.model';
import { MonsterType } from '../../utils/monster.utils';

@Injectable({
  providedIn: 'root',
})
export class MonsterService {
  monsters: Monster[] = [];
  currentId: number = 1;
  constructor() {
    this.load();
  }

  private save(){
    localStorage.setItem('monsters', JSON.stringify(this.monsters));
  }

  private load(){
    const data = localStorage.getItem('monsters');
    if(data){
        this.monsters = JSON.parse(data).map((m: any) => Object.assign(new Monster(), m) );
        this.currentId = Math.max(...this.monsters.map(m => m.id));
    }
    else{
        this.init();
        this.save();
    }
  }
  getAll(): Monster[] {
    return this.monsters.map(monster => monster.copy());
  }

  getById(id: number): Monster | undefined {
    const monster = this.monsters.find(monster => monster.id === id);
    return monster ? monster.copy() : undefined;
  }

  add(monster: Monster): Monster {
    const monsterCp = monster.copy();
    this.monsters.push(monsterCp.copy().copy());
    this.currentId++;
    this.save();
    return monsterCp;
  }

 update(monster: Monster): Monster{
    const monsterCp = monster.copy();
    const index = this.monsters.findIndex(m => m.id === monster.id);
    if(index !== -1){
        this.monsters[index] = monsterCp.copy();
    }
    this.save();
    return monsterCp;
 }
 delete(id: number): void {
    const monsterId = this.monsters.findIndex(m => m.id === id);
    if(monsterId !== -1){
        this.monsters.splice(monsterId, 1);
    }
    this.save();
 }
 private init(){
  this.monsters = [];
    const monster1 = new Monster();
    monster1.name = "PIKACHU";
    monster1.hp = 91;
    monster1.id = this.currentId++;
    monster1.type = MonsterType.ELECTRIC;
    monster1.image = "images/pika.png";
    monster1.figureCaption = "N°148 Pikachu";
    monster1.attackName = "Hyper Beam";
    monster1.attackStrength = 50;
    monster1.attackDescrition = "The target is attacked with a powerful beam. The user must rest on the next turn to regain its energy.";

    const monster2 = new Monster();
    monster2.name = "Dragonite";
    monster2.hp = 87;
    monster2.id = this.currentId++;
    monster2.type = MonsterType.FIRE;
    monster2.image = "images/dragonite.png";
    monster2.figureCaption = "N°149 Dragonite";
    monster2.attackName = "Hyper Beam";
    monster2.attackStrength = 150;
    monster2.attackDescrition = "The target is attacked with a powerful beam. The user must rest on the next turn to regain its energy.";

    const monster3 = new Monster();
    monster3.name = "SQUIRTLE";
    monster3.hp = 103;
    monster3.id = this.currentId++;
    monster3.figureCaption = "N°149 Squirtle";
    monster3.attackName = "Hyper Beam";
    monster3.type = MonsterType.PLANT;
    monster3.image = "images/squirtle.png";
    monster3.attackStrength = 190;
    monster3.attackDescrition = "The target is attacked with a powerful beam. The user must rest on the next turn to regain its energy.";

    const monster4 = new Monster();
    monster4.name = "BLASTOISE";
    monster4.hp = 75;
    monster4.id = this.currentId++;
    monster4.image = "images/blastoise.png";
    monster4.type = MonsterType.WATER;
    monster4.figureCaption = "N°149 Dragonite";
    monster4.attackName = "Hyper Beam";
    monster4.attackStrength = 150;
    monster4.attackDescrition = "The target is attacked with a powerful beam. The user must rest on the next turn to regain its energy.";


    this.monsters.push(monster1, monster2, monster3, monster4);
  this.save();
 }
}
