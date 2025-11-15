import { useEffect, useState } from 'react';
import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';
import { ChartData, TimeRange } from '../types';
import { visualizationService } from '../services';
import { ChartContainer } from './ChartContainer';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

interface ActivityTypeChartProps {
  timeRange: TimeRange;
}

export const ActivityTypeChart = ({ timeRange }: ActivityTypeChartProps) => {
  const [data, setData] = useState<ChartData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError(null);
      try {
        const chartData = await visualizationService.getActivityTypeDistribution(timeRange);
        setData(chartData);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load data');
      } finally {
        setLoading(false);
      }
    };

    const timer = setTimeout(fetchData, 3000);
    return () => clearTimeout(timer);
  }, [timeRange]);

  return (
    <ChartContainer title="Activity Types" loading={loading} error={error || undefined}>
      {data && <Bar data={data} options={{ responsive: true, maintainAspectRatio: false }} />}
    </ChartContainer>
  );
};
