import React, { useState, useRef, useEffect } from 'react';
import {
  View, StyleSheet, Alert,
  KeyboardAvoidingView, Platform,
  TouchableOpacity,
} from 'react-native';
import MapView, {
  Polyline, Marker,
  PROVIDER_DEFAULT,
} from 'react-native-maps';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { Colors }     from '@/constants/colors';
import { RISK_ZONES } from '@/constants/riskZones';
import { fetchRoutes }               from '@/utils/routing';
import { calculateRouteSafetyScore } from '@/utils/scoring';
import { useAppContext }   from '@/context/AppContext';
import { useGuardianMode } from '@/hooks/useGuardianMode';
import { useLocation }     from '@/hooks/useLocation';
import { sendEmergencySMS } from '@/utils/sms';

import SearchPanel     from '@/components/SearchPanel';
import RouteCards      from '@/components/RouteCards';
import SOSButton       from '@/components/SOSButton';
import GuardianBanner  from '@/components/GuardianBanner';
import RiskZoneOverlay from '@/components/RiskZoneOverlay';
import ReportModal     from '@/components/ReportModal';
import TutorialOverlay   from '@/components/TutorialOverlay';
import { Route, RouteType, UserReport, ReportCategory } from '@/types';

const STORAGE_REPORTS_KEY = 'safeher_user_reports';
const STORAGE_TUTORIAL_KEY = 'safeher_tutorial_seen';
const USER_KEY = 'safeher_user_name';

const SIMULATE_COORDS: [number, number] = [13.0680, 80.2660];

const CHENNAI_REGION = {
  latitude: 13.0827, longitude: 80.2707,
  latitudeDelta: 0.12, longitudeDelta: 0.12,
};



export default function MapScreen() {
  const insets = useSafeAreaInsets();
  const mapRef = useRef<MapView>(null);

  const {
    userName, setUserName,
    guardians,
    userReports, setUserReports,
    timeOfDay, setTimeOfDay,
    setRouteResult,
    selectedRoute, setSelectedRoute,
  } = useAppContext();

  const guardian = useGuardianMode();
  const location = useLocation();

  const [origin,      setOrigin]      = useState('');
  const [destination, setDestination] = useState('');
  const [routes,      setRoutes]      = useState<Route[]>([]);
  const [markers,     setMarkers]     = useState<{
    start: [number, number]; end: [number, number];
  } | null>(null);
  const [loading,   setLoading]   = useState(false);
  const [sosActive, setSosActive] = useState(false);
  const [reportModalVisible, setReportModalVisible] = useState(false);
  const [tutorialVisible, setTutorialVisible] = useState(false);

  /* ── Load User & Tutorial ───────────────────────────── */
  useEffect(() => {
    const loadInit = async () => {
      try {
        const [reports, seen, uName] = await Promise.all([
          AsyncStorage.getItem(STORAGE_REPORTS_KEY),
          AsyncStorage.getItem(STORAGE_TUTORIAL_KEY),
          AsyncStorage.getItem(USER_KEY)
        ]);
        if (reports) setUserReports(JSON.parse(reports));
        if (!seen) setTutorialVisible(true);
        if (uName) setUserName(uName);
      } catch (e) {
        console.error('Failed to load init data', e);
      }
    };
    loadInit();
  }, []);

  const handleTutorialClose = async () => {
    setTutorialVisible(false);
    try {
      await AsyncStorage.setItem(STORAGE_TUTORIAL_KEY, 'true');
    } catch (e) {}
  };

  /* ── Find Routes ───────────────────────────────────── */
  const handleFindRoutes = async () => {
    if (!origin || !destination) {
      Alert.alert('Missing Input', 'Enter both origin and destination.');
      return;
    }
    setLoading(true);
    try {
      const { routes: raw, start, end } = await fetchRoutes(origin, destination);

      const scored = raw.map((r, i) => {
        const base    = calculateRouteSafetyScore(r.coordinates, RISK_ZONES, timeOfDay, userReports);
        const penalty = Math.floor(r.durationSeconds / 180);
        return { ...r, safetyScore: Math.max(15, base - penalty - i) };
      });

      const byTime  = [...scored].sort((a, b) => a.durationSeconds - b.durationSeconds);
      const fastest = { ...byTime[0], type: 'fastest'  as RouteType, color: Colors.routeFastest };
      const rest    = [byTime[1], byTime[2]].sort((a, b) => b.safetyScore - a.safetyScore);
      const safest  = { ...rest[0], type: 'safest'   as RouteType, color: Colors.routeSafe };
      const balanced= { ...rest[1], type: 'balanced' as RouteType, color: Colors.routeBalanced };

      const result = [safest, balanced, fastest];
      setRoutes(result);
      setMarkers({ start, end });
      setRouteResult({ safest, balanced, fastest, start, end });
      setSelectedRoute('safest');

      mapRef.current?.fitToCoordinates(
        [
          { latitude: start[0], longitude: start[1] },
          { latitude: end[0],   longitude: end[1]   },
        ],
        { edgePadding: { top: 120, right: 40, bottom: 320, left: 40 }, animated: true }
      );
    } catch (e: any) {
      Alert.alert('Error', e.message ?? 'Could not find routes.');
    } finally {
      setLoading(false);
    }
  };

  /* ── GPS autofill ──────────────────────────────────── */
  const handleUseGPS = async () => {
    await location.requestLocation();
    if (location.coords) {
      setOrigin(
        `${location.coords[0].toFixed(5)}, ${location.coords[1].toFixed(5)}`
      );
    }
  };

  /* ── Guardian simulation ───────────────────────────── */
  const handleSimulateUnsafe = () => {
    mapRef.current?.animateToRegion(
      {
        latitude:      SIMULATE_COORDS[0],
        longitude:     SIMULATE_COORDS[1],
        latitudeDelta: 0.02,
        longitudeDelta:0.02,
      },
      800
    );
    guardian.startSimulation();
  };

  /* ── SMS Alerts ────────────────────────────────────── */
  useEffect(() => {
    if (guardian.alertSent) {
      const coords: [number, number] | null = location.coords 
        ? [location.coords[0], location.coords[1]] 
        : null;
      sendEmergencySMS(guardians, coords, userName);
    }
  }, [guardian.alertSent, guardians, location.coords]);

  const handleSOSAlert = async () => {
    setSosActive(true);
    const coords: [number, number] | null = location.coords 
      ? [location.coords[0], location.coords[1]] 
      : null;
    await sendEmergencySMS(guardians, coords, userName);
  };

  const handleReportSubmit = async (category: ReportCategory, description: string) => {
    if (!location.coords) {
      Alert.alert('Location Error', 'Cannot report without GPS signal.');
      return;
    }

    const newReport: UserReport = {
      id: Date.now().toString(),
      category,
      description,
      coordinate: location.coords,
      timestamp: Date.now(),
    };

    const updated = [newReport, ...userReports];
    setUserReports(updated);
    try {
      await AsyncStorage.setItem(STORAGE_REPORTS_KEY, JSON.stringify(updated));
      Alert.alert('Success', 'Incident reported. Stay safe!');
    } catch (e) {
      console.error('Failed to save report', e);
    }
  };

  /* ── Polyline helpers ──────────────────────────────── */
  const polylineWidth   = (t: RouteType) => selectedRoute === t ? 6 : 3;
  const polylineOpacity = (t: RouteType) => selectedRoute === t ? 1 : 0.35;

  /* ── Render ────────────────────────────────────────── */
  return (
    <View style={styles.container}>

      {/* MAP */}
      <MapView
        ref={mapRef}
        style={StyleSheet.absoluteFillObject}
        provider={PROVIDER_DEFAULT}
        initialRegion={CHENNAI_REGION}
        mapType="hybrid"
        showsUserLocation
        showsMyLocationButton
      >

        <RiskZoneOverlay zones={RISK_ZONES} />

        {/* USER REPORTS */}
        {userReports.map((report) => (
          <Marker
            key={report.id}
            coordinate={{ latitude: report.coordinate[0], longitude: report.coordinate[1] }}
            pinColor={
              report.category === 'danger' ? Colors.danger :
              report.category === 'harassment' ? '#E91E63' :
              report.category === 'lighting' ? '#FFC107' :
              Colors.primary
            }
          >
            <Ionicons 
              name={
                report.category === 'lighting' ? 'flashlight' :
                report.category === 'harassment' ? 'people' :
                report.category === 'danger' ? 'warning' : 'help-circle'
              } 
              size={20} 
              color="#fff" 
              style={styles.reportMarkerIcon}
            />
          </Marker>
        ))}

        {routes.map((route) => (
          <Polyline
            key={route.type}
            coordinates={route.coordinates.map(([lat, lon]) => ({
              latitude: lat, longitude: lon,
            }))}
            strokeColor={route.color}
            strokeWidth={polylineWidth(route.type)}
            lineDashPattern={route.type === 'fastest' ? [8, 4] : undefined}
            zIndex={selectedRoute === route.type ? 10 : 1}
          />
        ))}

        {markers && (
          <>
            <Marker
              coordinate={{ latitude: markers.start[0], longitude: markers.start[1] }}
              pinColor={Colors.primary}
              title="Start"
            />
            <Marker
              coordinate={{ latitude: markers.end[0], longitude: markers.end[1] }}
              pinColor={Colors.danger}
              title="Destination"
            />
          </>
        )}
      </MapView>

      {/* GUARDIAN BANNER */}
      {guardian.isActive && (
        <GuardianBanner
          countdown={guardian.countdown}
          alertSent={guardian.alertSent}
          onSimulate={handleSimulateUnsafe}
          onDeactivate={guardian.deactivate}
          style={{ top: insets.top }}
        />
      )}

      {/* SOS BUTTON */}
      <SOSButton
        active={sosActive}
        onPress={() => setSosActive((v) => !v)}
        onPressAlert={handleSOSAlert}
        style={{ 
          top: insets.top + (guardian.isActive ? 68 : 20), 
          left: 16 
        }}
      />

      {/* REPORT BUTTON */}
      <TouchableOpacity
        style={[
          styles.reportBtn,
          { top: insets.top + (guardian.isActive ? 68 : 20) + 56, left: 16 }
        ]}
        onPress={() => setReportModalVisible(true)}
      >
        <Ionicons name="megaphone" size={20} color="#fff" />
      </TouchableOpacity>

      <TutorialOverlay 
        visible={tutorialVisible} 
        onClose={handleTutorialClose} 
      />

      <ReportModal
        visible={reportModalVisible}
        onClose={() => setReportModalVisible(false)}
        onSubmit={handleReportSubmit}
      />

      {/* BOTTOM PANEL */}
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={[styles.bottomPanel, { paddingBottom: insets.bottom }]}
      >
        <SearchPanel
          origin={origin}
          destination={destination}
          timeOfDay={timeOfDay}
          loading={loading}
          guardianActive={guardian.isActive}
          onOriginChange={setOrigin}
          onDestinationChange={setDestination}
          onTimeToggle={() =>
            setTimeOfDay(timeOfDay === 'day' ? 'night' : 'day')
          }
          onUseGPS={handleUseGPS}
          onFindRoutes={handleFindRoutes}
          onToggleGuardian={() =>
            guardian.isActive ? guardian.deactivate() : guardian.activate()
          }
        />

        {routes.length > 0 && (
          <RouteCards
            routes={routes}
            selected={selectedRoute}
            onSelect={setSelectedRoute}
          />
        )}
      </KeyboardAvoidingView>

    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  bottomPanel: {
    position:           'absolute',
    bottom: 0, left: 0, right: 0,
    backgroundColor:    Colors.surface,
    borderTopLeftRadius:  20,
    borderTopRightRadius: 20,
    paddingTop: 12,
    shadowColor:        '#000',
    shadowOffset:       { width: 0, height: -4 },
    shadowOpacity:      0.4,
    shadowRadius:       12,
    elevation:          20,
  },
  reportBtn: {
    position: 'absolute',
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
    zIndex: 1000,
  },
  reportMarkerIcon: {
    marginTop: -2, // Fine-tune alignment within pin
  },
});
