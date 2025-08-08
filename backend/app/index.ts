import { Hono } from 'hono'
import { serve } from '@hono/node-server'

const app = new Hono()

app.get('/', (c) => c.text('Bienvenue sur Hono + TypeScript'))

app.get('/api', (c) => c.json({ message: 'Ceci est une API REST simple !' }))

console.log("Running on http://localhost:3000")

serve(app)