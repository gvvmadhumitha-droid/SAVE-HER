import { useState, useRef, useEffect, useCallback } from 'react';

export const useGuardianMode = () => {
  const [isActive,  setIsActive]  = useState(false);
  const [countdown, setCountdown] = useState<number | null>(null);
  const [alertSent, setAlertSent] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const activate = useCallback(() => setIsActive(true), []);

  const deactivate = useCallback(() => {
    setIsActive(false);
    setAlertSent(false);
    if (timerRef.current) clearInterval(timerRef.current);
    setCountdown(null);
  }, []);

  const startSimulation = useCallback(() => {
    setAlertSent(false);
    setCountdown(10);
  }, []);

  const cancelSimulation = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    setCountdown(null);
    setAlertSent(false);
  }, []);

  useEffect(() => {
    if (countdown === null) return;
    if (countdown === 0) {
      setAlertSent(true);
      setCountdown(null);
      return;
    }
    timerRef.current = setInterval(
      () => setCountdown((c) => (c !== null ? c - 1 : null)),
      1000
    );
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [countdown]);

  return {
    isActive, activate, deactivate,
    countdown, alertSent,
    startSimulation, cancelSimulation,
  };
};
