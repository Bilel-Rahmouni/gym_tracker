import { StyleSheet, View, ScrollView } from 'react-native';
import React from 'react';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { FontAwesome } from '@expo/vector-icons';

import { ThemedView } from '@/components/ThemedView';
import { Heading, Title, Subtitle, BodyText, Caption, Label, Text } from '@/components/Text';
import { Colors, Theme } from '@/constants/Colors';
import { useAppColorScheme } from '@/hooks/useAppColorScheme';
import { useWorkout } from '@/contexts/WorkoutContext';
import { Card, Badge, Divider } from '@/components/ui';

export default function StatsScreen() {
  const colorScheme = useAppColorScheme();
  const colors = Colors[colorScheme ?? 'light'];
  const insets = useSafeAreaInsets();
  const { workouts, getWorkoutStats } = useWorkout();

  const stats = getWorkoutStats();

  // Calculate exercise frequency
  const exerciseFrequency: { [key: string]: number } = {};
  workouts.forEach(workout => {
    workout.exercises.forEach(exercise => {
      exerciseFrequency[exercise.name] = (exerciseFrequency[exercise.name] || 0) + 1;
    });
  });

  // Get top exercises
  const topExercises = Object.entries(exerciseFrequency)
    .sort(([,a], [,b]) => b - a)
    .slice(0, 5);

  // Calculate monthly progress
  const monthlyData = Array.from({ length: 6 }, (_, i) => {
    const date = new Date();
    date.setMonth(date.getMonth() - i);
    const monthKey = date.toISOString().slice(0, 7);
    const monthWorkouts = workouts.filter(w => w.date.startsWith(monthKey));
    return {
      month: getMonthName(date.getMonth()),
      workouts: monthWorkouts.length,
      duration: monthWorkouts.reduce((sum, w) => sum + w.duration, 0),
    };
  }).reverse();

  // Calculate strength progress (simulated)
  const strengthData = [
    { exercise: 'Bench Press', current: 225, previous: 205, unit: 'lbs' },
    { exercise: 'Squat', current: 315, previous: 285, unit: 'lbs' },
    { exercise: 'Deadlift', current: 405, previous: 365, unit: 'lbs' },
    { exercise: 'Overhead Press', current: 135, previous: 125, unit: 'lbs' },
  ];

  const formatTime = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return hours > 0 ? `${hours}h ${mins}m` : `${mins}m`;
  };

  const calculateProgress = (current: number, previous: number) => {
    if (previous === 0) return 100;
    return Math.round(((current - previous) / previous) * 100);
  };

  const getMonthName = (monthIndex: number) => {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return months[monthIndex];
  };

  return (
    <SafeAreaView style={styles.container} edges={['left', 'right']}>
      <ThemedView style={[styles.content, { paddingTop: insets.top + Theme.spacing.lg }]}>
        <ScrollView showsVerticalScrollIndicator={false}>
          {/* Header */}
          <View style={styles.header}>
            <Heading level={1} style={styles.mainTitle}>
              PERFORMANCE METRICS
            </Heading>
            <BodyText style={styles.headerSubtitle}>
              Track your progress, celebrate your gains
            </BodyText>
          </View>

          {/* Quick Stats Overview */}
          <View style={styles.statsContainer}>
            <Card variant="elevated" size="small" style={styles.statCard}>
                             <FontAwesome name="fire" size={24} color={colors.primary[500]} />
               <Text size="2xl" weight="bold" style={styles.statNumber}>{stats.workoutStreak}</Text>
               <Caption style={styles.statLabel}>Day Streak</Caption>
             </Card>
             
             <Card variant="elevated" size="small" style={styles.statCard}>
               <FontAwesome name="bolt" size={24} color={colors.primary[500]} />
               <Text size="2xl" weight="bold" style={styles.statNumber}>{stats.totalWorkouts}</Text>
               <Caption style={styles.statLabel}>Total Workouts</Caption>
             </Card>
             
             <Card variant="elevated" size="small" style={styles.statCard}>
               <FontAwesome name="clock-o" size={24} color={colors.primary[500]} />
               <Text size="2xl" weight="bold" style={styles.statNumber}>{formatTime(stats.totalDuration)}</Text>
               <Caption style={styles.statLabel}>Total Time</Caption>
             </Card>
          </View>

          {/* Time and Duration Stats */}
          <View style={styles.section}>
            <Title style={styles.sectionTitle}>TIME & DURATION</Title>
            <Card variant="elevated" size="large" style={styles.metricsCard}>
              <View style={styles.metricsRow}>
                <View style={styles.metricItem}>
                  <Text size="lg" weight="bold" style={styles.metricValue}>
                    {formatTime(stats.averageDuration)}
                  </Text>
                  <Caption style={styles.metricLabel}>Average Workout</Caption>
                </View>
                
                <Divider orientation="vertical" size="medium" />
                
                <View style={styles.metricItem}>
                  <Text size="lg" weight="bold" style={styles.metricValue}>
                    {formatTime(stats.totalDuration)}
                  </Text>
                  <Caption style={styles.metricLabel}>Total Time</Caption>
                </View>
                
                <Divider orientation="vertical" size="medium" />
                
                <View style={styles.metricItem}>
                  <Text size="lg" weight="bold" style={styles.metricValue}>
                    {stats.totalWorkouts > 0 ? Math.round(stats.totalDuration / stats.totalWorkouts) : 0}m
                  </Text>
                  <Caption style={styles.metricLabel}>Per Session</Caption>
                </View>
              </View>
            </Card>
          </View>

          {/* Strength Progress */}
          <View style={styles.section}>
            <Title style={styles.sectionTitle}>STRENGTH PROGRESS</Title>
            <Card variant="elevated" size="large" style={styles.strengthCard}>
              {strengthData.map((lift, index) => (
                <View key={lift.exercise}>
                  <View style={styles.liftRow}>
                    <View style={styles.liftInfo}>
                      <Text weight="bold" style={styles.liftName}>{lift.exercise}</Text>
                      <Caption style={styles.liftDetails}>
                        {lift.current} {lift.unit} (was {lift.previous})
                      </Caption>
                    </View>
                    
                    <View style={styles.liftProgress}>
                      <Badge
                        text={`+${calculateProgress(lift.current, lift.previous)}%`}
                        variant="success"
                        size="medium"
                      />
                    </View>
                  </View>
                  
                  {index < strengthData.length - 1 && (
                    <Divider size="thin" spacing="medium" />
                  )}
                </View>
              ))}
            </Card>
          </View>

          {/* Monthly Progress Chart */}
          <View style={styles.section}>
            <Title style={styles.sectionTitle}>MONTHLY PROGRESS</Title>
            <Card variant="elevated" size="large" style={styles.chartCard}>
              <View style={styles.chartContainer}>
                {monthlyData.map((month, index) => (
                  <View key={month.month} style={styles.chartBar}>
                    <View style={styles.barContainer}>
                      <View 
                        style={[
                          styles.bar, 
                          { 
                            height: Math.max(20, (month.workouts / 20) * 100),
                            backgroundColor: month.workouts > 0 ? colors.primary[500] : colors.icon
                          }
                        ]} 
                      />
                    </View>
                    <Caption style={styles.barLabel}>{month.month}</Caption>
                    <Text size="sm" weight="bold" style={styles.barValue}>
                      {month.workouts}
                    </Text>
                  </View>
                ))}
              </View>
            </Card>
          </View>

          {/* Top Exercises */}
          <View style={styles.section}>
            <Title style={styles.sectionTitle}>TOP EXERCISES</Title>
            <Card variant="elevated" size="large" style={styles.exercisesCard}>
              {topExercises.map((exercise, index) => (
                <View key={exercise[0]}>
                  <View style={styles.exerciseRow}>
                    <View style={styles.exerciseRank}>
                      <Badge
                        text={`#${index + 1}`}
                        variant="primary"
                        size="small"
                      />
                    </View>
                    
                    <View style={styles.exerciseInfo}>
                      <Text weight="bold" style={styles.exerciseName}>{exercise[0]}</Text>
                      <Caption style={styles.exerciseCount}>
                        {exercise[1]} workouts
                      </Caption>
                    </View>
                    
                    <View style={styles.exerciseFrequency}>
                      <FontAwesome name="bar-chart" size={16} color={colors.primary[500]} />
                    </View>
                  </View>
                  
                  {index < topExercises.length - 1 && (
                    <Divider size="thin" spacing="medium" />
                  )}
                </View>
              ))}
            </Card>
          </View>

          {/* Performance Summary */}
          <View style={styles.section}>
            <Title style={styles.sectionTitle}>PERFORMANCE SUMMARY</Title>
            <Card variant="elevated" size="large" style={styles.summaryCard}>
              <View style={styles.summaryHeader}>
                <FontAwesome name="trophy" size={24} color={colors.primary[500]} />
                <Title style={styles.summaryTitle}>This Month</Title>
              </View>
              
              <View style={styles.summaryStats}>
                <View style={styles.summaryStat}>
                  <Text size="xl" weight="bold" style={styles.summaryNumber}>
                    {workouts.filter(w => {
                      const workoutDate = new Date(w.date);
                      const now = new Date();
                      return workoutDate.getMonth() === now.getMonth() && 
                             workoutDate.getFullYear() === now.getFullYear();
                    }).length}
                  </Text>
                  <Caption style={styles.summaryLabel}>Workouts</Caption>
                </View>
                
                <View style={styles.summaryStat}>
                  <Text size="xl" weight="bold" style={styles.summaryNumber}>
                    {workouts.filter(w => {
                      const workoutDate = new Date(w.date);
                      const now = new Date();
                      return workoutDate.getMonth() === now.getMonth() && 
                             workoutDate.getFullYear() === now.getFullYear();
                    }).reduce((sum, w) => sum + w.duration, 0)}m
                  </Text>
                  <Caption style={styles.summaryLabel}>Minutes</Caption>
                </View>
                
                <View style={styles.summaryStat}>
                  <Text size="xl" weight="bold" style={styles.summaryNumber}>
                    {workouts.filter(w => {
                      const workoutDate = new Date(w.date);
                      const now = new Date();
                      return workoutDate.getMonth() === now.getMonth() && 
                             workoutDate.getFullYear() === now.getFullYear() &&
                             (w.intensity === 'HIGH' || w.intensity === 'EXTREME');
                    }).length}
                  </Text>
                  <Caption style={styles.summaryLabel}>High Intensity</Caption>
                </View>
              </View>
            </Card>
          </View>
        </ScrollView>
      </ThemedView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: Theme.spacing.lg,
  },
  header: {
    alignItems: 'center',
    marginBottom: Theme.spacing.xl,
  },
  mainTitle: {
    fontSize: Theme.typography.fontSize['3xl'],
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: Theme.spacing.sm,
    letterSpacing: 1,
  },
  headerSubtitle: {
    textAlign: 'center',
    opacity: 0.8,
    fontSize: Theme.typography.fontSize.lg,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Theme.spacing.xl,
  },
  statCard: {
    flex: 1,
    alignItems: 'center',
    marginHorizontal: Theme.spacing.xs,
  },
  statNumber: {
    fontSize: Theme.typography.fontSize['2xl'],
    marginTop: Theme.spacing.sm,
    marginBottom: Theme.spacing.xs,
    color: Theme.colors.primary[500],
  },
  statLabel: {
    textAlign: 'center',
    opacity: 0.7,
  },
  section: {
    marginBottom: Theme.spacing.xl,
  },
  sectionTitle: {
    marginBottom: Theme.spacing.md,
    fontSize: Theme.typography.fontSize.xl,
    letterSpacing: 1,
  },
  metricsCard: {
    alignItems: 'center',
  },
  metricsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    width: '100%',
  },
  metricItem: {
    alignItems: 'center',
    flex: 1,
  },
  metricValue: {
    color: Theme.colors.primary[500],
    marginBottom: Theme.spacing.xs,
  },
  metricLabel: {
    textAlign: 'center',
    opacity: 0.7,
  },
  strengthCard: {
    gap: Theme.spacing.md,
  },
  liftRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  liftInfo: {
    flex: 1,
  },
  liftName: {
    marginBottom: Theme.spacing.xs,
  },
  liftDetails: {
    opacity: 0.7,
  },
  liftProgress: {
    alignItems: 'flex-end',
  },
  chartCard: {
    alignItems: 'center',
  },
  chartContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-around',
    width: '100%',
    height: 120,
    paddingVertical: Theme.spacing.lg,
  },
  chartBar: {
    alignItems: 'center',
    flex: 1,
  },
  barContainer: {
    height: 100,
    justifyContent: 'flex-end',
    marginBottom: Theme.spacing.sm,
  },
  bar: {
    width: 20,
    borderRadius: Theme.borderRadius.sm,
    minHeight: 4,
  },
  barLabel: {
    marginBottom: Theme.spacing.xs,
  },
  barValue: {
    color: Theme.colors.primary[500],
  },
  exercisesCard: {
    gap: Theme.spacing.md,
  },
  exerciseRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  exerciseRank: {
    marginRight: Theme.spacing.md,
  },
  exerciseInfo: {
    flex: 1,
  },
  exerciseName: {
    marginBottom: Theme.spacing.xs,
  },
  exerciseCount: {
    opacity: 0.7,
  },
  exerciseFrequency: {
    alignItems: 'center',
  },
  summaryCard: {
    alignItems: 'center',
  },
  summaryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Theme.spacing.lg,
  },
  summaryTitle: {
    marginLeft: Theme.spacing.sm,
  },
  summaryStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
  },
  summaryStat: {
    alignItems: 'center',
  },
  summaryNumber: {
    color: Theme.colors.primary[500],
    marginBottom: Theme.spacing.xs,
  },
  summaryLabel: {
    textAlign: 'center',
    opacity: 0.7,
  },
}); 