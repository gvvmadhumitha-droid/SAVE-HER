import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { getScoreColor, getScoreLabel } from '@/utils/scoring';
import { Typography } from '@/constants/typography';

interface SafetyScoreBadgeProps {
  score: number;
}

export default function SafetyScoreBadge({ score }: SafetyScoreBadgeProps) {
  const color = getScoreColor(score);
  const label = getScoreLabel(score);

  return (
    <View style={styles.container}>
      <View style={[
        styles.pill, 
        { 
          backgroundColor: `${color}26`, // ~15% opacity hex
          borderColor: color 
        }
      ]}>
        <View style={styles.textRow}>
          <Text style={[styles.scoreText, { color }]}>{score}</Text>
          <Text style={[styles.maxText, { color }]}>/ 100</Text>
        </View>
        <Text style={[styles.labelText, { color }]}>{label}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
  },
  pill: {
    borderRadius: 99,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderWidth: 1,
    alignItems: 'center',
  },
  textRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 2,
  },
  scoreText: {
    ...Typography.base,
    fontWeight: Typography.weightExtraBold,
  },
  maxText: {
    ...Typography.xs,
    opacity: 0.8,
  },
  labelText: {
    ...Typography.xs,
    fontWeight: Typography.weightMedium,
    marginTop: -2,
  }
});
