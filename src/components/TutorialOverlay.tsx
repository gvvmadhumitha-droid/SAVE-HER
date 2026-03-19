import React, { useState } from 'react';
import { 
  View, Text, StyleSheet, Modal, 
  TouchableOpacity, Animated 
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/constants/colors';
import { Typography } from '@/constants/typography';

interface TutorialOverlayProps {
  visible: boolean;
  onClose: () => void;
}

export default function TutorialOverlay({ visible, onClose }: TutorialOverlayProps) {
  const [step, setStep] = useState(0);

  const STEPS = [
    {
      title: 'SOS Alert',
      desc: 'LONG-PRESS the SOS button for 1 second to send an immediate emergency SMS to your guardians with your location.',
      icon: 'alert-circle',
      color: Colors.danger,
    },
    {
      title: 'Report Incidents',
      desc: 'Tap the megaphone icon to report safety concerns like poor lighting. These reports help the app find safer routes for you!',
      icon: 'megaphone',
      color: Colors.primary,
    },
    {
      title: 'Guardian Mode',
      desc: 'Activate Guardian Mode when traveling. If you deviate or stay in an unsafe area, your guardians are automatically alerted.',
      icon: 'shield-checkmark',
      color: '#00C97B',
    }
  ];

  const handleNext = () => {
    if (step < STEPS.length - 1) {
      setStep(step + 1);
    } else {
      onClose();
    }
  };

  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.overlay}>
        <View style={styles.card}>
          <View style={[styles.iconCircle, { backgroundColor: STEPS[step].color + '20' }]}>
            <Ionicons name={STEPS[step].icon as any} size={40} color={STEPS[step].color} />
          </View>
          
          <Text style={styles.title}>{STEPS[step].title}</Text>
          <Text style={styles.desc}>{STEPS[step].desc}</Text>

          <View style={styles.footer}>
            <View style={styles.dots}>
              {STEPS.map((_, i) => (
                <View 
                  key={i} 
                  style={[styles.dot, i === step && styles.dotActive]} 
                />
              ))}
            </View>
            
            <TouchableOpacity style={styles.nextBtn} onPress={handleNext}>
              <Text style={styles.nextText}>
                {step === STEPS.length - 1 ? 'Got it!' : 'Next'}
              </Text>
              <Ionicons 
                name={step === STEPS.length - 1 ? 'checkmark' : 'arrow-forward'} 
                size={18} 
                color="#fff" 
              />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.85)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  card: {
    backgroundColor: Colors.surface,
    borderRadius: 24,
    padding: 30,
    width: '100%',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.surfaceBorder,
    elevation: 20,
  },
  iconCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  title: {
    ...Typography.lg,
    color: Colors.text,
    fontWeight: Typography.weightBold,
    marginBottom: 12,
    textAlign: 'center',
  },
  desc: {
    ...Typography.base,
    color: Colors.textDim,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 30,
  },
  footer: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  dots: {
    flexDirection: 'row',
    gap: 6,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.surfaceHigh,
  },
  dotActive: {
    backgroundColor: Colors.primary,
    width: 20,
  },
  nextBtn: {
    backgroundColor: Colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 12,
    gap: 8,
  },
  nextText: {
    ...Typography.md,
    color: '#fff',
    fontWeight: Typography.weightBold,
  }
});
