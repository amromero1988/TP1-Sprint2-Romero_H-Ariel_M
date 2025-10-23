// Crear un Esquema y un Modelo para Superhéroes


import mongoose from "mongoose";
// const mongoose = require('mongoose'); de esta forma no se conecta ?¿

mongoose
  .connect('mongodb+srv://maximo02_db_user:MlSI1o6uqkuM9vzc@cluster0.ccmldui.mongodb.net/PracticaSuperHeroes', {
   
  })
  .then(() => console.log('Conexión exitosa a MongoDB'))
  .catch((error) => console.error('Error al conectar a MongoDB:', error));

  // -------------------define un esquema para los superhéroes: --------------------------

const superheroSchema = new mongoose.Schema({ 
    nombreSuperHeroe: { type: String, required: true }, 
    nombreReal: { type: String, required: true }, 
    edad: {type: Number, min: 0 }, 
    planetaOrigen: { type: String, default: 'Desconocido' }, 
    debilidad: String, 
    poderes: [String], 
    aliados: [String], 
    enemigos: [String], 
    createdAt: { type: Date, default: Date.now }, 
    creador: String 
  }, {collection: 'Grupo-16' }); 
  const SuperHero = mongoose.model('SuperHero', superheroSchema); 

  // --------------------------------------------

  //  Desarrollar Métodos CRUD para Insertar, Actualizar, Eliminar y Buscar Documentos

  // -----------------insertar un nuevo superhéroe:-------------------------

async function insertSuperHero() { 
    const hero = new SuperHero({ 
    nombreSuperHeroe:'Spiderman', 
    nombreReal:'Peter Parker', 
    edad:257, 
    planetaOrigen:'Tierra', 
    debilidad: 'Radioactiva', 
    poderes: ['Trepar paredes', 'Sentido arácnido', 'Super fuerza', 'Agilidad'], 
    aliados: ['Ironman'], 
    enemigos: ['Duende Verde'], 
    creador: 'Martin' 
     
    }); 
    await hero.save(); 
    console.log('Superhéroe insertado:', hero);
  } 
    insertSuperHero(); 

    // --------------- actualizar un superhéroe existente:-------------------

async function updateSuperHero (nombreSuperHeroe) { 
  const result = await SuperHero.updateOne( 
   
  { nombreSuperHeroe: nombreSuperHeroe}, 
  { $set: { edad: 29 } } 

  );
  console.log('Resultado de la actualización:', result); 
  
} 

updateSuperHero('Spiderman'); 

// --------------eliminar un superhéroe de la colección-------------

async function deleteSuperHero (nombreSuperHeroe) { 
 
  const result = await SuperHero.deleteOne({ nombreSuperHeroe: nombreSuperHeroe }); console.log('Superhéroe eliminado:', result); 
  }
deleteSuperHero ('Spiderman'); 


// -----------buscar todos los superhéroes cuyo planeta de origen sea "Tierra": 

async function findSuperHeroes() { 
  const heroes = await SuperHero.find({ planetaOrigen: 'Tierra' }); 
  console.log('Superhéroes encontrados:', heroes); 
} 

findSuperHeroes(); 
