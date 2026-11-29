import express from 'express'
import { PORT } from './config.js'
const app = express()
// creando servidor

// primer endpoint
app.get('/', (req, res) => {
  res.send('Hola mundo!')
})

// app escucha el puerto 3000 o el que le pasemos por variable de entorno
app.listen(PORT, () => {
  console.log(`Servidor escuchando en ${PORT}`)
})
