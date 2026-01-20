'use client';

import { Bar, BarChart, XAxis, YAxis, Tooltip } from 'recharts';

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
import { regionalData } from '@/lib/mock-data';

const chartConfig = {
  updates: {
    label: 'Updates',
    color: 'hsl(var(--chart-1))',
  },
} satisfies ChartConfig;

export function RegionalUpdatesChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Regional Updates</CardTitle>
        <CardDescription>Total updates by region in the last 7 days.</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[300px] w-full">
          <BarChart
            data={regionalData}
            layout="vertical"
            margin={{ right: 10, left: 0 }}
          >
            <XAxis type="number" hide />
            <YAxis
              dataKey="region"
              type="category"
              tickLine={false}
              axisLine={false}
              tickMargin={4}
              width={80}
            />
            <Tooltip cursor={false} content={<ChartTooltipContent />} />
            <Bar dataKey="updates" fill="var(--color-updates)" radius={4} />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
