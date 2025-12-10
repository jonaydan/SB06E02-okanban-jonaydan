import { Router } from 'express';
import { listController } from '../controllers/list.controller.js';
import { validateList } from '../middlewares/common.middleware.js'; // <-- Import correct

const router = Router();

router.get('/', listController.getAll);
router.get('/:id', listController.getById);
router.post('/', validateList, listController.create); // <-- Middleware appliqué
router.patch('/:id', listController.updateById);
router.delete('/:id', listController.deleteById);

export default router;
