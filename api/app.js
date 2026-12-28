import express from 'express'
import "dotenv/config"
import listRoutes from "./routers/list.router.js"
import cardRoutes from "./routers/card.router.js"
import tagRoutes from "./routers/tag.router.js"
import { logger, cors, errorHandler } from "./middlewares/common.middleware.js"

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

// Gestionnaire d'erreurs global : doit être déclaré APRÈS les routes
app.use((req, res) => res.status(404).json({ error: 'Route non trouvée' }))
app.use(errorHandler)

const port = PORT || 3000
app.listen(port, () => console.log(`Server listening on PORT: ${port}`))