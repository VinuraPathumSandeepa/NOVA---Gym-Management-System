import React, { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, RefreshControl, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { router } from 'expo-router';
import { PageHeader, SectionHeader, StatCard, SurfaceCard } from '@/components/ui/trainer-dashboard';
import { AppColors } from '@/constants/theme';
import { useAppearance } from '@/hooks/use-appearance';
import { useThemedStyles } from '@/hooks/use-themed-styles';
import { clearAuthState, getAuthState } from '@/lib/auth-state';
import { getMembers, getTrainerAnalytics, type MemberSummary, type TrainerAnalytics } from '@/lib/member-plans-api';

export default function TrainerDashboard() {
  const styles = useThemedStyles(baseStyles);
  const { palette } = useAppearance();
  const [analytics, setAnalytics] = useState<TrainerAnalytics | null>(null);
  const [members, setMembers] = useState<MemberSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState('');
  const user = getAuthState().user;

  const load = useCallback(async () => {
    const token = getAuthState().token;
    if (!token || getAuthState().user?.role !== 'trainer') {
      router.replace('/(auth)/login');
      return;
    }
    try {
      setError('');
      const [analyticsResult, membersResult] = await Promise.all([
        getTrainerAnalytics(token),
        getMembers(token),
      ]);
      setAnalytics(analyticsResult);
      setMembers(membersResult.data || []);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Could not load trainer dashboard.');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  const logout = () => {
    clearAuthState();
    router.replace('/(auth)/login');
  };

  return (
    <ScrollView
      style={styles.page}
      contentContainerStyle={styles.content}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => { setRefreshing(true); load(); }} tintColor={palette.accent} colors={[palette.accent]} />}
    >
      <PageHeader title="Trainer Dashboard" subtitle={user?.name || user?.email || 'Trainer'} onBack={logout}
        rightAction={<View style={{ flexDirection: 'row', alignItems: 'center', gap: 16 }}>
          <TouchableOpacity onPress={() => router.push('/(roles)/settings')} accessibilityLabel="Settings"><Text style={styles.logout}>Settings</Text></TouchableOpacity>
          <TouchableOpacity onPress={logout}><Text style={styles.logout}>Logout</Text></TouchableOpacity>
        </View>} />
      {loading ? <ActivityIndicator color={AppColors.primary} style={styles.loading} /> : null}
      {error ? <SurfaceCard><Text style={styles.error}>{error}</Text><TouchableOpacity onPress={load}><Text style={styles.retry}>Retry</Text></TouchableOpacity></SurfaceCard> : null}
      {analytics ? (
        <>
          <SectionHeader title="Overview" />
          <View style={styles.stats}>
            <StatCard value={analytics.overview.totalMembers} label="Assigned members" bg={AppColors.primaryDark} icon="👥" />
            <StatCard value={analytics.overview.totalPlans} label="Active plans" bg="#167a7a" icon="💪" />
          </View>
          <View style={styles.stats}>
            <StatCard value={analytics.workoutPerformance.totalCompletedWorkouts} label="Workouts" bg="#5168a8" icon="✓" />
            <StatCard value={analytics.reviewAnalytics.averageRating.toFixed(1)} label="Gym rating" bg="#996326" icon="★" />
          </View>
          <SectionHeader title="Activity" />
          <SurfaceCard>
            <Text style={styles.line}>Workout completion: {analytics.workoutPerformance.avgCompletionRate}%</Text>
            <Text style={styles.line}>Meal adherence: {analytics.mealPerformance.avgAdherence}%</Text>
            <Text style={styles.line}>Visible reviews: {analytics.reviewAnalytics.totalVisible}</Text>
            <Text style={styles.line}>Top review category: {analytics.reviewAnalytics.topCategory}</Text>
          </SurfaceCard>
          <SectionHeader title="Alerts" />
          <SurfaceCard>
            {analytics.trainerAlerts.length ? analytics.trainerAlerts.map((alert, index) => (
              <Text key={`${alert.memberId}-${index}`} style={styles.line}>{alert.memberName}: {alert.message}</Text>
            )) : <Text style={styles.muted}>No urgent member alerts.</Text>}
          </SurfaceCard>
        </>
      ) : null}
      <SectionHeader title={`Member directory (${members.length})`} />
      <SurfaceCard>
        {members.length ? members.map((member) => (
          <View key={member._id} style={styles.member}>
            <Text style={styles.memberName}>{member.fullName || member.email}</Text>
            <Text style={styles.muted}>{member.goal} · {member.membershipStatus}</Text>
          </View>
        )) : <Text style={styles.muted}>No members yet.</Text>}
      </SurfaceCard>
    </ScrollView>
  );
}

const baseStyles = StyleSheet.create({
  page: { flex: 1, backgroundColor: AppColors.background },
  content: { paddingBottom: 32 },
  loading: { margin: 24 },
  stats: { flexDirection: 'row', gap: 12, paddingHorizontal: 16, marginBottom: 12 },
  line: { color: AppColors.text, fontSize: 14, marginBottom: 10 },
  muted: { color: AppColors.textSecondary, fontSize: 13 },
  member: { paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: AppColors.neutralMedium },
  memberName: { color: AppColors.text, fontSize: 15, fontWeight: '600' },
  error: { color: AppColors.error, marginBottom: 8 },
  retry: { color: AppColors.primaryDark, fontWeight: '700' },
  logout: { color: AppColors.primaryDark, fontWeight: '700' },
});
