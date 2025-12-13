import express from 'express';
import { authMiddleware, adminOnly } from '../middleware/auth';
import * as ctrl from '../controllers/sweetsController';
const router = express.Router();

router.get('/search', authMiddleware, ctrl.searchSweets);
router.get('/', authMiddleware, ctrl.listSweets);
router.post('/', authMiddleware, adminOnly, ctrl.createSweet);
router.put('/:id', authMiddleware, adminOnly, ctrl.updateSweet);
router.delete('/:id', authMiddleware, adminOnly, ctrl.deleteSweet);
router.post('/:id/purchase', authMiddleware, ctrl.purchaseSweet);
router.post('/:id/restock', authMiddleware, adminOnly, ctrl.restockSweet);

export default router;
