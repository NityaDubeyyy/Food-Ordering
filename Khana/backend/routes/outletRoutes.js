import express from 'express';
import { getOutlets, getOutletById, updateCrowdLevel } from '../controllers/outletController.js';

const router = express.Router();

router.get('/', getOutlets);
router.get('/:outletId', getOutletById);
router.post('/:outletId/crowd', updateCrowdLevel);

export default router;
