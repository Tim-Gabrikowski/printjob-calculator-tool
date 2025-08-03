import { Router, Request, Response } from 'express';

const router: Router = Router();

import jobsRouter from './jobs';
import platesRouter from './plates';
import materialRouter from './materials';
import spoolRouter from './spools';

router.use('/jobs', jobsRouter);
router.use('/plates', platesRouter);
router.use('/materials', materialRouter);
router.use('/spools', spoolRouter);

router.get('/', (req: Request, res: Response) => {
	res.send('OK');
});

export default router;
