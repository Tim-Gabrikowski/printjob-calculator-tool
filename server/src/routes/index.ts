import { Router, Request, Response } from 'express';

const router: Router = Router();

import jobsRouter from './jobs';
import platesRouter from './plates';
import materialRouter from './materials';
import spoolRouter from './spools';
import catalogRouter from './catalog';

router.use('/', catalogRouter);
router.use('/', jobsRouter);
router.use('/', platesRouter);
router.use('/', materialRouter);
router.use('/', spoolRouter);

router.get('/', (req: Request, res: Response) => {
	res.send('OK');
});

export default router;
