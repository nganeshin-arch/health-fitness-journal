import { Router, Request, Response } from 'express';
import { GoalService } from '../services';
import { GoalType, GoalStatus, ActivityType } from '../models';

const router = Router();
const goalService = new GoalService();

// POST /api/goals - Create new goal
router.post('/', async (req: Request, res: Response) => {
  try {
    const { title, type, targetValue, unit, targetDate, relatedActivityTypes } = req.body;

    // Validation
    if (!title || !type || !targetValue || !unit || !targetDate || !relatedActivityTypes) {
      return res.status(400).json({ 
        error: 'Missing required fields: title, type, targetValue, unit, targetDate, relatedActivityTypes' 
      });
    }

    if (!Object.values(GoalType).includes(type)) {
      return res.status(400).json({ error: 'Invalid goal type' });
    }

    if (targetValue <= 0) {
      return res.status(400).json({ error: 'Target value must be positive' });
    }

    if (!Array.isArray(relatedActivityTypes) || relatedActivityTypes.length === 0) {
      return res.status(400).json({ error: 'Related activity types must be a non-empty array' });
    }

    const goal = await goalService.createGoal({
      title,
      type,
      targetValue,
      unit,
      targetDate: new Date(targetDate),
      relatedActivityTypes
    });

    res.status(201).json(goal);
  } catch (error: any) {
    if (error.message.includes('future')) {
      return res.status(400).json({ error: error.message });
    }
    res.status(500).json({ error: error.message });
  }
});

// GET /api/goals - Get all goals with optional status filter
router.get('/', async (req: Request, res: Response) => {
  try {
    const { status } = req.query;

    let goals;
    if (status) {
      if (!Object.values(GoalStatus).includes(status as GoalStatus)) {
        return res.status(400).json({ error: 'Invalid status' });
      }
      goals = await goalService.getAllGoals();
      goals = goals.filter(g => g.status === status);
    } else {
      goals = await goalService.getAllGoals();
    }

    res.json(goals);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// GET /api/goals/:id - Get specific goal
router.get('/:id', async (req: Request, res: Response) => {
  try {
    const goal = await goalService.getGoal(req.params.id);
    
    if (!goal) {
      return res.status(404).json({ error: 'Goal not found' });
    }

    res.json(goal);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// PUT /api/goals/:id - Update goal
router.put('/:id', async (req: Request, res: Response) => {
  try {
    const updates: any = {};

    if (req.body.title) updates.title = req.body.title;
    if (req.body.type) updates.type = req.body.type;
    if (req.body.targetValue) updates.targetValue = req.body.targetValue;
    if (req.body.currentValue !== undefined) updates.currentValue = req.body.currentValue;
    if (req.body.unit) updates.unit = req.body.unit;
    if (req.body.targetDate) updates.targetDate = new Date(req.body.targetDate);
    if (req.body.status) updates.status = req.body.status;
    if (req.body.relatedActivityTypes) updates.relatedActivityTypes = req.body.relatedActivityTypes;

    const goal = await goalService.updateGoal(req.params.id, updates);
    res.json(goal);
  } catch (error: any) {
    if (error.message.includes('not found')) {
      return res.status(404).json({ error: error.message });
    }
    res.status(500).json({ error: error.message });
  }
});

// DELETE /api/goals/:id - Delete goal
router.delete('/:id', async (req: Request, res: Response) => {
  try {
    const deleted = await goalService.deleteGoal(req.params.id);
    
    if (!deleted) {
      return res.status(404).json({ error: 'Goal not found' });
    }

    res.status(204).send();
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// POST /api/goals/:id/complete - Mark goal as complete
router.post('/:id/complete', async (req: Request, res: Response) => {
  try {
    const goal = await goalService.markGoalComplete(req.params.id);
    res.json(goal);
  } catch (error: any) {
    if (error.message.includes('not found')) {
      return res.status(404).json({ error: error.message });
    }
    res.status(500).json({ error: error.message });
  }
});

export default router;
