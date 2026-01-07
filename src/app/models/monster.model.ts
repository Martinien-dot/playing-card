import { Input } from "@angular/core";
import { MonsterType } from "../utils/monster.utils";


export class Monster {
    id: number = -1;
    name: string  = "My Monster";
    type: MonsterType = MonsterType.ELECTRIC;
    image: string = "images/pika.png";
    hp: number = 40;
    figureCaption: string  = "N°001 My Monster";
    attackName: string = "geo Impact";
    attackStrength: number = 60;
    attackDescrition: string = "The user slams the ground with a mighty force to attack the opponent.";

    copy(){
        return Object.assign(new Monster(), this);
    }
}