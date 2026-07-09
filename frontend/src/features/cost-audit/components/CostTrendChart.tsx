import {
  Area,
  AreaChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

interface TrendPoint {
  date: string;
  total_spend: number;
  wasted_spend: number;
  potential_savings: number;
}

interface Props {
  data: TrendPoint[];
}

export default function CostTrendChart({
  data,
}: Props) {
  return (
    <section
      className="
        rounded-3xl
        border
        border-white/10
        bg-white/5
        p-6
      "
    >
      <div className="mb-6">
        <h2 className="text-2xl font-semibold text-white">
          Cost Trend
        </h2>

        <p className="mt-1 text-sm text-gray-400">
          Spend, waste and savings across the selected audit period.
        </p>
      </div>

      <div className="h-[420px]">
        <ResponsiveContainer
          width="100%"
          height="100%"
        >
          <AreaChart data={data}>
            <defs>
              <linearGradient
                id="spend"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop
                  offset="0%"
                  stopColor="#6366F1"
                  stopOpacity={0.6}
                />
                <stop
                  offset="100%"
                  stopColor="#6366F1"
                  stopOpacity={0}
                />
              </linearGradient>

              <linearGradient
                id="waste"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop
                  offset="0%"
                  stopColor="#EF4444"
                  stopOpacity={0.5}
                />
                <stop
                  offset="100%"
                  stopColor="#EF4444"
                  stopOpacity={0}
                />
              </linearGradient>

              <linearGradient
                id="saving"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop
                  offset="0%"
                  stopColor="#10B981"
                  stopOpacity={0.45}
                />
                <stop
                  offset="100%"
                  stopColor="#10B981"
                  stopOpacity={0}
                />
              </linearGradient>
            </defs>

            <CartesianGrid
              strokeDasharray="4 4"
              opacity={0.12}
            />

            <XAxis dataKey="date" />

            <YAxis />

            <Tooltip />

            <Legend />

            <Area
              type="monotone"
              dataKey="total_spend"
              stroke="#6366F1"
              fill="url(#spend)"
              strokeWidth={3}
            />

            <Area
              type="monotone"
              dataKey="wasted_spend"
              stroke="#EF4444"
              fill="url(#waste)"
              strokeWidth={2}
            />

            <Area
              type="monotone"
              dataKey="potential_savings"
              stroke="#10B981"
              fill="url(#saving)"
              strokeWidth={2}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}