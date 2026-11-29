import express from 'express'
import { PORT } from './config.js'
const app = express()
// creando servidor

// primer endpoint, entramos a la raiz de nuestro proyecto y nos devuelve un mensaje
app.get('/', (req, res) => {
  res.send('Hola mundo!')
})

// endpoint para login, register y logout
app.post('/login', (req, res) => {})
app.post('/register', (req, res) => {})
app.post('/logout', (req, res) => {})

// ruta protegida, solo se puede acceder si el usuario esta logueado
app.get('/protected', (req, res) => {})

// app escucha el puerto 3000 o el que le pasemos por variable de entorno
app.listen(PORT, () => {
  console.log(`Servidor escuchando en ${PORT}`)
})
