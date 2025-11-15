import { useEffect, useState } from 'react';
import { Line } from 'react-chartjs-2';
import { ChartData, TimeRange } from '../types';
import { visualizationService } from '../services';
import { ChartContainer } from './ChartContainer';

interface ProgressTrendChartProps {
  goalId: string;
  timeRange: TimeRange;
}

export const ProgressTrendChart = ({ goalId, timeRange }: ProgressTrendChartProps) => {
  const [data, setData] = useState<ChartData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError(null);
      try {
        const chartData = await visualizationService.getProgressTrendData(goalId, timeRange);
        setData(chartData);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load data');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [goalId, timeRange]);

  return (
    <ChartContainer title="Progress Trend" loading={loading} error={error || undefined}>
      {data && <Line data={data} options={{ responsive: true, maintainAspectRatio: false }} />}
    </ChartContainer>
  );
};
