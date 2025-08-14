import { StyleSheet, View, ScrollView, TouchableOpacity, Alert, Linking } from 'react-native';
import React, { useState } from 'react';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { FontAwesome } from '@expo/vector-icons';
import { FAB } from 'react-native-paper';

import { ThemedView } from '@/components/ThemedView';
import { 
  Heading, 
  Title, 
  Subtitle, 
  BodyText, 
  Caption, 
  Label, 
  ButtonText,
  Text 
} from '@/components/Text';
import { Colors, Theme } from '@/constants/Colors';
import { useAppColorScheme } from '@/hooks/useAppColorScheme';
import { useWorkout, Workout } from '@/contexts/WorkoutContext';
import WorkoutBuilder from '@/components/WorkoutBuilder';
import ExerciseDetail from '@/components/ExerciseDetail';
import { EXERCISES, EXERCISE_CATEGORIES } from '@/data/exercises';
import { Button, Card, Badge, TextInput } from '@/components/ui';

export default function HomeScreen() {
  const colorScheme = useAppColorScheme();
  const colors = Colors[colorScheme ?? 'light'];
  const insets = useSafeAreaInsets();
  const { workouts, getWorkoutStats, addWorkout } = useWorkout();

  const [showWorkoutBuilder, setShowWorkoutBuilder] = useState(false);
  const [selectedExercise, setSelectedExercise] = useState<any>(null);
  const [showExerciseDetail, setShowExerciseDetail] = useState(false);
  const [editingExercise, setEditingExercise] = useState<any>(null);
  const [showLogModal, setShowLogModal] = useState(false);

  const stats = getWorkoutStats();

  // Get recent workouts
  const recentWorkouts = workouts
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 3);

  // Get dates for today, yesterday, and tomorrow
  const today = new Date().toISOString().split('T')[0];
  const yesterday = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString().split('T')[0];
  const tomorrow = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().split('T')[0];
  
  const todaysWorkouts = workouts.filter(w => w.date === today);
  const yesterdaysWorkouts = workouts.filter(w => w.date === yesterday);
  const tomorrowsWorkouts = workouts.filter(w => w.date === tomorrow);

  const handleSaveWorkout = (workoutData: any) => {
    const newWorkout: Omit<Workout, 'id'> = {
      name: workoutData.name,
      date: today,
      exercises: workoutData.exercises,
      duration: workoutData.exercises.reduce((sum: number, ex: any) => sum + (ex.restTime * ex.sets), 0) / 60, // Rough estimate
      intensity: workoutData.intensity,
      notes: '',
      completed: false,
      color: workoutData.color,
      icon: workoutData.icon,
    };
    
    addWorkout(newWorkout);
  };

  const handleExercisePress = (exercise: any) => {
    setSelectedExercise(exercise);
    setShowExerciseDetail(true);
  };

  const handleLogWorkout = (exercise: any) => {
    setEditingExercise(exercise);
    setShowLogModal(true);
  };

  const handleSaveLog = (exerciseId: string, sets: number, reps: number, weight: number, notes: string) => {
    // Here you would typically save the workout log to your database
    // For now, we'll just show a success message
    Alert.alert('Success', 'Workout logged successfully!');
    setShowLogModal(false);
    setEditingExercise(null);
  };

  const handleYouTubeSearch = (exerciseName: string) => {
    const searchQuery = encodeURIComponent(`${exerciseName} exercise tutorial`);
    const youtubeUrl = `https://www.youtube.com/results?search_query=${searchQuery}`;
    
    Linking.canOpenURL(youtubeUrl).then(supported => {
      if (supported) {
        Linking.openURL(youtubeUrl);
      } else {
        Alert.alert('Error', 'Cannot open YouTube. Please check if YouTube app is installed.');
      }
    });
  };

  const renderExerciseCard = (exercise: any, index: number, showLogButton = false) => (
    <Card
      key={index}
      variant="default"
      size="small"
      style={styles.exerciseCard}
    >
      <View style={styles.exerciseHeader}>
        <FontAwesome name={exercise.icon as any} size={20} color={exercise.color} />
        <BodyText style={styles.exerciseName}>{exercise.name}</BodyText>
        <View style={styles.exerciseActions}>
          {showLogButton && (
            <TouchableOpacity
              style={styles.logButton}
              onPress={() => handleLogWorkout(exercise)}
            >
              <FontAwesome name="plus" size={14} color={Theme.colors.primary[500]} />
              <Text size="xs" style={styles.logButtonText}>LOG</Text>
            </TouchableOpacity>
          )}
          <TouchableOpacity onPress={() => handleExercisePress(exercise)}>
            <FontAwesome name="chevron-right" size={16} color={Theme.colors.text.secondary} />
          </TouchableOpacity>
        </View>
      </View>
      <View style={styles.exerciseDetails}>
        <Text size="sm" style={styles.exerciseDetail}>
          {exercise.sets} sets × {exercise.reps} reps
        </Text>
        {exercise.weight && exercise.weight > 0 && (
          <Text size="sm" style={styles.exerciseDetail}>
            {exercise.weight} lbs
          </Text>
        )}
        <Text size="sm" style={styles.exerciseDetail}>
          {exercise.restTime}s rest
        </Text>
      </View>
    </Card>
  );

  return (
    <SafeAreaView style={styles.container} edges={['left', 'right']}>
      <ThemedView style={[styles.content, { paddingTop: insets.top + Theme.spacing.lg }]}>
        <ScrollView showsVerticalScrollIndicator={false}>
          {/* Header Section */}
          <View style={styles.header}>
            <Heading level={1} style={styles.mainTitle}>
              LIFT HEAVY
            </Heading>
            <BodyText style={styles.headerSubtitle}>
              Transform your body, dominate your goals
            </BodyText>
          </View>

          {/* Quick Stats */}
          <View style={styles.statsContainer}>
            <Card variant="elevated" size="small" style={styles.statCard}>
              <Text size="2xl" weight="bold" style={styles.statNumber}>{stats.workoutStreak}</Text>
              <Caption style={styles.statLabel}>Days Streak</Caption>
            </Card>
            <Card variant="elevated" size="small" style={styles.statCard}>
              <Text size="2xl" weight="bold" style={styles.statNumber}>{stats.totalWorkouts}</Text>
              <Caption style={styles.statLabel}>Workouts</Caption>
            </Card>
            <Card variant="elevated" size="small" style={styles.statCard}>
              <Text size="2xl" weight="bold" style={styles.statNumber}>{stats.averageDuration}</Text>
              <Caption style={styles.statLabel}>Avg Min</Caption>
            </Card>
          </View>

          {/* Today's Workouts */}
          <View style={styles.section}>
            <Title style={styles.sectionTitle}>TODAY'S WORKOUTS</Title>
            {todaysWorkouts.length > 0 ? (
              todaysWorkouts.map((workout, index) => (
                <Card key={workout.id} variant="elevated" size="large" style={styles.workoutCard}>
                  <View style={styles.workoutHeader}>
                    <View style={styles.workoutTitleContainer}>
                      <FontAwesome name={workout.icon as any} size={24} color={workout.color} />
                      <View>
                        <Heading level={3} style={styles.workoutTitle}>{workout.name}</Heading>
                        <BodyText style={styles.workoutSubtitle}>
                          {workout.exercises.length} exercises • {workout.duration} min
                        </BodyText>
                      </View>
                    </View>
                    <Badge
                      text={workout.intensity}
                      variant="primary"
                      size="medium"
                      style={{ backgroundColor: workout.color }}
                    />
                  </View>
                  
                  <View style={styles.exercisesList}>
                    {workout.exercises.map((exercise, exIndex) => 
                      renderExerciseCard(exercise, exIndex, true)
                    )}
                  </View>
                </Card>
              ))
            ) : (
              <Card variant="default" size="medium" style={styles.emptyWorkoutCard}>
                <Text style={styles.emptyWorkoutText}>No workouts scheduled for today</Text>
                <Text size="sm" style={styles.emptyWorkoutSubtext}>Create a workout to get started</Text>
              </Card>
            )}
          </View>

          {/* Yesterday's Workouts */}
          <View style={styles.section}>
            <Title style={styles.sectionTitle}>YESTERDAY'S WORKOUTS</Title>
            {yesterdaysWorkouts.length > 0 ? (
              yesterdaysWorkouts.map((workout, index) => (
                <Card key={workout.id} variant="elevated" size="medium" style={styles.workoutCard}>
                  <View style={styles.workoutHeader}>
                    <View style={styles.workoutTitleContainer}>
                      <FontAwesome name={workout.icon as any} size={20} color={workout.color} />
                      <View>
                        <Text weight="bold" style={styles.workoutTitle}>{workout.name}</Text>
                        <Caption style={styles.workoutSubtitle}>
                          {workout.exercises.length} exercises • {workout.duration} min
                        </Caption>
                      </View>
                    </View>
                    <Badge
                      text={workout.intensity}
                      variant="primary"
                      size="small"
                      style={{ backgroundColor: workout.color }}
                    />
                  </View>
                  
                  <View style={styles.exercisesList}>
                    {workout.exercises.map((exercise, exIndex) => 
                      renderExerciseCard(exercise, exIndex, false)
                    )}
                  </View>
                </Card>
              ))
            ) : (
              <Card variant="default" size="small" style={styles.emptyWorkoutCard}>
                <Text size="sm" style={styles.emptyWorkoutText}>No workouts completed yesterday</Text>
              </Card>
            )}
          </View>

          {/* Tomorrow's Workouts */}
          <View style={styles.section}>
            <Title style={styles.sectionTitle}>TOMORROW'S WORKOUTS</Title>
            {tomorrowsWorkouts.length > 0 ? (
              tomorrowsWorkouts.map((workout, index) => (
                <Card key={workout.id} variant="elevated" size="medium" style={styles.workoutCard}>
                  <View style={styles.workoutHeader}>
                    <View style={styles.workoutTitleContainer}>
                      <FontAwesome name={workout.icon as any} size={20} color={workout.color} />
                      <View>
                        <Text weight="bold" style={styles.workoutTitle}>{workout.name}</Text>
                        <Caption style={styles.workoutSubtitle}>
                          {workout.exercises.length} exercises • {workout.duration} min
                        </Caption>
                      </View>
                    </View>
                    <Badge
                      text={workout.intensity}
                      variant="primary"
                      size="small"
                      style={{ backgroundColor: workout.color }}
                    />
                  </View>
                  
                  <View style={styles.exercisesList}>
                    {workout.exercises.map((exercise, exIndex) => 
                      renderExerciseCard(exercise, exIndex, false)
                    )}
                  </View>
                </Card>
              ))
            ) : (
              <Card variant="default" size="small" style={styles.emptyWorkoutCard}>
                <Text size="sm" style={styles.emptyWorkoutText}>No workouts scheduled for tomorrow</Text>
              </Card>
            )}
          </View>

          {/* Recent Workouts */}
          {recentWorkouts.length > 0 && (
            <View style={styles.section}>
              <Title style={styles.sectionTitle}>RECENT WORKOUTS</Title>
              {recentWorkouts.map((workout, index) => (
                <Card key={workout.id} variant="elevated" size="medium" style={styles.recentWorkoutCard}>
                  <View style={styles.recentWorkoutHeader}>
                    <FontAwesome name={workout.icon as any} size={20} color={workout.color} />
                    <View style={styles.recentWorkoutInfo}>
                      <Text weight="bold" style={styles.recentWorkoutName}>{workout.name}</Text>
                      <Caption style={styles.recentWorkoutDate}>
                        {new Date(workout.date).toLocaleDateString()}
                      </Caption>
                    </View>
                    <View style={styles.recentWorkoutStats}>
                      <Text size="sm" weight="bold">{workout.exercises.length}</Text>
                      <Caption size="xs">exercises</Caption>
                    </View>
                  </View>
                </Card>
              ))}
            </View>
          )}

          {/* Quick Exercise Browse */}
          <View style={styles.section}>
            <Title style={styles.sectionTitle}>EXPLORE EXERCISES</Title>
            <View style={styles.exerciseCategories}>
              {EXERCISE_CATEGORIES.slice(0, 6).map((category) => (
                <Card
                  key={category}
                  variant="elevated"
                  size="medium"
                  onPress={() => {
                    // Navigate to exercise category
                    console.log('Navigate to category:', category);
                  }}
                  style={styles.categoryCard}
                >
                  <FontAwesome 
                    name="bolt" 
                    size={24} 
                    color={colors.primary[500]} 
                  />
                  <Text size="sm" weight="bold" style={styles.categoryName}>
                    {category.replace('_', ' ').toUpperCase()}
                  </Text>
                  <Caption style={styles.categoryCount}>
                    {EXERCISES[category as keyof typeof EXERCISES]?.length || 0} exercises
                  </Caption>
                </Card>
              ))}
            </View>
          </View>

          {/* Motivation Quote */}
          <Card variant="elevated" size="large" style={styles.motivationCard}>
            <Text size="lg" weight="bold" style={styles.quoteText}>
              "The only bad workout is the one that didn't happen."
            </Text>
            <Text size="sm" style={styles.quoteAuthor}>- David Goggins</Text>
          </Card>
        </ScrollView>
      </ThemedView>

      {/* Workout Builder Modal */}
      <WorkoutBuilder
        visible={showWorkoutBuilder}
        onClose={() => setShowWorkoutBuilder(false)}
        onSave={handleSaveWorkout}
      />

      {/* Exercise Detail Modal */}
      {selectedExercise && (
        <ExerciseDetail
          exercise={selectedExercise}
          visible={showExerciseDetail}
          onClose={() => setShowExerciseDetail(false)}
        />
      )}

      {/* Workout Log Modal */}
      {editingExercise && (
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Log Workout</Text>
              <TouchableOpacity onPress={() => setShowLogModal(false)}>
                <FontAwesome name="times" size={20} color={Theme.colors.text.secondary} />
              </TouchableOpacity>
            </View>
            <View style={styles.modalBody}>
              <BodyText style={styles.exerciseName}>{editingExercise.name}</BodyText>
              <View style={styles.inputGroup}>
                <Label>Sets</Label>
                <TextInput
                  value="3"
                  onChangeText={() => {}}
                  keyboardType="numeric"
                  size="small"
                />
              </View>
              <View style={styles.inputGroup}>
                <Label>Reps</Label>
                <TextInput
                  value="10"
                  onChangeText={() => {}}
                  keyboardType="numeric"
                  size="small"
                />
              </View>
              <View style={styles.inputGroup}>
                <Label>Weight (lbs)</Label>
                <TextInput
                  value="0"
                  onChangeText={() => {}}
                  keyboardType="numeric"
                  size="small"
                />
              </View>
              <View style={styles.inputGroup}>
                <Label>Notes</Label>
                <TextInput
                  value=""
                  onChangeText={() => {}}
                  placeholder="How did it feel?"
                  size="medium"
                />
              </View>
            </View>
            <View style={styles.modalFooter}>
              <Button
                title="SAVE LOG"
                variant="primary"
                size="medium"
                onPress={() => handleSaveLog(editingExercise.id, 3, 10, 0, '')}
                fullWidth
              />
            </View>
          </View>
        </View>
      )}

      {/* FAB for creating new workout */}
      <FAB
        icon="plus"
        style={[styles.fab, { bottom: insets.bottom + Theme.spacing.lg }]}
        onPress={() => setShowWorkoutBuilder(true)}
        color={colors.background}
      />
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
    fontSize: Theme.typography.fontSize['4xl'],
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: Theme.spacing.sm,
    letterSpacing: 2,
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
    marginBottom: Theme.spacing.xs,
    color: Theme.colors.primary[500],
  },
  statLabel: {
    textAlign: 'center',
    opacity: 0.7,
  },
  createWorkoutButton: {
    marginBottom: Theme.spacing.xl,
  },
  exerciseActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Theme.spacing.sm,
  },
  logButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Theme.spacing.xs,
    paddingHorizontal: Theme.spacing.sm,
    paddingVertical: Theme.spacing.xs,
    backgroundColor: Theme.colors.primary[50],
    borderRadius: Theme.borderRadius.sm,
    borderWidth: 1,
    borderColor: Theme.colors.primary[200],
  },
  logButtonText: {
    color: Theme.colors.primary[500],
    fontWeight: 'bold',
  },
  emptyWorkoutCard: {
    alignItems: 'center',
    paddingVertical: Theme.spacing.lg,
  },
  emptyWorkoutText: {
    textAlign: 'center',
    marginBottom: Theme.spacing.xs,
    color: Theme.colors.text.secondary,
  },
  emptyWorkoutSubtext: {
    textAlign: 'center',
    color: Theme.colors.text.tertiary,
  },
  fab: {
    position: 'absolute',
    right: Theme.spacing.lg,
    backgroundColor: Theme.colors.primary[500],
  },
  modalOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
  },
  modalContent: {
    backgroundColor: Theme.colors.background.primary,
    borderRadius: Theme.borderRadius.lg,
    padding: Theme.spacing.lg,
    width: '90%',
    maxWidth: 400,
    ...Theme.shadows.lg,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Theme.spacing.lg,
  },
  modalTitle: {
    fontSize: Theme.typography.fontSize.xl,
    fontWeight: 'bold',
    color: Theme.colors.text.primary,
  },
  modalBody: {
    marginBottom: Theme.spacing.lg,
  },
  inputGroup: {
    marginBottom: Theme.spacing.md,
  },
  modalFooter: {
    marginTop: Theme.spacing.lg,
  },
  section: {
    marginBottom: Theme.spacing.xl,
  },
  sectionTitle: {
    marginBottom: Theme.spacing.md,
    fontSize: Theme.typography.fontSize.xl,
    letterSpacing: 1,
  },
  workoutCard: {
    marginBottom: Theme.spacing.md,
  },
  workoutHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Theme.spacing.md,
  },
  workoutTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  workoutTitle: {
    marginBottom: Theme.spacing.xs,
    marginLeft: Theme.spacing.sm,
  },
  workoutSubtitle: {
    opacity: 0.8,
    marginLeft: Theme.spacing.sm,
  },
  intensityBadge: {
    borderWidth: 0,
  },
  exercisesList: {
    gap: Theme.spacing.sm,
  },
  exerciseCard: {
    marginBottom: Theme.spacing.sm,
  },
  exerciseHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Theme.spacing.sm,
  },
  exerciseName: {
    flex: 1,
    marginLeft: Theme.spacing.sm,
    fontWeight: 'bold',
    color: Theme.colors.text.primary,
  },
  exerciseDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginLeft: Theme.spacing.xl + Theme.spacing.sm,
  },
  exerciseDetail: {
    opacity: 0.7,
    color: Theme.colors.text.secondary,
  },
  recentWorkoutCard: {
    marginBottom: Theme.spacing.md,
  },
  recentWorkoutHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  recentWorkoutInfo: {
    flex: 1,
    marginLeft: Theme.spacing.md,
  },
  recentWorkoutName: {
    marginBottom: Theme.spacing.xs,
    color: Theme.colors.text.primary,
  },
  recentWorkoutDate: {
    opacity: 0.7,
    color: Theme.colors.text.secondary,
  },
  recentWorkoutStats: {
    alignItems: 'center',
  },
  exerciseCategories: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Theme.spacing.md,
  },
  categoryCard: {
    width: '48%',
    alignItems: 'center',
  },
  categoryName: {
    marginTop: Theme.spacing.sm,
    marginBottom: Theme.spacing.xs,
    textAlign: 'center',
    color: Theme.colors.text.primary,
  },
  categoryCount: {
    opacity: 0.7,
    textAlign: 'center',
    color: Theme.colors.text.secondary,
  },
  motivationCard: {
    alignItems: 'center',
    marginBottom: Theme.spacing.xl,
  },
  quoteText: {
    textAlign: 'center',
    marginBottom: Theme.spacing.md,
    lineHeight: 28,
    color: Theme.colors.text.primary,
  },
  quoteAuthor: {
    opacity: 0.7,
    fontStyle: 'italic',
    color: Theme.colors.text.secondary,
  },
}); 