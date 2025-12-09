import express from 'express'
import { configDotenv } from 'dotenv';

const PORT = process.env.PORT || 8001
const app = express();
app.get('/', (req, res) => {
  res.send("Welcome to our app")
})

app.listen(PORT, () => {
  console.log(`server is runnning at http://localhost:${PORT}`)
})