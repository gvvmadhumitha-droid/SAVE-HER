import React, {
  createContext, useContext, useState, ReactNode,
} from 'react';
import { Guardian, TimeOfDay, RouteResult, RouteType, UserReport } from '@/types';

interface AppState {
  userName:        string;
  setUserName:     (name: string) => void;
  guardians:       Guardian[];
  setGuardians:    (g: Guardian[]) => void;
  userReports:     UserReport[];
  setUserReports:  (r: UserReport[]) => void;
  timeOfDay:       TimeOfDay;
  setTimeOfDay:    (t: TimeOfDay) => void;
  routeResult:     RouteResult | null;
  setRouteResult:  (r: RouteResult | null) => void;
  selectedRoute:   RouteType;
  setSelectedRoute:(r: RouteType) => void;
}

const AppContext = createContext<AppState | null>(null);

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [userName,      setUserName]      = useState<string>('User');
  const [guardians,     setGuardians]     = useState<Guardian[]>([]);
  const [userReports,   setUserReports]   = useState<UserReport[]>([]);
  const [timeOfDay,     setTimeOfDay]     = useState<TimeOfDay>('night');
  const [routeResult,   setRouteResult]   = useState<RouteResult | null>(null);
  const [selectedRoute, setSelectedRoute] = useState<RouteType>('safest');

  return (
    <AppContext.Provider value={{
      userName,      setUserName,
      guardians,     setGuardians,
      userReports,   setUserReports,
      timeOfDay,     setTimeOfDay,
      routeResult,   setRouteResult,
      selectedRoute, setSelectedRoute,
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = (): AppState => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useAppContext must be inside AppProvider');
  return ctx;
};
