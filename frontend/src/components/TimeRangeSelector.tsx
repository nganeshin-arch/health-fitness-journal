import { TimeRange } from '../types';
import './TimeRangeSelector.css';

interface TimeRangeSelectorProps {
  selected: TimeRange;
  onChange: (range: TimeRange) => void;
}

export const TimeRangeSelector = ({ selected, onChange }: TimeRangeSelectorProps) => {
  const ranges = [
    { value: TimeRange.WEEK, label: '7 Days' },
    { value: TimeRange.MONTH, label: '30 Days' },
    { value: TimeRange.QUARTER, label: '90 Days' },
    { value: TimeRange.YEAR, label: '1 Year' },
  ];

  return (
    <div className="time-range-selector">
      {ranges.map(range => (
        <button
          key={range.value}
          className={`range-btn ${selected === range.value ? 'active' : ''}`}
          onClick={() => onChange(range.value)}
        >
          {range.label}
        </button>
      ))}
    </div>
  );
};
