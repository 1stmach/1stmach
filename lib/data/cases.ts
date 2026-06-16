export interface ProjectCase {
  id: string;
  region: string;
  country: string;
  title: string;
  description: string;
  pumpModel: string;
  image: string;
}

export const projectCases: ProjectCase[] = [
  {
    id: 'russia-1',
    region: 'Russia',
    country: 'Russia',
    title: 'Moscow Metro Extension Project',
    description: 'Supplied 5 units of HBT80 stationary pumps for the Moscow Metro underground tunnel construction, successfully completing 12,000 cubic meters of concrete pouring in extreme cold conditions.',
    pumpModel: 'HBT80 Stationary Pump',
    image: '/images/cases/russia-project.jpg',
  },
  {
    id: 'middle-east-1',
    region: 'Middle East',
    country: 'Saudi Arabia',
    title: 'Riyadh Commercial Complex',
    description: 'Provided 8 units of HBT60D diesel pumps for a large-scale commercial complex construction in Riyadh, operating efficiently in high-temperature desert conditions.',
    pumpModel: 'HBT60D Diesel Pump',
    image: '/images/cases/middle-east-project.jpg',
  },
  {
    id: 'south-america-1',
    region: 'South America',
    country: 'Brazil',
    title: 'São Paulo High-Rise Building',
    description: 'Delivered 3 units of HBT80 high-rise pumps for a 45-story residential tower in São Paulo, achieving concrete delivery to 150 meters height.',
    pumpModel: 'HBT80 Stationary Pump',
    image: '/images/cases/south-america-project.jpg',
  },
  {
    id: 'southeast-asia-1',
    region: 'Southeast Asia',
    country: 'Indonesia',
    title: 'Jakarta Infrastructure Development',
    description: 'Supplied 10 units of HBT40E electric pumps for Jakarta urban infrastructure development, supporting bridge and road construction projects.',
    pumpModel: 'HBT40E Electric Pump',
    image: '/images/cases/southeast-asia-project.jpg',
  },
];

export function getCasesByRegion(region: string): ProjectCase[] {
  return projectCases.filter((c) => c.region === region);
}

export function getCaseById(id: string): ProjectCase | undefined {
  return projectCases.find((c) => c.id === id);
}
