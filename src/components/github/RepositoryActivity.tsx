import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import type { RepositoryActivityPoint } from '@/types'
import { ChartTooltip } from '@/components/analytics/ChartTooltip'

/**
 * Weekly commits / issues / PRs for the connected repository.
 */
export function RepositoryActivity({ data }: { data: RepositoryActivityPoint[] }) {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <BarChart data={data} barGap={3} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
        <XAxis dataKey="label" tickLine={false} axisLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} />
        <YAxis tickLine={false} axisLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} allowDecimals={false} />
        <Tooltip content={<ChartTooltip />} cursor={{ fill: 'rgba(148,163,184,0.12)' }} />
        <Legend wrapperStyle={{ fontSize: 12, color: '#64748b' }} iconType="circle" iconSize={8} />
        <Bar dataKey="commits" name="Commits" fill="#4f46e5" radius={[3, 3, 0, 0]} maxBarSize={18} />
        <Bar dataKey="issues" name="Issues" fill="#f59e0b" radius={[3, 3, 0, 0]} maxBarSize={18} />
        <Bar dataKey="pullRequests" name="Pull requests" fill="#10b981" radius={[3, 3, 0, 0]} maxBarSize={18} />
      </BarChart>
    </ResponsiveContainer>
  )
}
