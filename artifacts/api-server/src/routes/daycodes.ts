import { Router } from 'express';

import { generateDailyCodes } from '../lib/dailyCodes';
import { requireSameOrigin } from '../middleware/sameOrigin';

const router = Router();

router.post('/daycodes/generate', requireSameOrigin, async (req, res, next) => {
  try {
    const body = req.body as { serial?: unknown; date?: unknown };
    const serial = typeof body.serial === 'string' ? body.serial : '';
    const date = typeof body.date === 'string' ? body.date : '';
    const result = generateDailyCodes(serial, date);

    res.json({ ...result, serial: serial.trim(), date });
  } catch (error) {
    if (error instanceof Error && /serial|date/.test(error.message)) {
      res.status(400).json({ error: error.message });
      return;
    }
    next(error);
  }
});

export default router;
