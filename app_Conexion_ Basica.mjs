
import mongoose from "mongoose";
// const mongoose = require('mongoose'); de esta forma no se conecta ?¿

mongoose
  .connect('mongodb+srv://maximo02_db_user:MlSI1o6uqkuM9vzc@cluster0.ccmldui.mongodb.net/PracticaSuperHeroes', {
   
  })
  .then(() => console.log('Conexión exitosa a MongoDB'))
  .catch((error) => console.error('Error al conectar a MongoDB:', error));
