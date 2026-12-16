export interface AccountSubItem {
  id: string;
  label: string;
  amount: string;
}

export interface AccountGroup {
  id: string;
  label: string;
  amount: string;
  defaultOpen: boolean;
  children: AccountSubItem[];
}

export interface SparklinePoint {
  date: string;
  value: number;
  displayValue: string;
  x: number;
  y: number;
}

export const navTabs = ['Courses', 'Dashboard', 'Schedule', 'Support'] as const;

export const accountGroups: AccountGroup[] = [
  {
    id: 'banking',
    label: 'Banking',
    amount: '$9,681.49',
    defaultOpen: false,
    children: [
      { id: 'chase-checking', label: 'Primary Checking', amount: '$6,420.15' },
      { id: 'high-yield', label: 'High-Yield Reserve', amount: '$3,261.34' },
    ],
  },
  {
    id: 'cash-checking',
    label: 'Cash & checking',
    amount: '$7,583.00',
    defaultOpen: true,
    children: [
      { id: 'wise', label: 'WISE', amount: '$5,299.52' },
      { id: 'savings-goal', label: 'Savings goal', amount: '$958.00' },
      { id: 'available-balance', label: 'Available balance', amount: '$7,602.15' },
    ],
  },
];

export const spendingBars = [
  {
    id: 'actual',
    label: '$22.548',
    category: 'Essential expenses',
    heightPx: 98,
    variant: 'dark' as const,
  },
  {
    id: 'variable',
    label: '$12.432',
    category: 'Flexible & lifestyle',
    heightPx: 72,
    badge: '+10%',
    variant: 'purple' as const,
  },
  {
    id: 'planned',
    label: '$16.864',
    category: 'Scheduled / planned',
    heightPx: 50,
    variant: 'hatched' as const,
  },
];

export const gaugeSegments = [
  {
    id: 'available',
    label: 'Available',
    amount: '4,682',
    color: '#F14A27',
    gradientId: 'gaugeRed',
    startAngle: 142,
    endAngle: 278,
  },
  {
    id: 'planned',
    label: 'Planned',
    amount: '2,410',
    color: '#F8CA44',
    gradientId: 'gaugeYellow',
    startAngle: 288,
    endAngle: 354,
  },
  {
    id: 'other',
    label: 'Other',
    amount: '1,190',
    color: '#7047EB',
    gradientId: 'gaugePurple',
    startAngle: 364,
    endAngle: 400,
  },
];

export const incomeSeries: SparklinePoint[] = [
  { date: 'Jan 22', value: 2150, displayValue: '$2,150', x: 8, y: 112 },
  { date: 'Jan 29', value: 2380, displayValue: '$2,380', x: 64, y: 110 },
  { date: 'Feb 05', value: 2890, displayValue: '$2,890', x: 116, y: 88 },
  { date: 'Feb 12', value: 3800, displayValue: '$3,800', x: 162, y: 58 },
  { date: 'Feb 19', value: 4210, displayValue: '$4,210', x: 222, y: 26 },
  { date: 'Feb 24', value: 4480, displayValue: '$4,480', x: 282, y: 10 },
];

export const fitnessSeries: SparklinePoint[] = [
  { date: 'Jan 25', value: 64, displayValue: '$64', x: 8, y: 102 },
  { date: 'Feb 01', value: 62, displayValue: '$62', x: 66, y: 104 },
  { date: 'Feb 10', value: 74, displayValue: '$74', x: 122, y: 92 },
  { date: 'Feb 18', value: 89, displayValue: '$89', x: 168, y: 76 },
  { date: 'Feb 24', value: 104, displayValue: '$104', x: 226, y: 52 },
  { date: 'Feb 28', value: 118, displayValue: '$118', x: 282, y: 30 },
];
