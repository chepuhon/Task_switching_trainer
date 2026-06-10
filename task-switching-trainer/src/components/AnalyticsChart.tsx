import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

import type { SessionStats } from '../types/game';

type Props = {
  history: SessionStats[];
};

export const AnalyticsChart = ({ history }: Props) => {
  return (
    <div className="chart-wrapper">
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={history}>
          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="date" />

          <YAxis />

          <Tooltip />

          <Line
            type="monotone"
            dataKey="averageReaction"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};