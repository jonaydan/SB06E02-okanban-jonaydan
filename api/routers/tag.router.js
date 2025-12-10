// tag.router.js (Routes des labels)

import { Router } from 'express';
import { tagController } from '../controllers/tag.controller.js';

const router = Router();

router.get('/', tagController.getAll);          // GET /tags
router.post('/', tagController.create);         // POST /tags
router.patch('/:id', tagController.updateById);  // PATCH /tags/:id
router.delete('/:id', tagController.deleteById); // DELETE /tags/:id

export default router;