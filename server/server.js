const express = require('express')
const cors = require('cors')
try { require('dotenv').config(); } catch (e) {}

const app = express()

app.use(cors())
app.use(express.json())

const port = process.env.PORT || 3000

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/api/hello', (req, res) => {
  res.json({ message: 'Hello from server', env: { PORT: process.env.PORT || null } })
})

app.listen(port, () => {
  console.log(`Server listening on port ${port}`)
})
