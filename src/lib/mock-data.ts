export type UpdateTrend = {
  month: string;
  enrolment: number;
  demographic: number;
  biometric: number;
};

export const updateTrendsData: UpdateTrend[] = [
  { month: 'Jan', enrolment: 2400, demographic: 4500, biometric: 1200 },
  { month: 'Feb', enrolment: 1890, demographic: 4800, biometric: 1500 },
  { month: 'Mar', enrolment: 2100, demographic: 4300, biometric: 1300 },
  { month: 'Apr', enrolment: 2780, demographic: 3908, biometric: 1100 },
  { month: 'May', enrolment: 1890, demographic: 4800, biometric: 1700 },
  { month: 'Jun', enrolment: 2390, demographic: 3800, biometric: 1400 },
  { month: 'Jul', enrolment: 3490, demographic: 4300, biometric: 1600 },
  { month: 'Aug', enrolment: 3520, demographic: 4400, biometric: 1800 },
  { month: 'Sep', enrolment: 3100, demographic: 4600, biometric: 1750 },
  { month: 'Oct', enrolment: 2980, demographic: 4200, biometric: 1650 },
  { month: 'Nov', enrolment: 3200, demographic: 4700, biometric: 1900 },
  { month: 'Dec', enrolment: 3800, demographic: 5100, biometric: 2100 },
];

export type RegionalUpdate = {
  region: string;
  updates: number;
};

export const regionalData: RegionalUpdate[] = [
    { region: 'North', updates: 154321 },
    { region: 'South', updates: 178901 },
    { region: 'East', updates: 145678 },
    { region: 'West', updates: 160123 },
    { region: 'Central', updates: 134567 },
    { region: 'North-East', updates: 23456 },
];

export type HeatmapData = {
    state: string;
    demographic: number;
    biometric: number;
    newEnrolments: number;
    total: number;
};

export const heatmapData: HeatmapData[] = [
    { state: 'Uttar Pradesh', demographic: 450, biometric: 300, newEnrolments: 200, total: 950 },
    { state: 'Maharashtra', demographic: 350, biometric: 250, newEnrolments: 150, total: 750 },
    { state: 'Bihar', demographic: 280, biometric: 180, newEnrolments: 120, total: 580 },
    { state: 'West Bengal', demographic: 220, biometric: 150, newEnrolments: 100, total: 470 },
    { state: 'Madhya Pradesh', demographic: 200, biometric: 130, newEnrolments: 90, total: 420 },
    { state: 'Rajasthan', demographic: 180, biometric: 120, newEnrolments: 80, total: 380 },
    { state: 'Tamil Nadu', demographic: 170, biometric: 110, newEnrolments: 70, total: 350 },
    { state: 'Karnataka', demographic: 160, biometric: 100, newEnrolments: 60, total: 320 },
    { state: 'Gujarat', demographic: 150, biometric: 90, newEnrolments: 50, total: 290 },
    { state: 'Andhra Pradesh', demographic: 120, biometric: 80, newEnrolments: 50, total: 250 },
    { state: 'Odisha', demographic: 100, biometric: 70, newEnrolments: 40, total: 210 },
    { state: 'Kerala', demographic: 90, biometric: 60, newEnrolments: 30, total: 180 },
];

export type RiskLevel = 'Low' | 'Medium' | 'High';

export type Alert = {
  id: string;
  timestamp: string;
  type: string;
  description: string;
  riskScore: number;
  riskLevel: RiskLevel;
  region: string;
  details: string;
  potentialCauses: string;
};

export const alertsData: Alert[] = [
    { id: 'ALT-001', timestamp: '2023-10-27 14:30:00', type: 'Spike in Updates', description: 'Unusual spike in demographic updates in Mumbai.', riskScore: 85, riskLevel: 'High', region: 'West', details: 'Detected a 300% increase in demographic updates over the last 24 hours in the Mumbai metropolitan area.', potentialCauses: 'Possible coordinated fraudulent activity or a systemic issue with an update center.' },
    { id: 'ALT-002', timestamp: '2023-10-27 10:15:00', type: 'High Frequency Updates', description: 'An unusually high number of biometric updates from a single center.', riskScore: 92, riskLevel: 'High', region: 'South', details: 'A single update center in Chennai reported over 500 biometric updates in a 1-hour window, far exceeding its average capacity.', potentialCauses: 'Automated script attack or compromised operator credentials.' },
    { id: 'ALT-003', timestamp: '2023-10-26 18:00:00', type: 'Regional Irregularity', description: 'Update volume in rural Bihar is 5x the national average.', riskScore: 65, riskLevel: 'Medium', region: 'East', details: 'Aggregated data from rural districts in Bihar show an abnormally high update rate compared to historical and national averages for similar regions.', potentialCauses: 'New government scheme rollout causing a rush, or a localized data quality issue.' },
    { id: 'ALT-004', timestamp: '2023-10-26 09:00:00', type: 'Low Enrolment Anomaly', description: 'New enrolments dropped by 90% in North East region.', riskScore: 55, riskLevel: 'Medium', region: 'NE', details: 'A sharp decline in new Aadhaar enrolments across all states in the North East region.', potentialCauses: 'Connectivity issues, portal downtime, or a strike by enrolment operators.' },
    { id: 'ALT-005', timestamp: '2023-10-25 22:10:00', type: 'Unusual Update Time', description: 'High volume of updates outside of business hours.', riskScore: 40, riskLevel: 'Low', region: 'Central', details: 'A significant number of updates were processed between 10 PM and 4 AM.', potentialCauses: 'Batch processing job running at an unusual time.' },
];

export type AuditLog = {
    id: string;
    timestamp: string;
    user: string;
    action: string;
    details: string;
};
  
export const auditLogsData: AuditLog[] = [
    { id: 'LOG-001', timestamp: '2023-10-27 14:35:02', user: 'System', action: 'Generated Alert', details: 'Alert ALT-001 (High Risk) created for unusual spike in updates in Mumbai.' },
    { id: 'LOG-002', timestamp: '2023-10-27 14:40:15', user: 'admin@uidai.gov.in', action: 'Viewed Alert', details: 'Viewed details for Alert ALT-001.' },
    { id: 'LOG-003', timestamp: '2023-10-27 14:42:00', user: 'admin@uidai.gov.in', action: 'Triggered AI Interpretation', details: 'Requested AI interpretation for Alert ALT-001.' },
    { id: 'LOG-004', timestamp: '2023-10-27 10:20:11', user: 'System', action: 'Generated Alert', details: 'Alert ALT-002 (High Risk) created for repeat biometric updates.' },
    { id: 'LOG-005', timestamp: '2023-10-26 18:05:00', user: 'System', action: 'Generated Alert', details: 'Alert ALT-003 (Medium Risk) created for regional irregularity in Bihar.' },
    { id: 'LOG-006', timestamp: '2023-10-26 18:10:30', user: 'supervisor@uidai.gov.in', action: 'Viewed Alert', details: 'Viewed details for Alert ALT-003.' },
    { id: 'LOG-007', timestamp: '2023-10-26 09:02:45', user: 'System', action: 'Generated Alert', details: 'Alert ALT-004 (Medium Risk) created for low enrolment anomaly in North East.' },
];
