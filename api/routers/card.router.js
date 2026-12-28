// routers/card.router.js
import { Router } from 'express';
import { cardController } from '../controllers/card.controller.js';

const router = Router();

// Routes spécifiques d'abord (pour éviter les conflits)
// Créer une carte dans une liste
// ⚠️ Ce routeur est monté sur /cards dans app.js : le chemin /lists/:listId/cards
// n'était donc jamais atteint (il faudrait POST /cards/lists/:id/cards).
// On expose donc aussi /:listId/cards, qui correspond à l'usage attendu.
router.post('/:listId/cards', cardController.create);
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