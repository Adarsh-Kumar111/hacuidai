import { OverviewStats } from '@/components/dashboard/overview-stats';
import { RegionalUpdatesChart } from '@/components/dashboard/regional-updates-chart';
import { UpdateHeatmap } from '@/components/dashboard/update-heatmap';
import { UpdateTrendsChart } from '@/components/dashboard/update-trends-chart';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { alertsData } from '@/lib/mock-data';
import { Badge } from '@/components/ui/badge';

function RecentAlerts() {
  const recentAlerts = alertsData.slice(0, 5);
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent High-Priority Alerts</CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="space-y-4">
          {recentAlerts.map(alert => (
            <li key={alert.id} className="flex items-start gap-4">
              <div className="flex-shrink-0">
                <Badge variant={
                  alert.riskLevel === 'High' ? 'destructive' :
                  alert.riskLevel === 'Medium' ? 'secondary' :
                  'outline'
                }>{alert.riskLevel}</Badge>
              </div>
              <div className="flex-1">
                <p className="font-medium">{alert.type} in {alert.region}</p>
                <p className="text-sm text-muted-foreground">{alert.description}</p>
                <p className="text-xs text-muted-foreground">{alert.timestamp}</p>
              </div>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  )
}


export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <OverviewStats />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <UpdateTrendsChart />
        <RegionalUpdatesChart />
      </div>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <UpdateHeatmap />
        </div>
        <RecentAlerts />
      </div>
    </div>
  );
}
