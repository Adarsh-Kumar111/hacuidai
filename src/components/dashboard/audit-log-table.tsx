import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { auditLogsData } from '@/lib/mock-data';
import { Badge } from '../ui/badge';

export function AuditLogTable() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Audit Log</CardTitle>
        <CardDescription>
          A log of all system activities and user actions.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Timestamp</TableHead>
              <TableHead>User/System</TableHead>
              <TableHead>Action</TableHead>
              <TableHead>Details</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {auditLogsData.map((log) => (
              <TableRow key={log.id}>
                <TableCell className="text-muted-foreground">
                  {log.timestamp}
                </TableCell>
                <TableCell className="font-medium">
                  {log.user === 'System' ? (
                    <Badge variant="outline">{log.user}</Badge>
                  ) : (
                    log.user
                  )}
                </TableCell>
                <TableCell>{log.action}</TableCell>
                <TableCell>{log.details}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
