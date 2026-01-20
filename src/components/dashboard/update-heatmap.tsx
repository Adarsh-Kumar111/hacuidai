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
import { heatmapData } from '@/lib/mock-data';

// A simple color scale function
const getColorForValue = (value: number, max: number) => {
  if (value === 0) return 'transparent';
  const intensity = Math.min(value / max, 1);
  // Using a blue hue for the heatmap
  const hue = 210; 
  const saturation = 80;
  const lightness = 95 - intensity * 45; // from light blue to darker blue
  return `hsl(${hue}, ${saturation}%, ${lightness}%)`;
};

export function UpdateHeatmap() {
  const maxTotal = Math.max(...heatmapData.map((d) => d.total));

  return (
    <Card>
      <CardHeader>
        <CardTitle>Update Intensity Heatmap</CardTitle>
        <CardDescription>Update intensity by state (last 24h).</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>State</TableHead>
              <TableHead className="text-right">Demographic</TableHead>
              <TableHead className="text-right">Biometric</TableHead>
              <TableHead className="text-right">New</TableHead>
              <TableHead className="text-right font-bold">Total</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {heatmapData
              .sort((a, b) => b.total - a.total)
              .map((item) => (
                <TableRow key={item.state}>
                  <TableCell className="font-medium">{item.state}</TableCell>
                  <TableCell
                    className="text-right"
                    style={{ backgroundColor: getColorForValue(item.demographic, maxTotal) }}
                  >
                    {item.demographic.toLocaleString()}
                  </TableCell>
                  <TableCell
                    className="text-right"
                    style={{ backgroundColor: getColorForValue(item.biometric, maxTotal) }}
                  >
                    {item.biometric.toLocaleString()}
                  </TableCell>
                  <TableCell
                    className="text-right"
                    style={{ backgroundColor: getColorForValue(item.newEnrolments, maxTotal) }}
                  >
                    {item.newEnrolments.toLocaleString()}
                  </TableCell>
                  <TableCell
                    className="text-right font-bold"
                    style={{ backgroundColor: getColorForValue(item.total, maxTotal) }}
                  >
                    {item.total.toLocaleString()}
                  </TableCell>
                </TableRow>
              ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
