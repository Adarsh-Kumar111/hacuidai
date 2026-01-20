'use client';

import { useState } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { type IngestedData, type DataAnalysisResult } from '@/lib/types';
import { Upload, Loader2, BrainCircuit, Flag } from 'lucide-react';
import { Separator } from '../ui/separator';
import { runDataAnalysis } from '@/lib/actions';
import { Badge } from '../ui/badge';
import { Skeleton } from '../ui/skeleton';
import { Textarea } from '../ui/textarea';

type DataSetType = 'Enrolment' | 'Demographic' | 'Biometric';

export function DataIngestionForm() {
  const { toast } = useToast();
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [dataSetType, setDataSetType] = useState<DataSetType>('Enrolment');
  const [parsedData, setParsedData] = useState<IngestedData[]>([]);
  const [additionalSignals, setAdditionalSignals] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<DataAnalysisResult | null>(null);


  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      setSelectedFile(event.target.files[0]);
      setParsedData([]);
      setAnalysisResult(null);
    }
  };

  const handleProcessFile = () => {
    if (!selectedFile) {
      toast({
        variant: 'destructive',
        title: 'No file selected',
        description: 'Please select a CSV file to process.',
      });
      return;
    }

    setIsLoading(true);
    setParsedData([]);
    setAnalysisResult(null);

    const reader = new FileReader();
    reader.onload = (e) => {
      const text = e.target?.result as string;
      try {
        const lines = text.trim().split('\n');
        if (lines.length < 2) {
          throw new Error('CSV file must have a header and at least one data row.');
        }
        const headers = lines[0].trim().split(',').map(h => h.trim());
        const expectedHeaders = ['timePeriod', 'location', 'count'];

        if (
          !expectedHeaders.every((h) => headers.includes(h)) ||
          headers.length !== expectedHeaders.length
        ) {
          throw new Error(`Invalid CSV headers. Expected: ${expectedHeaders.join(', ')}`);
        }

        const data: IngestedData[] = [];
        for (let i = 1; i < lines.length; i++) {
          const values = lines[i].trim().split(',');
          if (values.length === headers.length) {
            const row: any = {};
            headers.forEach((header, index) => {
              row[header] = values[index];
            });
            
            const count = parseInt(row.count, 10);
            if (isNaN(count)) {
                throw new Error(`Invalid count value in row ${i + 1}: ${row.count}`);
            }

            data.push({
              timePeriod: row.timePeriod,
              location: row.location,
              updateType: dataSetType,
              count: count,
            });
          }
        }
        setParsedData(data);
        toast({
          title: 'File processed successfully',
          description: `Ingested ${data.length} records.`,
        });
      } catch (error: any) {
        toast({
          variant: 'destructive',
          title: 'Error processing file',
          description: error.message || 'Please check the file format and content.',
        });
        setParsedData([]);
      } finally {
        setIsLoading(false);
      }
    };
    reader.onerror = () => {
      toast({
        variant: 'destructive',
        title: 'Error reading file',
        description: 'Could not read the selected file.',
      });
      setIsLoading(false);
    };
    reader.readAsText(selectedFile);
  };
  
  const handleAnalyzeData = async () => {
    if (parsedData.length === 0) {
      toast({
        variant: 'destructive',
        title: 'No data to analyze',
        description: 'Please process a file first.',
      });
      return;
    }
    
    setIsAnalyzing(true);
    setAnalysisResult(null);

    const input: any = { ingestedDataJson: JSON.stringify(parsedData) };
    if (additionalSignals) {
      try {
        JSON.parse(additionalSignals); // Validate JSON
        input.additionalSignalsJson = additionalSignals;
      } catch (error) {
        toast({
          variant: 'destructive',
          title: 'Invalid Additional Signals JSON',
          description: 'Please provide valid JSON or leave the field empty.',
        });
        setIsAnalyzing(false);
        return;
      }
    }

    const result = await runDataAnalysis(input);
    setIsAnalyzing(false);

    if (result.success && result.data) {
      setAnalysisResult(result.data);
      toast({
        title: 'Analysis complete',
        description: `Found ${result.data.detectedAnomalies.length} potential anomalies.`
      })
    } else {
      toast({
        variant: 'destructive',
        title: 'Analysis failed',
        description: result.error,
      });
    }
  }


  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Data Ingestion and Analysis</CardTitle>
          <CardDescription>
            Upload aggregated CSV datasets and provide additional data signals for a comprehensive, AI-driven analysis.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="space-y-2">
              <Label htmlFor="dataset-type">Primary Dataset Type</Label>
              <Select
                value={dataSetType}
                onValueChange={(value: DataSetType) => setDataSetType(value)}
              >
                <SelectTrigger id="dataset-type">
                  <SelectValue placeholder="Select dataset type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Enrolment">Aadhaar Enrolment</SelectItem>
                  <SelectItem value="Demographic">Demographic Updates</SelectItem>
                  <SelectItem value="Biometric">Biometric Updates</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="csv-file">Primary Dataset (CSV)</Label>
              <Input id="csv-file" type="file" accept=".csv" onChange={handleFileChange} />
              <p className="text-xs text-muted-foreground">Must contain headers: timePeriod, location, count.</p>
            </div>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="additional-signals">Additional Signals (Optional JSON)</Label>
            <Textarea
              id="additional-signals"
              placeholder='e.g., [{"signalType": "rejectionRate", "location": "Delhi", "value": 0.15}]'
              value={additionalSignals}
              onChange={(e) => setAdditionalSignals(e.target.value)}
              rows={3}
            />
            <p className="text-xs text-muted-foreground">
              Provide other aggregated signals like rejection trends or operator activity to enrich the analysis.
            </p>
          </div>

          <div className="flex gap-2">
            <Button onClick={handleProcessFile} disabled={isLoading || !selectedFile}>
              {isLoading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Upload className="mr-2 h-4 w-4" />
              )}
              Process File
            </Button>
            <Button onClick={handleAnalyzeData} disabled={isAnalyzing || parsedData.length === 0} variant="outline">
              {isAnalyzing ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <BrainCircuit className="mr-2 h-4 w-4" />
              )}
              Analyze with AI
            </Button>
          </div>

          {parsedData.length > 0 && (
            <div>
              <h3 className="mb-4 text-lg font-medium">Ingested Data Preview</h3>
              <div className="max-h-96 overflow-y-auto rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Time Period</TableHead>
                      <TableHead>Location</TableHead>
                      <TableHead>Update Type</TableHead>
                      <TableHead className="text-right">Count</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {parsedData.map((row, index) => (
                      <TableRow key={index}>
                        <TableCell>{row.timePeriod}</TableCell>
                        <TableCell>{row.location}</TableCell>
                        <TableCell>{row.updateType}</TableCell>
                        <TableCell className="text-right">{row.count.toLocaleString()}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
      {isAnalyzing && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Loader2 className="h-5 w-5 animate-spin" /> Analyzing Data...
            </CardTitle>
            <CardDescription>
              The AI is processing the ingested data to identify anomalies. This may take a moment.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Skeleton className="h-8 w-1/3" />
            <Skeleton className="h-24 w-full" />
            <Skeleton className="h-8 w-1/4" />
            <Skeleton className="h-40 w-full" />
          </CardContent>
        </Card>
      )}
      {analysisResult && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BrainCircuit className="h-6 w-6 text-primary" /> AI Analysis Results
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <h3 className="font-semibold mb-2">Analysis Summary</h3>
              <p className="text-sm text-muted-foreground bg-secondary p-3 rounded-md">{analysisResult.analysisSummary}</p>
            </div>
            
            <Separator />

            <div>
              <h3 className="font-semibold mb-2">Detected Anomalies</h3>
              {analysisResult.detectedAnomalies.length > 0 ? (
                 <div className="rounded-md border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Location</TableHead>
                        <TableHead>Details</TableHead>
                        <TableHead>Risk</TableHead>
                        <TableHead className="text-center">Flagged</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {analysisResult.detectedAnomalies.map((anomaly, index) => (
                        <TableRow key={index}>
                          <TableCell className="font-medium">{anomaly.location}</TableCell>
                          <TableCell>
                            <div className="font-medium">{anomaly.updateType} on {anomaly.timePeriod}</div>
                            <p className="text-sm text-muted-foreground">{anomaly.deviationDescription}</p>
                          </TableCell>
                          <TableCell>
                            <Badge variant={anomaly.riskLevel === 'High' ? 'destructive' : anomaly.riskLevel === 'Medium' ? 'secondary' : 'outline'}>
                              {anomaly.riskLevel} ({anomaly.riskScore})
                            </Badge>
                          </TableCell>
                          <TableCell className="text-center">
                            {anomaly.isFlagged && <Flag className="h-5 w-5 text-destructive mx-auto" />}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              ) : (
                <p className="text-sm text-muted-foreground text-center py-8 bg-secondary rounded-md">No significant anomalies detected.</p>
              )}
            </div>

          </CardContent>
        </Card>
      )}
    </div>
  );
}
