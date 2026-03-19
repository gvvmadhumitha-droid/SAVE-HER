export interface Coordinate {
  lat: number;
  lon: number;
}

export interface RiskZone {
  id: string;
  name: string;
  risk_score: number;
  factors: {
    lighting: 'Poor' | 'Minimal' | 'Adequate' | 'Good';
    incidents: 'High' | 'Medium' | 'Low';
  };
  centroid: [number, number];
  coordinates: [number, number][];
}

export interface Route {
  coordinates: [number, number][];
  durationSeconds: number;
  time: string;
  dist: string;
  safetyScore: number;
  type: 'safest' | 'balanced' | 'fastest';
  color: string;
}

export interface RouteResult {
  safest: Route;
  balanced: Route;
  fastest: Route;
  start: [number, number];
  end: [number, number];
}

export interface Guardian {
  id: string;
  name: string;
  phone: string;
}

export type ReportCategory = 'lighting' | 'harassment' | 'danger' | 'other';

export interface UserReport {
  id: string;
  category: ReportCategory;
  coordinate: [number, number];
  timestamp: number;
  description: string;
}

export type TimeOfDay = 'day' | 'night';
export type RouteType = 'safest' | 'balanced' | 'fastest';
