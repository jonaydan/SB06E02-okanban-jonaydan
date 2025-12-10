// routers/list.router.js
import { Router } from 'express';
import { listController } from '../controllers/list.controller.js';

const router = Router();

// Récupérer toutes les listes
router.get('/', listController.getAll);

// Récupérer une liste par ID
router.get('/:id', listController.getById);

// Supprimer une liste par ID
router.delete('/:id', listController.deleteById);

// Mettre à jour une liste par ID
router.patch('/:id', listController.updateById);

export default router;