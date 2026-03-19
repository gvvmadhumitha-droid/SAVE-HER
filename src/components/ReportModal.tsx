import React, { useState } from 'react';
import { 
  View, Text, StyleSheet, Modal, 
  TouchableOpacity, TextInput, Pressable 
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/constants/colors';
import { Typography } from '@/constants/typography';
import { ReportCategory } from '@/types';

interface ReportModalProps {
  visible: boolean;
  onClose: () => void;
  onSubmit: (category: ReportCategory, desc: string) => void;
}

const CATEGORIES: { label: string; value: ReportCategory; icon: any }[] = [
  { label: 'Poor Lighting',    value: 'lighting',   icon: 'flashlight-outline' },
  { label: 'Harassment Spot',  value: 'harassment', icon: 'people-outline' },
  { label: 'General Danger',   value: 'danger',     icon: 'warning-outline' },
  { label: 'Other Concern',    value: 'other',      icon: 'help-circle-outline' },
];

export default function ReportModal({ visible, onClose, onSubmit }: ReportModalProps) {
  const [selected, setSelected] = useState<ReportCategory>('lighting');
  const [desc, setDesc] = useState('');

  const handleSub = () => {
    onSubmit(selected, desc);
    setDesc('');
    onClose();
  };

  return (
    <Modal visible={visible} transparent animationType="slide">
      <Pressable style={styles.overlay} onPress={onClose}>
        <Pressable style={styles.content}>
          <View style={styles.header}>
            <Text style={styles.title}>Report Incident</Text>
            <TouchableOpacity onPress={onClose}>
              <Ionicons name="close" size={24} color={Colors.textDim} />
            </TouchableOpacity>
          </View>

          <Text style={styles.subtitle}>What safety concern did you notice at your location?</Text>

          <View style={styles.grid}>
            {CATEGORIES.map((cat) => (
              <TouchableOpacity
                key={cat.value}
                style={[
                  styles.catBtn,
                  selected === cat.value && styles.catBtnActive
                ]}
                onPress={() => setSelected(cat.value)}
              >
                <Ionicons 
                  name={cat.icon} 
                  size={24} 
                  color={selected === cat.value ? '#fff' : Colors.primary} 
                />
                <Text style={[
                  styles.catLabel,
                  selected === cat.value && styles.catLabelActive
                ]}>{cat.label}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <TextInput
            style={styles.input}
            placeholder="Additional details (optional)..."
            placeholderTextColor={Colors.textDim}
            multiline
            numberOfLines={3}
            value={desc}
            onChangeText={setDesc}
          />

          <TouchableOpacity style={styles.submitBtn} onPress={handleSub}>
            <Text style={styles.submitBtnText}>Submit Report</Text>
          </TouchableOpacity>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'flex-end',
  },
  content: {
    backgroundColor: Colors.surface,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    paddingBottom: 40,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  title: {
    ...Typography.lg,
    color: Colors.text,
    fontWeight: Typography.weightBold,
  },
  subtitle: {
    ...Typography.sm,
    color: Colors.textDim,
    marginBottom: 20,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 20,
  },
  catBtn: {
    width: '47%',
    backgroundColor: Colors.surfaceHigh,
    padding: 16,
    borderRadius: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'transparent',
  },
  catBtnActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  catLabel: {
    ...Typography.xs,
    color: Colors.text,
    marginTop: 8,
    textAlign: 'center',
  },
  catLabelActive: {
    color: '#fff',
    fontWeight: Typography.weightSemiBold,
  },
  input: {
    backgroundColor: Colors.surfaceHigh,
    borderRadius: 12,
    padding: 12,
    color: Colors.text,
    ...Typography.base,
    textAlignVertical: 'top',
    height: 80,
    marginBottom: 24,
  },
  submitBtn: {
    backgroundColor: Colors.primary,
    height: 52,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  submitBtnText: {
    ...Typography.md,
    color: '#fff',
    fontWeight: Typography.weightBold,
  },
});
