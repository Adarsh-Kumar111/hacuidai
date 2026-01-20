export type IngestedData = {
  timePeriod: string;
  location: string;
  updateType: 'Enrolment' | 'Demographic' | 'Biometric';
  count: number;
};

export type DetectedAnomaly = {
  location: string;
  updateType: string;
  timePeriod: string;
  deviationDescription: string;
  riskScore: number;
  riskLevel: 'Low' | 'Medium' | 'High';
  isFlagged: boolean;
};

export type DataAnalysisResult = {
  analysisSummary: string;
  detectedAnomalies: DetectedAnomaly[];
};
