
'use client';

import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { type Alert } from '@/lib/mock-data';
import { Button } from '@/components/ui/button';
import { BrainCircuit, Loader2, FileText } from 'lucide-react';
import { getAlertSummary, getAnomalyInterpretation } from '@/lib/actions';
import { useToast } from '@/hooks/use-toast';
import { Badge } from '../ui/badge';
import { Separator } from '../ui/separator';
import { Skeleton } from '../ui/skeleton';

interface AlertDetailsDialogProps {
  alert: Alert | null;
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
}

export function AlertDetailsDialog({
  alert,
  isOpen,
  onOpenChange,
}: AlertDetailsDialogProps) {
  const { toast } = useToast();
  const [summary, setSummary] = useState('');
  const [isSummaryLoading, setIsSummaryLoading] = useState(false);
  const [interpretation, setInterpretation] = useState<{ interpretation: string, riskAssessment: string, recommendations: string} | null>(null);
  const [isInterpretationLoading, setIsInterpretationLoading] = useState(false);
  
  const handleSummarize = async () => {
    if (!alert) return;
    setIsSummaryLoading(true);
    setSummary('');

    const result = await getAlertSummary({
      alertDetails: alert.details,
      potentialCauses: alert.potentialCauses,
      impactedRegions: alert.region,
    });
    setIsSummaryLoading(false);

    if (result.success && result.data) {
      setSummary(result.data.summary);
    } else {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: result.error,
      });
    }
  };

  const handleInterpret = async () => {
    if (!alert) return;
    setIsInterpretationLoading(true);
    setInterpretation(null);

    const anomalyData = JSON.stringify({
      type: alert.type,
      description: alert.description,
      region: alert.region,
      riskScore: alert.riskScore,
    });

    const result = await getAnomalyInterpretation({
      anomalyData: anomalyData,
      contextualInformation: "Standard operating conditions",
    });
    setIsInterpretationLoading(false);

    if (result.success && result.data) {
      setInterpretation(result.data);
    } else {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: result.error,
      });
    }
  };

  const handleOpenChange = (open: boolean) => {
    if (!open) {
      // Reset state on close
      setSummary('');
      setInterpretation(null);
    }
    onOpenChange(open);
  };

  const riskBadgeVariant =
    alert?.riskLevel === 'High' ? 'destructive'
    : alert?.riskLevel === 'Medium' ? 'secondary'
    : 'default';

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-4">
            Alert Details: {alert?.id}
            {alert && <Badge variant={riskBadgeVariant}>{alert.riskLevel}</Badge>}
          </DialogTitle>
          <DialogDescription>
            {alert?.timestamp} &bull; {alert?.type} in {alert?.region}
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4 max-h-[70vh] overflow-y-auto pr-4">
          <div>
            <h3 className="font-semibold mb-2">Description</h3>
            <p className="text-sm text-muted-foreground">{alert?.description}</p>
          </div>
          <div>
            <h3 className="font-semibold mb-2">Detailed Findings</h3>
            <p className="text-sm text-muted-foreground">{alert?.details}</p>
          </div>
          <div>
            <h3 className="font-semibold mb-2">Potential Causes</h3>
            <p className="text-sm text-muted-foreground">{alert?.potentialCauses}</p>
          </div>

          <Separator />

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold flex items-center gap-2"><FileText className="w-5 h-5 text-primary" /> AI Summary</h3>
              <Button onClick={handleSummarize} disabled={isSummaryLoading}>
                {isSummaryLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Generate Summary
              </Button>
            </div>
            {isSummaryLoading && <Skeleton className="h-20 w-full" />}
            {summary && <p className="text-sm bg-secondary p-3 rounded-md">{summary}</p>}
          </div>

          <Separator />
          
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold flex items-center gap-2"><BrainCircuit className="w-5 h-5 text-primary" /> AI Interpretation</h3>
              <Button onClick={handleInterpret} disabled={isInterpretationLoading}>
                {isInterpretationLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Interpret Pattern
              </Button>
            </div>
            {isInterpretationLoading && (
              <div className="space-y-2">
                <Skeleton className="h-8 w-1/3" />
                <Skeleton className="h-16 w-full" />
                <Skeleton className="h-8 w-1/3" />
                <Skeleton className="h-12 w-full" />
              </div>
            )}
            {interpretation && (
              <div className="space-y-4 text-sm bg-secondary p-3 rounded-md">
                <div>
                  <h4 className="font-semibold mb-1">Interpretation</h4>
                  <p>{interpretation.interpretation}</p>
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Risk Assessment</h4>
                  <p>{interpretation.riskAssessment}</p>
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Recommendations</h4>
                  <p>{interpretation.recommendations}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
