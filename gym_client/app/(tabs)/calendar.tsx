import { StyleSheet, View, ScrollView, TouchableOpacity } from 'react-native';
import React, { useState } from 'react';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Calendar, DateData } from 'react-native-calendars';
import { SegmentedButtons } from 'react-native-paper';
import { FontAwesome } from '@expo/vector-icons';

import { ThemedView } from '@/components/ThemedView';
import { Title, BodyText, Caption, Text } from '@/components/Text';
import { Colors, Theme } from '@/constants/Colors';
import { useAppColorScheme } from '@/hooks/useAppColorScheme';
import { useWorkout, Workout } from '@/contexts/WorkoutContext';
import ExerciseDetail from '@/components/ExerciseDetail';
import { Card, Badge } from '@/components/ui';

export default function CalendarScreen() {
  const colorScheme = useAppColorScheme();
  const colors = Colors[colorScheme ?? 'light'];
  const insets = useSafeAreaInsets();
  const { workouts, getWorkoutsByDate } = useWorkout();

  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [calendarView, setCalendarView] = useState('week');
  const [selectedExercise, setSelectedExercise] = useState<any>(null);
  const [showExerciseDetail, setShowExerciseDetail] = useState(false);

  // Get workouts for selected date
  const selectedDateWorkouts = getWorkoutsByDate(selectedDate);

  // Create marked dates for calendar
  const markedDates: any = {};
  workouts.forEach(workout => {
    const date = workout.date;
    if (!markedDates[date]) {
      markedDates[date] = {
        marked: true,
        dots: []
      };
    }
    markedDates[date].dots.push({
      key: workout.id,
      color: workout.color,
      selectedDotColor: workout.color
    });
  });

  // Calendar theme
  const calendarTheme = {
    backgroundColor: colors.background,
    calendarBackground: colors.background,
    textSectionTitleColor: colors.text,
    selectedDayBackgroundColor: colors.primary[500],
    selectedDayTextColor: colors.background,
    todayTextColor: colors.primary[500],
    dayTextColor: colors.text,
    textDisabledColor: colors.icon,
    arrowColor: colors.primary[500],
    monthTextColor: colors.text,
    indicatorColor: colors.primary[500],
    textDayFontWeight: 'bold' as const,
    textMonthFontWeight: 'bold' as const,
    textDayHeaderFontWeight: 'bold' as const,
    textDayFontSize: Theme.typography.fontSize.base,
    textMonthFontSize: Theme.typography.fontSize.lg,
    textDayHeaderFontSize: Theme.typography.fontSize.sm,
  };

  const handleDateSelect = (day: DateData) => {
    setSelectedDate(day.dateString);
  };

  const handleExercisePress = (exercise: any) => {
    setSelectedExercise(exercise);
    setShowExerciseDetail(true);
  };

  // Helper functions for different calendar views
  const getWeekDays = () => {
    const startOfWeek = new Date(selectedDate);
    const day = startOfWeek.getDay();
    const diff = startOfWeek.getDate() - day;
    const monday = new Date(startOfWeek.setDate(diff));
    
    return Array.from({ length: 7 }, (_, i) => {
      const date = new Date(monday);
      date.setDate(monday.getDate() + i);
      const dateString = date.toISOString().split('T')[0];
      return {
        name: date.toLocaleDateString('en-US', { weekday: 'short' }),
        date: date.getDate(),
        workouts: getWorkoutsByDate(dateString)
      };
    });
  };



  const getWorkoutsForMonth = (month: number) => {
    return workouts.filter(workout => {
      const workoutDate = new Date(workout.date);
      return workoutDate.getMonth() + 1 === month;
    });
  };

  const renderWorkoutCard = (workout: Workout) => (
    <Card key={workout.id} variant="elevated" size="medium" style={styles.workoutCard}>
      <View style={styles.workoutHeader}>
        <View style={styles.workoutTitleContainer}>
          <FontAwesome name={workout.icon as any} size={20} color={workout.color} />
          <View>
            <Title style={styles.workoutTitle}>{workout.name}</Title>
            <Caption style={styles.workoutSubtitle}>
              {workout.exercises.length} exercises • {workout.duration} min
            </Caption>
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
        {workout.exercises.map((exercise, index) => (
          <TouchableOpacity
            key={index}
            style={styles.exerciseItem}
            onPress={() => handleExercisePress(exercise)}
          >
            <FontAwesome name={exercise.icon as any} size={16} color={exercise.color} />
            <Text style={styles.exerciseName}>{exercise.name}</Text>
            <Text size="sm" style={styles.exerciseDetails}>
              {exercise.sets}×{exercise.reps}
              {exercise.weight && exercise.weight > 0 ? ` • ${exercise.weight}lbs` : ''}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </Card>
  );

  const renderCalendarView = () => {
    switch (calendarView) {
      case 'week':
        return (
          <View style={styles.weekView}>
            <View style={styles.weekHeader}>
              {getWeekDays().map((day, index) => (
                <View key={index} style={styles.weekDay}>
                  <Text style={styles.weekDayName}>{day.name}</Text>
                  <Text style={styles.weekDayDate}>{day.date}</Text>
                  {day.workouts.length > 0 && (
                    <View style={styles.weekDayWorkouts}>
                      {day.workouts.slice(0, 2).map((workout, wIndex) => (
                        <View 
                          key={wIndex} 
                          style={[styles.weekWorkoutDot, { backgroundColor: workout.color }]} 
                        />
                      ))}
                      {day.workouts.length > 2 && (
                        <Text style={styles.weekMoreWorkouts}>+{day.workouts.length - 2}</Text>
                      )}
                    </View>
                  )}
                </View>
              ))}
            </View>
          </View>
        );
      

      case 'year':
        return (
          <View style={styles.yearView}>
            <View style={styles.yearHeader}>
              <Text style={styles.yearTitle}>{new Date().getFullYear()}</Text>
            </View>
            <View style={styles.yearMonths}>
              {Array.from({ length: 12 }, (_, monthIndex) => {
                const month = monthIndex + 1;
                const monthWorkouts = getWorkoutsForMonth(month);
                return (
                  <View key={month} style={styles.yearMonth}>
                    <Text style={styles.yearMonthName}>
                      {new Date(2024, monthIndex, 1).toLocaleDateString('en-US', { month: 'short' })}
                    </Text>
                    <View style={styles.yearMonthWorkouts}>
                      {monthWorkouts.slice(0, 5).map((workout, index) => (
                        <View 
                          key={index} 
                          style={[styles.yearWorkoutDot, { backgroundColor: workout.color }]} 
                        />
                      ))}
                      {monthWorkouts.length > 5 && (
                        <Text style={styles.yearMoreWorkouts}>+{monthWorkouts.length - 5}</Text>
                      )}
                    </View>
                  </View>
                );
              })}
            </View>
          </View>
        );
      
      default:
        return (
          <Calendar
            current={selectedDate}
            onDayPress={handleDateSelect}
            markedDates={markedDates}
            markingType="multi-dot"
            theme={calendarTheme}
            style={styles.calendar}
          />
        );
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['left', 'right']}>
      <ThemedView style={[styles.content, { paddingTop: insets.top + Theme.spacing.lg }]}>
        <ScrollView showsVerticalScrollIndicator={false}>
          {/* Calendar View Selector */}
          <View style={styles.viewSelector}>
            <SegmentedButtons
              value={calendarView}
              onValueChange={setCalendarView}
              buttons={[
                { value: 'week', label: 'WEEK' },
                { value: 'month', label: 'MONTH' },
                { value: 'year', label: 'YEAR' },
              ]}
              style={styles.segmentedButtons}
            />
          </View>

          {/* Calendar */}
          <View style={styles.calendarContainer}>
            {renderCalendarView()}
          </View>

          {/* Selected Date Workout Info */}
          {selectedDateWorkouts.length > 0 && (
            <View style={styles.section}>
              <Title style={styles.sectionTitle}>
                WORKOUTS FOR {new Date(selectedDate).toLocaleDateString('en-US', { 
                  weekday: 'long', 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                }).toUpperCase()}
              </Title>
              {selectedDateWorkouts.map(workout => renderWorkoutCard(workout))}
            </View>
          )}
        </ScrollView>
      </ThemedView>

      {/* Exercise Detail Modal */}
      {selectedExercise && (
        <ExerciseDetail
          exercise={selectedExercise}
          visible={showExerciseDetail}
          onClose={() => setShowExerciseDetail(false)}
        />
      )}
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

  viewSelector: {
    marginBottom: Theme.spacing.lg,
  },
  segmentedButtons: {
    backgroundColor: Theme.colors.background.secondary,
  },
  calendarContainer: {
    marginBottom: Theme.spacing.xl,
  },
  calendar: {
    borderRadius: Theme.borderRadius.lg,
    ...Theme.shadows.md,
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
  exercisesList: {
    gap: Theme.spacing.sm,
  },
  exerciseItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Theme.spacing.sm,
    paddingHorizontal: Theme.spacing.md,
    backgroundColor: Theme.colors.background.primary,
    borderRadius: Theme.borderRadius.md,
  },
  exerciseName: {
    flex: 1,
    marginLeft: Theme.spacing.sm,
    fontWeight: 'bold',
  },
  exerciseDetails: {
    opacity: 0.7,
    marginLeft: Theme.spacing.sm,
  },
  comingSoonCard: {
    alignItems: 'center',
    paddingVertical: Theme.spacing.xl * 2,
  },
  comingSoonContent: {
    alignItems: 'center',
  },
  comingSoonTitle: {
    marginTop: Theme.spacing.lg,
    marginBottom: Theme.spacing.md,
  },
  comingSoonText: {
    textAlign: 'center',
    opacity: 0.7,
  },
  // Week View Styles
  weekView: {
    backgroundColor: Theme.colors.background.secondary,
    borderRadius: Theme.borderRadius.lg,
    padding: Theme.spacing.lg,
  },
  weekHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  weekDay: {
    alignItems: 'center',
    flex: 1,
    paddingVertical: Theme.spacing.sm,
  },
  weekDayName: {
    fontSize: Theme.typography.fontSize.sm,
    fontWeight: 'bold',
    marginBottom: Theme.spacing.xs,
    color: Theme.colors.text.primary,
  },
  weekDayDate: {
    fontSize: Theme.typography.fontSize.lg,
    fontWeight: 'bold',
    marginBottom: Theme.spacing.sm,
    color: Theme.colors.text.primary,
  },
  weekDayWorkouts: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Theme.spacing.xs,
  },
  weekWorkoutDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  weekMoreWorkouts: {
    fontSize: Theme.typography.fontSize.xs,
    color: Theme.colors.text.secondary,
  },

  // Year View Styles
  yearView: {
    backgroundColor: Theme.colors.background.secondary,
    borderRadius: Theme.borderRadius.lg,
    padding: Theme.spacing.lg,
  },
  yearHeader: {
    alignItems: 'center',
    marginBottom: Theme.spacing.lg,
  },
  yearTitle: {
    fontSize: Theme.typography.fontSize['2xl'],
    fontWeight: 'bold',
    color: Theme.colors.text.primary,
  },
  yearMonths: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  yearMonth: {
    width: '30%',
    alignItems: 'center',
    marginBottom: Theme.spacing.lg,
  },
  yearMonthName: {
    fontSize: Theme.typography.fontSize.sm,
    fontWeight: 'bold',
    marginBottom: Theme.spacing.sm,
    color: Theme.colors.text.primary,
  },
  yearMonthWorkouts: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Theme.spacing.xs,
  },
  yearWorkoutDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  yearMoreWorkouts: {
    fontSize: Theme.typography.fontSize.sm,
    color: Theme.colors.text.secondary,
  },
}); 