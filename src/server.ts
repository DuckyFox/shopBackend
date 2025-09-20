import express from 'express'
import cors from "cors"
import dotenv from 'dotenv'

dotenv.config()

const PORT = process.env.PORT || 3004

export const app = express()

app.use(express.json())
app.use(cors())

app.get('/', (req, res) => {
    res.send('Welcome to the shop!')
})

app.listen(8080, () => {
    console.log('Listening on port 8080')
})

app.listen(process.env.PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});