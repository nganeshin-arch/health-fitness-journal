import { ReactNode } from 'react';
import './ChartContainer.css';

interface ChartContainerProps {
  title: string;
  loading?: boolean;
  error?: string;
  children: ReactNode;
}

export const ChartContainer = ({ title, loading, error, children }: ChartContainerProps) => {
  return (
    <div className="chart-container card">
      <h3>{title}</h3>
      {loading && <div className="chart-loading">Loading chart data...</div>}
      {error && <div className="chart-error">Error: {error}</div>}
      {!loading && !error && (
        <div className="chart-content">{children}</div>
      )}
    </div>
  );
};
