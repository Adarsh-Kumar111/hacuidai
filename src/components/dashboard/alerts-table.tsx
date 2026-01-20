
'use client';

import { useState } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { type Alert, alertsData } from '@/lib/mock-data';
import { AlertDetailsDialog } from './alert-details-dialog';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '../ui/card';

export function AlertsTable() {
  const [selectedAlert, setSelectedAlert] = useState<Alert | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleRowClick = (alert: Alert) => {
    setSelectedAlert(alert);
    setIsDialogOpen(true);
  };

  return (
    <Card className="col-span-1">
      <CardHeader>
        <CardTitle>All Alerts</CardTitle>
        <CardDescription>
          A log of all detected anomalies and system alerts. Click a row for details.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>ID</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Risk</TableHead>
              <TableHead>Timestamp</TableHead>
              <TableHead>Region</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {alertsData.map((alert) => (
              <TableRow
                key={alert.id}
                onClick={() => handleRowClick(alert)}
                className="cursor-pointer"
              >
                <TableCell className="font-medium">{alert.id}</TableCell>
                <TableCell>{alert.type}</TableCell>
                <TableCell>
                  <Badge
                    variant={
                      alert.riskLevel === 'High'
                        ? 'destructive'
                        : alert.riskLevel === 'Medium'
                          ? 'secondary'
                          : 'outline'
                    }
                  >
                    {alert.riskLevel}
                  </Badge>
                </TableCell>
                <TableCell>{alert.timestamp}</TableCell>
                <TableCell>{alert.region}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <AlertDetailsDialog
          alert={selectedAlert}
          isOpen={isDialogOpen}
          onOpenChange={setIsDialogOpen}
        />
      </CardContent>
    </Card>
  );
}
