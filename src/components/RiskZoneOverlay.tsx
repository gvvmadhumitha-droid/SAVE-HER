import React from 'react';
import { Alert } from 'react-native';
import { Polygon } from 'react-native-maps';
import { RiskZone } from '@/types';
import { Colors } from '@/constants/colors';

interface RiskZoneOverlayProps {
  zones: RiskZone[];
}

export default function RiskZoneOverlay({ zones }: RiskZoneOverlayProps) {
  return (
    <>
      {zones.map((zone) => {
        let fillColor = Colors.riskLow;
        let strokeColor = Colors.riskLowBorder;

        if (zone.risk_score >= 8) {
          fillColor = Colors.riskHigh;
          strokeColor = Colors.riskHighBorder;
        } else if (zone.risk_score >= 5) {
          fillColor = Colors.riskMedium;
          strokeColor = Colors.riskMediumBorder;
        }

        return (
          <Polygon
            key={zone.id}
            coordinates={zone.coordinates.map(([lat, lon]) => ({
              latitude: lat,
              longitude: lon,
            }))}
            fillColor={fillColor}
            strokeColor={strokeColor}
            strokeWidth={1.5}
            tappable={true}
            onPress={() => {
              Alert.alert(
                zone.name,
                `Risk: ${zone.risk_score}/10\nLighting: ${zone.factors.lighting}\nIncidents: ${zone.factors.incidents}`
              );
            }}
          />
        );
      })}
    </>
  );
}
