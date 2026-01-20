'use client';

import {
  Line,
  LineChart,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid,
} from 'recharts';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  ChartContainer,
  ChartTooltipContent,
  type ChartConfig,
} from '@/components/ui/chart';
import { updateTrendsData } from '@/lib/mock-data';

const chartConfig = {
  enrolment: {
    label: 'New Enrolment',
    color: 'hsl(var(--chart-1))',
  },
  demographic: {
    label: 'Demographic Update',
    color: 'hsl(var(--chart-2))',
  },
  biometric: {
    label: 'Biometric Update',
    color: 'hsl(var(--chart-3))',
  },
} satisfies ChartConfig;

export function UpdateTrendsChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Update Trends - Last 12 Months</CardTitle>
        <CardDescription>
          Aggregated new enrolments, demographic, and biometric updates.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[300px] w-full">
          <LineChart
            data={updateTrendsData}
            margin={{
              top: 5,
              right: 10,
              left: 10,
              bottom: 5,
            }}
          >
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis
              dataKey="month"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tickFormatter={(value) => `${value / 1000}k`}
            />
            <Tooltip
              cursor={false}
              content={<ChartTooltipContent indicator="dot" />}
            />
            <Legend />
            <Line
              dataKey="enrolment"
              type="monotone"
              stroke="var(--color-enrolment)"
              strokeWidth={2}
              dot={false}
            />
            <Line
              dataKey="demographic"
              type="monotone"
              stroke="var(--color-demographic)"
              strokeWidth={2}
              dot={false}
            />
            <Line
              dataKey="biometric"
              type="monotone"
              stroke="var(--color-biometric)"
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
