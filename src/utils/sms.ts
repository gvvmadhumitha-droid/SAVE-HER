import * as SMS from 'expo-sms';
import { Guardian } from '@/types';

export const sendEmergencySMS = async (
  guardians: Guardian[],
  location: [number, number] | null,
  userName?: string
) => {
  const isAvailable = await SMS.isAvailableAsync();
  if (!isAvailable) {
    console.warn('SMS is not available on this device');
    return;
  }

  if (guardians.length === 0) {
    console.warn('No emergency contacts saved');
    return;
  }

  const phoneNumbers = guardians.map((g) => g.phone);
  const mapsLink = location 
    ? `https://www.google.com/maps/search/?api=1&query=${location[0]},${location[1]}`
    : 'Location unavailable';

  const fromName = userName ? ` from ${userName}` : '';
  const message = `🚨 EMERGENCY ALERT${fromName} 🚨\n\nI need help! My current location is:\n${mapsLink}\n\nPlease check on me immediately.`;

  try {
    const { result } = await SMS.sendSMSAsync(phoneNumbers, message);
    return result;
  } catch (error) {
    console.error('Failed to send SMS:', error);
    throw error;
  }
};
