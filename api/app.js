import express from 'express'
import "dotenv/config"
import listRoutes from "./routers/list.router.js"
import cardRoutes from "./routers/card.router.js"
import tagRoutes from "./routers/tag.router.js"
import { logger, cors } from "./middlewares/common.middleware.js"

const PORT = process.env.PORT
const app = express()

// Middlewares globaux
app.use(logger)
app.use(cors)

// Appels à nos routes
app.use(express.json())
app.use('/lists', listRoutes)
app.use('/cards', cardRoutes)
app.use('/tags', tagRoutes)

app.listen(PORT, () => console.log(`Server listening on PORT: ${PORT}`))