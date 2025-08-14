import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  Modal,
  ScrollView,
  Linking,
  Alert,
} from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import { WebView } from 'react-native-webview';

import { ThemedView } from '@/components/ThemedView';
import { Title, BodyText, Caption, Label } from '@/components/Text';
import { Colors, Theme } from '@/constants/Colors';
import { useAppColorScheme } from '@/hooks/useAppColorScheme';
import { Exercise } from '@/contexts/WorkoutContext';

interface ExerciseDetailProps {
  exercise: Exercise;
  visible: boolean;
  onClose: () => void;
}

export default function ExerciseDetail({ exercise, visible, onClose }: ExerciseDetailProps) {
  const colorScheme = useAppColorScheme();
  const colors = Colors[colorScheme ?? 'light'];
  const [showVideo, setShowVideo] = useState(false);

  const handleWatchVideo = () => {
    if (exercise.youtubeUrl) {
      setShowVideo(true);
    } else {
      // Search YouTube for the exercise
      const searchQuery = encodeURIComponent(`${exercise.name} exercise tutorial`);
      const youtubeSearchUrl = `https://www.youtube.com/results?search_query=${searchQuery}`;
      
      Linking.canOpenURL(youtubeSearchUrl).then(supported => {
        if (supported) {
          Linking.openURL(youtubeSearchUrl);
        } else {
          Alert.alert('Error', 'Cannot open YouTube');
        }
      });
    }
  };

  const getEquipmentIcon = (equipment: string) => {
    const iconMap: { [key: string]: string } = {
      barbell: 'bars',
      dumbbell: 'bolt',
      cable: 'link',
      machine: 'cogs',
      bodyweight: 'user',
      kettlebell: 'fire',
      resistance_band: 'expand',
      smith_machine: 'cogs',
      none: 'times',
      jump_rope: 'random',
      medicine_ball: 'circle',
      trx: 'link',
      foam_roller: 'circle',
    };
    return iconMap[equipment] || 'bolt';
  };

  const getDifficultyColor = (difficulty: string) => {
    const colorMap: { [key: string]: string } = {
      beginner: colors.success[500],
      intermediate: colors.warning[500],
      advanced: colors.primary[500],
    };
    return colorMap[difficulty] || colors.text.primary;
  };

  const getMuscleGroupIcon = (muscle: string) => {
    const iconMap: { [key: string]: string } = {
      chest: 'heart',
      back: 'shield',
      shoulders: 'star',
      biceps: 'fist',
      triceps: 'hand-rock-o',
      forearms: 'hand-paper-o',
      quadriceps: 'male',
      hamstrings: 'male',
      glutes: 'circle',
      calves: 'circle',
      core: 'bullseye',
      abs: 'bullseye',
      obliques: 'bullseye',
      lower_back: 'shield',
      upper_back: 'shield',
      lats: 'shield',
      rhomboids: 'shield',
      traps: 'shield',
      rear_deltoids: 'star',
      lateral_deltoids: 'star',
      front_deltoids: 'star',
      full_body: 'users',
      explosive_power: 'bolt',
    };
    return iconMap[muscle] || 'circle';
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
    >
      <ThemedView style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={onClose}>
            <Text style={styles.headerButton}>Close</Text>
          </TouchableOpacity>
          <Title style={styles.headerTitle}>{exercise.name.toUpperCase()}</Title>
          <View style={{ width: 60 }} />
        </View>

                 <ScrollView contentContainerStyle={styles.content}>
          {/* Exercise Info */}
          <View style={styles.infoSection}>
            <View style={styles.infoRow}>
              <View style={styles.infoItem}>
                <FontAwesome 
                  name={getEquipmentIcon(exercise.equipment) as any} 
                  size={20} 
                  color={colors.primary[500]} 
                />
                <Caption style={styles.infoLabel}>Equipment</Caption>
                <Text style={styles.infoValue}>{exercise.equipment}</Text>
              </View>

              <View style={styles.infoItem}>
                <View style={[styles.difficultyBadge, { backgroundColor: getDifficultyColor(exercise.difficulty) }]}>
                  <Text style={styles.difficultyText}>{exercise.difficulty.toUpperCase()}</Text>
                </View>
                <Caption style={styles.infoLabel}>Difficulty</Caption>
              </View>
            </View>
          </View>

          {/* Instructions */}
          <View style={styles.section}>
            <Label>INSTRUCTIONS</Label>
            <View style={styles.instructionsCard}>
              <BodyText style={styles.instructionsText}>{exercise.instructions}</BodyText>
            </View>
          </View>

          {/* Target Muscles */}
          <View style={styles.section}>
            <Label>TARGET MUSCLES</Label>
            <View style={styles.musclesContainer}>
              {exercise.targetMuscles.map((muscle, index) => (
                <View key={index} style={styles.muscleTag}>
                  <FontAwesome 
                    name={getMuscleGroupIcon(muscle) as any} 
                    size={14} 
                    color={colors.primary[500]} 
                  />
                  <Text style={styles.muscleText}>{muscle.replace('_', ' ')}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* Video Section */}
          <View style={styles.section}>
            <Label>DEMONSTRATION</Label>
            <TouchableOpacity style={styles.videoButton} onPress={handleWatchVideo}>
              <FontAwesome name="play-circle" size={24} color={colors.primary[500]} />
              <Text style={styles.videoButtonText}>
                {exercise.youtubeUrl ? 'Watch Tutorial' : 'Search on YouTube'}
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>

        {/* Video Modal */}
        <Modal
          visible={showVideo}
          animationType="slide"
          presentationStyle="fullScreen"
        >
          <View style={styles.videoContainer}>
            <View style={styles.videoHeader}>
              <TouchableOpacity onPress={() => setShowVideo(false)}>
                <Text style={styles.videoCloseButton}>Close</Text>
              </TouchableOpacity>
              <Title style={styles.videoTitle}>{exercise.name}</Title>
              <View style={{ width: 60 }} />
            </View>
            
            {exercise.youtubeUrl ? (
              <WebView
                source={{ uri: exercise.youtubeUrl }}
                style={styles.webview}
                allowsFullscreenVideo={true}
              />
            ) : (
              <View style={styles.noVideoContainer}>
                <FontAwesome name="youtube-play" size={64} color={colors.text.tertiary} />
                <Text style={styles.noVideoText}>No video available</Text>
                <TouchableOpacity 
                  style={styles.searchButton}
                  onPress={handleWatchVideo}
                >
                  <Text style={styles.searchButtonText}>Search YouTube</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
        </Modal>
      </ThemedView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: Theme.spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: Theme.colors.border.light,
  },
  headerTitle: {
    marginBottom: 0,
    textAlign: 'center',
    flex: 1,
  },
  headerButton: {
    fontSize: Theme.typography.fontSize.base,
    fontWeight: Theme.typography.fontWeight.bold,
    color: Theme.colors.primary[500],
  },
  content: {
    flex: 1,
    padding: Theme.spacing.lg,
  },
  infoSection: {
    marginBottom: Theme.spacing.xl,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  infoItem: {
    alignItems: 'center',
    flex: 1,
  },
  infoLabel: {
    marginTop: Theme.spacing.xs,
    marginBottom: Theme.spacing.xs,
  },
  infoValue: {
    fontWeight: Theme.typography.fontWeight.bold,
    textTransform: 'capitalize',
  },
  difficultyBadge: {
    paddingHorizontal: Theme.spacing.sm,
    paddingVertical: Theme.spacing.xs,
    borderRadius: Theme.borderRadius.md,
    marginBottom: Theme.spacing.xs,
  },
  difficultyText: {
    color: Theme.colors.text.inverse,
    fontSize: Theme.typography.fontSize.sm,
    fontWeight: Theme.typography.fontWeight.bold,
  },
  section: {
    marginBottom: Theme.spacing.xl,
  },
  instructionsCard: {
    backgroundColor: Theme.colors.background.secondary,
    padding: Theme.spacing.lg,
    borderRadius: Theme.borderRadius.lg,
    marginTop: Theme.spacing.sm,
    ...Theme.shadows.sm,
  },
  instructionsText: {
    lineHeight: 24,
    fontSize: Theme.typography.fontSize.lg,
  },
  musclesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Theme.spacing.sm,
    marginTop: Theme.spacing.sm,
  },
  muscleTag: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Theme.colors.background.secondary,
    paddingHorizontal: Theme.spacing.md,
    paddingVertical: Theme.spacing.sm,
    borderRadius: Theme.borderRadius.md,
    gap: Theme.spacing.xs,
  },
  muscleText: {
    fontWeight: Theme.typography.fontWeight.bold,
    textTransform: 'capitalize',
  },
  videoButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Theme.colors.background.secondary,
    padding: Theme.spacing.lg,
    borderRadius: Theme.borderRadius.lg,
    marginTop: Theme.spacing.sm,
    justifyContent: 'center',
    gap: Theme.spacing.sm,
    ...Theme.shadows.sm,
  },
  videoButtonText: {
    fontSize: Theme.typography.fontSize.lg,
    fontWeight: Theme.typography.fontWeight.bold,
  },
  videoContainer: {
    flex: 1,
    backgroundColor: Theme.colors.background.primary,
  },
  videoHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: Theme.spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: Theme.colors.border.light,
  },
  videoTitle: {
    marginBottom: 0,
    flex: 1,
    textAlign: 'center',
  },
  videoCloseButton: {
    fontSize: Theme.typography.fontSize.base,
    fontWeight: Theme.typography.fontWeight.bold,
    color: Theme.colors.primary[500],
  },
  webview: {
    flex: 1,
  },
  noVideoContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: Theme.spacing.xl,
  },
  noVideoText: {
    fontSize: Theme.typography.fontSize.lg,
    marginTop: Theme.spacing.lg,
    marginBottom: Theme.spacing.xl,
    opacity: 0.7,
  },
  searchButton: {
    backgroundColor: Theme.colors.primary[500],
    paddingHorizontal: Theme.spacing.lg,
    paddingVertical: Theme.spacing.md,
    borderRadius: Theme.borderRadius.md,
  },
  searchButtonText: {
    color: Theme.colors.text.inverse,
    fontWeight: Theme.typography.fontWeight.bold,
  },
});
