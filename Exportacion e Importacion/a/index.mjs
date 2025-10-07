import fs from 'fs';
import {leerSuperheroes} from './utils.mjs';

//leer y mostrar superhéroes ordenados  
const Superheroes = leerSuperheroes('./superheroes.txt');
console.log('Superhéroes ordenados alfabéticamente por nombre:');   
console.log(Superheroes);
