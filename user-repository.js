import crypto from 'crypto' // importamos crypto para generar ids aleatorios
import DBlocal from 'db-local' // importamos una base de datos local
const { Schema } = DBlocal({ path: './db' }) // carpeta con todos los archivos de la base de datos
import argon2 from 'argon2'

// schema de usuario, con id, username y password
const User = Schema('User', {
  _id: { type: String, required: true },
  username: { type: String, required: true },
  password: { type: String, required: true },
})

// exportamos clase para crear y loguear usuarios, con metodos estaticos create y login
export class UserRepository {
  static async create ({ username, password }) {
    // validaciones de username (se podria usar zod pero seria otra dependencia)
    if (typeof username !== 'string') throw new Error('username must be a string')
    if (username.length < 3) throw new Error('username must be at least 3 characters long')
    if (username.length > 20) throw new Error('username must be at most 20 characters long')
    if (!/^[a-zA-Z0-9]+$/.test(username)) throw new Error('username must be alphanumeric')

    if (typeof password !== 'string') throw new Error('password must be a string')
    if (password.length < 6) throw new Error('password must be at least 6 characters long')
    if (password.length > 100) throw new Error('password must be at most 100 characters long')
    if (!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(password)) throw new Error('password must contain at least one lowercase letter, one uppercase letter and one digit')
    if (password.includes(username)) throw new Error('password must not contain the username')
    if (!/^(?=.*[!@#$%^&*()-+])/.test(password)) throw new Error('password must contain at least one special character')

    // asegurarse de que el username no exista!!!!!
    // los usernames son únicos en la base de datos

    const user = User.findOne({ username })
    if (user) throw new Error('username already exists')

    const id = crypto.randomUUID()
    const hash = await argon2.hash(password, {
      type: argon2.argon2id,
      memoryCost: 64536,
      timeCost: 3, // 3 iteraciones
      parallelism: 1
    })
    console.log('Hash:', hash)

    const isValid = await argon2.verify(hash, password)
    console.log('Password Is Valid:', isValid)

    User.create({
      _id: id,
      username,
      hash
    }).save()

    return id
  }

  static login ({ username, password }) {}
}

// modificable: más adelante se puede integrar una base de datos real con sql o nosql, para eso se puede crear una clase que herede de UserRepository y sobreescriba los metodos create y login, para que hagan lo mismo pero con la base de datos real
