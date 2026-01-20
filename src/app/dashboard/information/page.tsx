import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle, Zap, Scale, Users } from 'lucide-react';

export default function InformationPage() {
  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle>About the Aadhaar Integrity Monitor</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            This system is an intelligent, non-intrusive monitoring solution designed to identify anomalies and potential integrity issues in aggregated Aadhaar update data. It leverages AI to provide investigators with powerful tools to ensure the reliability of the Aadhaar ecosystem without compromising user privacy or experience.
          </p>
        </CardContent>
      </Card>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center gap-4">
            <Zap className="h-8 w-8 text-primary" />
            <CardTitle>Improves Early Detection</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              By analyzing patterns at scale, the AI engine can identify subtle anomalies that traditional rule-based systems might miss. This enables proactive identification of potential fraud or systemic issues before they escalate.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center gap-4">
            <CheckCircle className="h-8 w-8 text-primary" />
            <CardTitle>Reduces Manual Audit Effort</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              The system automates the initial analysis of massive datasets, flagging only high-risk patterns for human review. This frees up investigators to focus on complex cases that require their expertise.
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center gap-4">
            <Users className="h-8 w-8 text-primary" />
            <CardTitle>Preserves User Experience</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              The monitoring is non-intrusive and operates on aggregated, non-personal data. It does not block or interfere with the Aadhaar update process, ensuring a seamless experience for residents.
            </p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center gap-4">
            <Scale className="h-8 w-8 text-primary" />
            <CardTitle>Designed for Scale</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            The system is designed to be lightweight, modular, and scalable. This architecture makes it suitable for nationwide deployment across UIDAI’s vast and complex ecosystem, capable of handling millions of transactions daily.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
