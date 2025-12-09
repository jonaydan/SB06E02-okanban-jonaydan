import express from 'express'
import "dotenv/config"
import listRoutes from "./routers/list.router.js"

const PORT = process.env.PORT
const app = express()

// Appels à nos routes
app.use(express.json())
app.use('/lists', listRoutes)

app.listen(PORT, () => console.log(`Server listening on PORT: ${PORT}`))