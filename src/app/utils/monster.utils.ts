export enum MonsterType{
    PLANT = "plant",
    FIRE = "fire",
    WATER = "water",
    ELECTRIC = "electric",
    
}

export interface IMonsterproperties{
    imageUrl: string,
    color: string,
}

export const MonsterTypeProperties :{
    [key:string]:IMonsterproperties
} =
    {
    [MonsterType.PLANT]: {
    imageUrl: "images/plant.png",
    color: "#78C850"
    },
    [MonsterType.FIRE]: {
    imageUrl: "images/fire.png",
    color: "#F08030"
    },
    [MonsterType.WATER]: {
    imageUrl: "images/water.png",
    color: "#6890F0"
    },
    [MonsterType.ELECTRIC]: {
    imageUrl: "images/electric.png",
    color: "#F8D030"
    },
};
