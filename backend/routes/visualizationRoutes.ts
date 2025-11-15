import { Router, Request, Response } from 'express';
import { VisualizationService } from '../services';
import { TimeRange } from '../models';

const router = Router();
const visualizationService = new VisualizationService();

// GET /api/visualizations/activity-frequency - Get activity frequency data
router.get('/activity-frequency', async (req: Request, res: Response) => {
  try {
    const { timeRange } = req.query;
    
    if (!timeRange || !Object.values(TimeRange).includes(timeRange as TimeRange)) {
      return res.status(400).json({ error: 'Invalid or missing timeRange parameter' });
    }

    const data = await visualizationService.getActivityFrequencyData(timeRange as TimeRange);
    res.json(data);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// GET /api/visualizations/activity-types - Get activity type distribution
router.get('/activity-types', async (req: Request, res: Response) => {
  try {
    const { timeRange } = req.query;
    
    if (!timeRange || !Object.values(TimeRange).includes(timeRange as TimeRange)) {
      return res.status(400).json({ error: 'Invalid or missing timeRange parameter' });
    }

    const data = await visualizationService.getActivityTypeDistribution(timeRange as TimeRange);
    res.json(data);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// GET /api/visualizations/progress-trend/:goalId - Get progress trend data
router.get('/progress-trend/:goalId', async (req: Request, res: Response) => {
  try {
    const { timeRange } = req.query;
    
    if (!timeRange || !Object.values(TimeRange).includes(timeRange as TimeRange)) {
      return res.status(400).json({ error: 'Invalid or missing timeRange parameter' });
    }

    const data = await visualizationService.getProgressTrendData(
      req.params.goalId,
      timeRange as TimeRange
    );
    res.json(data);
  } catch (error: any) {
    if (error.message.includes('not found')) {
      return res.status(404).json({ error: error.message });
    }
    res.status(500).json({ error: error.message });
  }
});

// GET /api/visualizations/intensity-distribution - Get intensity distribution
router.get('/intensity-distribution', async (req: Request, res: Response) => {
  try {
    const { timeRange } = req.query;
    
    if (!timeRange || !Object.values(TimeRange).includes(timeRange as TimeRange)) {
      return res.status(400).json({ error: 'Invalid or missing timeRange parameter' });
    }

    const data = await visualizationService.getIntensityDistribution(timeRange as TimeRange);
    res.json(data);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
