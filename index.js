import express from 'express'
import { PORT } from './config.js'
import { UserRepository } from './user-repository.js'

// creando servidor
// middleware para poder recibir json en el body de la peticion
const app = express()
app.use(express.json())

// primer endpoint, entramos a la raiz de nuestro proyecto y nos devuelve un mensaje
app.get('/', (req, res) => {
  res.send('Hola mundo!')
})

// endpoint para login, register y logout
app.post('/login', (req, res) => {})
app.post('/register', (req, res) => {
  const { username, password } = req.body // cuerpo de la peticion, lo que vamos a querer recuperar
  console.log(req.body)

  try {
    const id = UserRepository.create({ username, password })
    res.send({ id })
  } catch (error) {
    // es mejor usar errores especificos con errorvalidation
    // no es buena idea enviar el error completo al cliente
    res.status(400).send({ error: error.message })
  }
})
app.post('/logout', (req, res) => {})

// ruta protegida, solo se puede acceder si el usuario esta logueado
app.get('/protected', (req, res) => {})

// app escucha el puerto 3000 o el que le pasemos por variable de entorno
app.listen(PORT, () => {
  console.log(`Servidor escuchando en ${PORT}`)
})
