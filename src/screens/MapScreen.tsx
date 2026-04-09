import React, { useState, useEffect } from 'react';
import {
  View, Text, StyleSheet, Pressable, Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../theme/colors';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/AppNavigator';

const { height } = Dimensions.get('window');

export default function MapScreen() {
  const nav = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [walkCount, setWalkCount] = useState(12);
  const [stopCount, setStopCount] = useState(24);

  useEffect(() => {
    const t = setInterval(() => {
      setWalkCount(c => (c <= 0 ? 15 : c - 1));
      setStopCount(c => (c <= 0 ? 30 : c - 1));
    }, 1000);
    return () => clearInterval(t);
  }, []);

  return (
    <View style={styles.container}>

      {/* ── 지도 배경 (추후 실제 지도 연결 예정) ── */}
      <View style={styles.mapBg}>
        {/* Grid placeholder */}
        {[0.25, 0.5, 0.75].map(r => (
          <View key={`h${r}`} style={[styles.road, { top: `${r * 100}%`, left: '5%', width: '90%', height: 3 }]} />
        ))}
        {[0.2, 0.45, 0.7, 0.9].map(r => (
          <View key={`v${r}`} style={[styles.road, { left: `${r * 100}%`, top: '5%', height: '90%', width: 3 }]} />
        ))}

        {/* 준비 중 배너 */}
        <View style={styles.comingSoonBanner}>
          <View style={styles.comingSoonIcon}>
            <Ionicons name="map" size={28} color={Colors.primary} />
          </View>
          <Text style={styles.comingSoonTitle}>지도 준비 중</Text>
          <Text style={styles.comingSoonDesc}>실제 지도는 추후 업데이트 예정입니다</Text>
        </View>

        {/* 신호 마커 */}
        <View style={[styles.signalMarker, { top: 180, right: 60 }]}>
          <View style={[styles.signalCircle, { backgroundColor: Colors.signalGreen }]}>
            <Text style={styles.signalNum}>{walkCount}</Text>
          </View>
          <Text style={[styles.signalLabel, { color: Colors.signalGreen }]}>WALK</Text>
        </View>
        <View style={[styles.signalMarker, { top: 340, left: 50 }]}>
          <View style={[styles.signalCircle, { backgroundColor: Colors.signalRed }]}>
            <Text style={styles.signalNum}>{stopCount}</Text>
          </View>
          <Text style={styles.signalLabel}>STOP</Text>
        </View>

        {/* 현재 위치 */}
        <View style={[styles.currentLoc, { top: height * 0.42, left: 90 }]}>
          <View style={styles.locOuter} />
          <View style={styles.locInner} />
        </View>

        {/* 우측 FAB (위치·레이어) */}
        <View style={styles.rightFabs}>
          <Pressable style={styles.fab}>
            <Ionicons name="locate" size={20} color={Colors.textSecondary} />
          </Pressable>
          <Pressable style={styles.fab}>
            <Ionicons name="layers-outline" size={20} color={Colors.textSecondary} />
          </Pressable>
        </View>

        {/* ── 우하단 Safety FAB (동그라미) ── */}
        <Pressable
          style={styles.safetyFab}
          onPress={() => nav.navigate('Safety')}
        >
          <Ionicons name="shield-checkmark" size={26} color="#fff" />
        </Pressable>
      </View>

      {/* 상단 헤더 */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Ionicons name="map" size={18} color={Colors.primary} />
          <Text style={styles.headerTitle}>Explore Paths</Text>
        </View>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#e8e6df' },

  mapBg: { flex: 1 },
  road: { position: 'absolute', backgroundColor: 'rgba(255,255,255,0.45)', borderRadius: 2 },

  comingSoonBanner: {
    position: 'absolute',
    top: '35%', left: 0, right: 0,
    alignItems: 'center', gap: 10,
  },
  comingSoonIcon: {
    width: 64, height: 64, borderRadius: 32,
    backgroundColor: 'rgba(250,249,246,0.9)',
    alignItems: 'center', justifyContent: 'center',
    shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.08, shadowRadius: 12, elevation: 4,
  },
  comingSoonTitle: {
    fontSize: 18, fontWeight: '600', color: Colors.textPrimary,
  },
  comingSoonDesc: {
    fontSize: 14, color: Colors.textSecondary,
  },

  signalMarker: {
    position: 'absolute',
    backgroundColor: 'rgba(255,255,255,0.92)',
    borderRadius: 16, padding: 8,
    alignItems: 'center', gap: 4,
    shadowColor: '#000', shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.1, shadowRadius: 16, elevation: 6,
  },
  signalCircle: {
    width: 28, height: 28, borderRadius: 14,
    alignItems: 'center', justifyContent: 'center',
  },
  signalNum: { fontSize: 11, fontWeight: '700', color: '#fff' },
  signalLabel: { fontSize: 10, fontWeight: '800', color: Colors.textPrimary },

  currentLoc: { position: 'absolute', width: 24, height: 24 },
  locOuter: {
    position: 'absolute', width: 48, height: 48,
    backgroundColor: 'rgba(81,100,82,0.2)', borderRadius: 24, top: -12, left: -12,
  },
  locInner: {
    width: 24, height: 24,
    backgroundColor: Colors.primary,
    borderWidth: 4, borderColor: Colors.bg,
    borderRadius: 12,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.12, shadowRadius: 4, elevation: 4,
  },

  rightFabs: {
    position: 'absolute', right: 20, bottom: 180, gap: 12,
  },
  fab: {
    width: 48, height: 48, backgroundColor: '#fff', borderRadius: 16,
    alignItems: 'center', justifyContent: 'center',
    shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.1, shadowRadius: 12, elevation: 6,
  },

  // 우하단 Safety 진입 FAB (동그라미)
  safetyFab: {
    position: 'absolute', right: 20, bottom: 100,
    width: 60, height: 60, borderRadius: 30,
    backgroundColor: Colors.primary,
    alignItems: 'center', justifyContent: 'center',
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4, shadowRadius: 16, elevation: 10,
  },

  header: {
    position: 'absolute', top: 0, left: 0, right: 0, zIndex: 10,
    backgroundColor: Colors.overlay,
    paddingTop: 56, paddingBottom: 16, paddingHorizontal: 24,
    flexDirection: 'row', alignItems: 'center',
  },
  headerLeft: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  headerTitle: { fontWeight: '700', fontSize: 18, color: Colors.primary, letterSpacing: -0.45 },
});
