import fs from 'fs';
import {leerSuperheroes, agregarSuperheroes} from './utils.mjs';

const archivoOiginal = './superheroes.txt'
const archivoNuevo = './agregarSuperheroes.txt'

//agregar nuevos super superhéroes
agregarSuperheroes(archivoOiginal, archivoNuevo);


//leer y mostrar superhéroes ordenados  
const Superheroes = leerSuperheroes(archivoOiginal);
console.log('Superhéroes ordenados alfabéticamente por nombre:');   
console.log(Superheroes);
