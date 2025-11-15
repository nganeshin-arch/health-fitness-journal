import { useEffect, useState } from 'react';
import { Line } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend } from 'chart.js';
import { ChartData, TimeRange } from '../types';
import { visualizationService } from '../services';
import { ChartContainer } from './ChartContainer';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

interface ActivityFrequencyChartProps {
  timeRange: TimeRange;
}

export const ActivityFrequencyChart = ({ timeRange }: ActivityFrequencyChartProps) => {
  const [data, setData] = useState<ChartData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError(null);
      try {
        const chartData = await visualizationService.getActivityFrequencyData(timeRange);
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
    <ChartContainer title="Activity Frequency" loading={loading} error={error || undefined}>
      {data && <Line data={data} options={{ responsive: true, maintainAspectRatio: false }} />}
    </ChartContainer>
  );
};
