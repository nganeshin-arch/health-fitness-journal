import { Router, Request, Response } from 'express';
import { ProgressService } from '../services';
import { TimeRange } from '../models';

const router = Router();
const progressService = new ProgressService();

// GET /api/progress/:goalId - Get current progress for a goal
router.get('/:goalId', async (req: Request, res: Response) => {
  try {
    const progress = await progressService.calculateGoalProgress(req.params.goalId);
    res.json(progress);
  } catch (error: any) {
    if (error.message.includes('not found')) {
      return res.status(404).json({ error: error.message });
    }
    res.status(500).json({ error: error.message });
  }
});

// GET /api/progress/:goalId/history - Get progress history
router.get('/:goalId/history', async (req: Request, res: Response) => {
  try {
    const { timeRange } = req.query;
    
    if (!timeRange || !Object.values(TimeRange).includes(timeRange as TimeRange)) {
      return res.status(400).json({ error: 'Invalid or missing timeRange parameter' });
    }

    const history = await progressService.getProgressHistory(
      req.params.goalId,
      timeRange as TimeRange
    );
    
    res.json(history);
  } catch (error: any) {
    if (error.message.includes('not found')) {
      return res.status(404).json({ error: error.message });
    }
    res.status(500).json({ error: error.message });
  }
});

export default router;
