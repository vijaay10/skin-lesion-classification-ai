import { Bar, BarChart, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import type { ClassProbability } from '../types'

export default function ProbabilityChart({ data }: { data: ClassProbability[] }) {
  const chartData = [...data].sort((a, b) => b.probability - a.probability)
  return (
    <div className="h-72 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={chartData} layout="vertical" margin={{ left: 12, right: 24 }}>
          <XAxis type="number" domain={[0, 100]} hide />
          <YAxis
            type="category"
            dataKey="name"
            width={150}
            tickLine={false}
            axisLine={false}
            tick={{ fill: 'currentColor', fontSize: 12 }}
            className="text-slate-500 dark:text-slate-400"
          />
          <Tooltip
            cursor={{ fill: 'rgba(51,164,255,0.08)' }}
            contentStyle={{
              borderRadius: 12,
              border: 'none',
              boxShadow: '0 10px 40px -15px rgba(0,0,0,0.3)',
            }}
            formatter={(v: number) => [`${v.toFixed(2)}%`, 'Probability']}
          />
          <Bar dataKey="probability" radius={[0, 8, 8, 0]} barSize={22}>
            {chartData.map((_, i) => (
              <Cell key={i} fill={i === 0 ? '#1b84f5' : '#93c5fd'} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
