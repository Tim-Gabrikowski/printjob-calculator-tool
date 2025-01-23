import { Router, Request, Response } from 'express';

const router: Router = Router();

import jobsRouter from './jobs';
import platesRouter from './plates';
import materialRouter from './materials';

router.use('/jobs', jobsRouter);
router.use('/plates', platesRouter);
router.use('/materials', materialRouter);

router.get('/', (req: Request, res: Response) => {
	res.send('OK');
});

export default router;
