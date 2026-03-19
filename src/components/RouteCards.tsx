import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Route, RouteType } from '@/types';
import { Colors } from '@/constants/colors';
import { Typography } from '@/constants/typography';
import SafetyScoreBadge from './SafetyScoreBadge';

interface RouteCardsProps {
  routes:   Route[];
  selected: RouteType;
  onSelect: (t: RouteType) => void;
}

const ROUTE_ICONS: Record<RouteType, string> = {
  safest: '🛡️',
  balanced: '⚖️',
  fastest: '⚡'
};

const ROUTE_LABELS: Record<RouteType, string> = {
  safest: 'Safest',
  balanced: 'Balanced',
  fastest: 'Fastest'
};

export default function RouteCards({ routes, selected, onSelect }: RouteCardsProps) {
  return (
    <ScrollView 
      horizontal 
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}
    >
      {routes.map(route => {
        const isSelected = selected === route.type;
        const color = route.color;
        
        return (
          <TouchableOpacity 
            key={route.type}
            style={[
              styles.card,
              isSelected ? { 
                borderColor: color, 
                borderWidth: 2,
                backgroundColor: `${color}1A` // 10% opacity hex
              } : { 
                borderColor: Colors.surfaceBorder, 
                borderWidth: 1 
              }
            ]}
            onPress={() => onSelect(route.type)}
            activeOpacity={0.8}
          >
            {isSelected && route.type === 'safest' && (
              <View style={styles.recommendedBadge}>
                <Text style={styles.recommendedText}>Recommended</Text>
              </View>
            )}
            
            <View style={styles.header}>
              <Text style={styles.icon}>{ROUTE_ICONS[route.type]}</Text>
              <Text style={styles.typeLabel}>{ROUTE_LABELS[route.type]}</Text>
            </View>
            
            <View style={styles.stats}>
              <Text style={styles.time}>{route.time}</Text>
              <Text style={styles.dist}>{route.dist}</Text>
            </View>

            <View style={styles.badgeContainer}>
              <SafetyScoreBadge score={route.safetyScore} />
            </View>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    gap: 12,
    paddingTop: 8,
    paddingBottom: 16,
  },
  card: {
    width: 160,
    borderRadius: 16,
    padding: 12,
    backgroundColor: Colors.surfaceHigh,
    position: 'relative',
  },
  recommendedBadge: {
    position: 'absolute',
    top: -10,
    alignSelf: 'center',
    backgroundColor: Colors.primary,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
  },
  recommendedText: {
    ...Typography.xs,
    color: '#fff',
    fontWeight: Typography.weightBold,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    gap: 6,
  },
  icon: {
    fontSize: 16,
  },
  typeLabel: {
    ...Typography.sm,
    color: Colors.text,
    fontWeight: Typography.weightSemiBold,
  },
  stats: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 6,
    marginBottom: 12,
  },
  time: {
    ...Typography.lg,
    color: Colors.text,
    fontWeight: Typography.weightBold,
  },
  dist: {
    ...Typography.xs,
    color: Colors.textMuted,
  },
  badgeContainer: {
    alignItems: 'flex-start',
  }
});
