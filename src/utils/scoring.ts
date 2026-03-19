import { RiskZone, TimeOfDay, UserReport } from '@/types';
import { isPointInPolygon, euclideanDist, haversineKm } from './geometry';

export const calculateRouteSafetyScore = (
  routeCoordinates: [number, number][],
  riskZones: RiskZone[],
  timeOfDay: TimeOfDay = 'night',
  userReports: UserReport[] = []
): number => {
  let totalPenalty = 0;

  // 1. Official Risk Zones
  riskZones.forEach((zone) => {
    let insideCount = 0;
    let bufferCount = 0;

    routeCoordinates.forEach((pt) => {
      if (isPointInPolygon(pt, zone.coordinates)) {
        insideCount++;
      } else if (zone.centroid && euclideanDist(pt, zone.centroid) < 0.012) {
        bufferCount++;
      }
    });

    const multiplier =
      timeOfDay === 'night'
        ? zone.factors.lighting === 'Poor' ? 5.0 : 3.0
        : 2.0;

    if (insideCount > 0) {
      // Extremely high penalty for being inside a red zone
      totalPenalty += zone.risk_score * multiplier * 5 + Math.min(insideCount * 1.5, 50);
    } else if (bufferCount > 0) {
      // Heavy penalty for being near a red zone
      totalPenalty += zone.risk_score * 3 * multiplier + Math.min(bufferCount * 0.8, 25);
    }
  });

  // 2. User UserReports (Crowdsourced)
  userReports.forEach((report) => {
    const isNear = routeCoordinates.some((pt) => {
      // Penalty within 500m of reported incident (increased buffer)
      return haversineKm(pt, report.coordinate) < 0.5;
    });

    if (isNear) {
      const categoryPenalty = 
        report.category === 'danger' ? 40 :
        report.category === 'harassment' ? 35 :
        report.category === 'lighting' && timeOfDay === 'night' ? 30 : 20;
      
      totalPenalty += categoryPenalty;
    }
  });

  let finalScore = Math.min(99, Math.max(12, Math.round(100 - totalPenalty)));
  if (totalPenalty === 0) {
    const fuzz = Math.min(8, Math.round(routeCoordinates.length * 0.008));
    finalScore = Math.max(85, 99 - fuzz);
  }
  return finalScore;
};

export const getScoreColor = (score: number): string => {
  if (score >= 75) return '#00C97B';
  if (score >= 50) return '#F59E0B';
  return '#FF3B3B';
};

export const getScoreLabel = (score: number): string => {
  if (score >= 75) return 'Safe';
  if (score >= 50) return 'Moderate Risk';
  return 'High Risk';
};
