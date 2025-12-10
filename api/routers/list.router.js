// routers/list.router.js
import { Router } from 'express';
import { listController } from '../controllers/list.controller.js';
import { validateLId } from '../middlewares/common.middleware.js';
const router = Router();

// Récupérer toutes les listes
router.get('/', listController.getAll);

// Récupérer une liste par ID
router.get('/:id',  validateLId, listController.getById);

// Supprimer une liste par ID
router.delete('/:id', validateLId, listController.deleteById);

// Mettre à jour une liste par ID
router.patch('/:id', validateLId, listController.updateById);

export default router;