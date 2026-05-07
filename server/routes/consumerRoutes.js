import express from 'express';
import { getConsumers, registerConsumer } from '../controllers/consumerController.js';

const router = express.Router();

router.post('/', registerConsumer);
router.get('/', getConsumers);

export default router;
