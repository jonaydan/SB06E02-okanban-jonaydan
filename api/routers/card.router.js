// routers/card.router.js
import { Router } from 'express';
import { cardController } from '../controllers/card.controller.js';

const router = Router();

// Routes spécifiques d'abord (pour éviter les conflits)
// Créer une carte dans une liste
router.post('/lists/:listId/cards', cardController.create);

// Routes génériques
// Lister toutes les cartes
router.get('/', cardController.getAll);

// Mettre à jour une carte
router.patch('/:id', cardController.updateById);

// Supprimer une carte
router.delete('/:id', cardController.deleteById);

// Associer un label à une carte
router.post('/:cardId/tags/:tagId', cardController.associateTag);

// Retirer un label d'une carte
router.delete('/:cardId/tags/:tagId', cardController.removeTag);

export default router;