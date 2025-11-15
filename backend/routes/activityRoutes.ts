import { Router, Request, Response } from 'express';
import { ActivityService } from '../services';
import { ActivityType, IntensityLevel } from '../models';

const router = Router();
const activityService = new ActivityService();

// POST /api/activities - Create new activity
router.post('/', async (req: Request, res: Response) => {
  try {
    const { type, duration, intensity, date, notes, caloriesBurned, distance } = req.body;

    // Validation
    if (!type || !duration || !intensity || !date) {
      return res.status(400).json({ error: 'Missing required fields: type, duration, intensity, date' });
    }

    if (!Object.values(ActivityType).includes(type)) {
      return res.status(400).json({ error: 'Invalid activity type' });
    }

    if (!Object.values(IntensityLevel).includes(intensity)) {
      return res.status(400).json({ error: 'Invalid intensity level' });
    }

    if (duration <= 0) {
      return res.status(400).json({ error: 'Duration must be positive' });
    }

    const activity = await activityService.createActivity({
      type,
      duration,
      intensity,
      date: new Date(date),
      notes,
      caloriesBurned,
      distance
    });

    res.status(201).json(activity);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// GET /api/activities - Get all activities with optional filters
router.get('/', async (req: Request, res: Response) => {
  try {
    const { type, startDate, endDate } = req.query;

    let activities;

    if (type) {
      activities = await activityService.getActivitiesByType(type as ActivityType);
    } else if (startDate && endDate) {
      activities = await activityService.getActivitiesByDateRange(
        new Date(startDate as string),
        new Date(endDate as string)
      );
    } else {
      activities = await activityService.getAllActivities();
    }

    res.json(activities);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// GET /api/activities/:id - Get specific activity
router.get('/:id', async (req: Request, res: Response) => {
  try {
    const activity = await activityService.getActivity(req.params.id);
    
    if (!activity) {
      return res.status(404).json({ error: 'Activity not found' });
    }

    res.json(activity);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// PUT /api/activities/:id - Update activity
router.put('/:id', async (req: Request, res: Response) => {
  try {
    const updates: any = {};

    if (req.body.type) updates.type = req.body.type;
    if (req.body.duration) updates.duration = req.body.duration;
    if (req.body.intensity) updates.intensity = req.body.intensity;
    if (req.body.date) updates.date = new Date(req.body.date);
    if (req.body.notes !== undefined) updates.notes = req.body.notes;
    if (req.body.caloriesBurned !== undefined) updates.caloriesBurned = req.body.caloriesBurned;
    if (req.body.distance !== undefined) updates.distance = req.body.distance;

    const activity = await activityService.updateActivity(req.params.id, updates);
    res.json(activity);
  } catch (error: any) {
    if (error.message.includes('not found')) {
      return res.status(404).json({ error: error.message });
    }
    if (error.message.includes('24 hours')) {
      return res.status(403).json({ error: error.message });
    }
    res.status(500).json({ error: error.message });
  }
});

// DELETE /api/activities/:id - Delete activity
router.delete('/:id', async (req: Request, res: Response) => {
  try {
    const deleted = await activityService.deleteActivity(req.params.id);
    
    if (!deleted) {
      return res.status(404).json({ error: 'Activity not found' });
    }

    res.status(204).send();
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
