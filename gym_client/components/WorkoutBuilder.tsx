import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Modal,
  Alert,
  Linking,
} from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import { Picker } from '@react-native-picker/picker';

import { ThemedView } from '@/components/ThemedView';
import { Title, BodyText, Caption, Label } from '@/components/Text';
import { Colors, Theme } from '@/constants/Colors';
import { useAppColorScheme } from '@/hooks/useAppColorScheme';
import { useWorkout, CustomExercise, Exercise } from '@/contexts/WorkoutContext';
import { EXERCISES, EXERCISE_CATEGORIES } from '@/data/exercises';
import { Button, TextInput, Card, Badge, Divider } from '@/components/ui';

interface WorkoutBuilderProps {
  visible: boolean;
  onClose: () => void;
  onSave: (workout: any) => void;
}

const ICON_OPTIONS = [
  'bolt', 'fire', 'star', 'heart', 'trophy', 'medal', 'crown',
  'shield', 'sword', 'fist', 'muscle', 'running', 'bicycle', 'swimming'
];

const COLOR_OPTIONS = [
  '#dc2626', '#ea580c', '#ca8a04', '#16a34a', '#0891b2', '#7c3aed', '#db2777',
  '#1f2937', '#374151', '#6b7280', '#9ca3af', '#d1d5db'
];

const INTENSITY_OPTIONS = ['LOW', 'MEDIUM', 'HIGH', 'EXTREME'];

export default function WorkoutBuilder({ visible, onClose, onSave }: WorkoutBuilderProps) {
  const colorScheme = useAppColorScheme();
  const colors = Colors[colorScheme ?? 'light'];
  const { addCustomExercise } = useWorkout();

  const [workoutName, setWorkoutName] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('chest');
  const [selectedExercises, setSelectedExercises] = useState<CustomExercise[]>([]);
  const [selectedIcon, setSelectedIcon] = useState('bolt');
  const [selectedColor, setSelectedColor] = useState('#dc2626');
  const [selectedIntensity, setSelectedIntensity] = useState('HIGH');
  const [showIconPicker, setShowIconPicker] = useState(false);
  const [showColorPicker, setShowColorPicker] = useState(false);
  const [showExercisePicker, setShowExercisePicker] = useState(false);
  const [showCategoryPicker, setShowCategoryPicker] = useState(false);

  const handleAddExercise = (exercise: Exercise) => {
    const customExercise: Omit<CustomExercise, 'id'> = {
      ...exercise,
      icon: selectedIcon,
      color: selectedColor,
      sets: 3,
      reps: 10,
      weight: 0,
      restTime: 60,
      notes: '',
    };
    
    setSelectedExercises([...selectedExercises, customExercise as CustomExercise]);
    setShowExercisePicker(false);
  };

  const handleRemoveExercise = (index: number) => {
    const newExercises = selectedExercises.filter((_, i) => i !== index);
    setSelectedExercises(newExercises);
  };

  const handleUpdateExercise = (index: number, field: keyof CustomExercise, value: any) => {
    const newExercises = [...selectedExercises];
    newExercises[index] = { ...newExercises[index], [field]: value };
    setSelectedExercises(newExercises);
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

  const handleSaveWorkout = () => {
    if (!workoutName.trim()) {
      Alert.alert('Error', 'Please enter a workout name');
      return;
    }
    if (selectedExercises.length === 0) {
      Alert.alert('Error', 'Please add at least one exercise');
      return;
    }

    const workout = {
      name: workoutName,
      exercises: selectedExercises,
      icon: selectedIcon,
      color: selectedColor,
      intensity: selectedIntensity,
    };

    onSave(workout);
    handleClose();
  };

  const handleClose = () => {
    setWorkoutName('');
    setSelectedExercises([]);
            setSelectedIcon('bolt');
    setSelectedColor('#dc2626');
    setSelectedIntensity('HIGH');
    onClose();
  };

  const getExercisesByCategory = (category: string) => {
    return EXERCISES[category as keyof typeof EXERCISES] || [];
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
          <Button
            title="Cancel"
            variant="ghost"
            size="medium"
            onPress={handleClose}
            textStyle={styles.headerButton}
          />
                     <Title style={styles.headerTitle}>CREATE WORKOUT</Title>
          <Button
            title="Save"
            variant="ghost"
            size="medium"
            onPress={handleSaveWorkout}
            textStyle={styles.headerButton}
          />
        </View>

                 <ScrollView 
                   style={styles.scrollView}
                   contentContainerStyle={styles.content}
                   showsVerticalScrollIndicator={true}
                 >
           {/* Workout Name */}
           <View style={styles.section}>
             <TextInput
               label="WORKOUT NAME"
               value={workoutName}
               onChangeText={setWorkoutName}
               placeholder="Enter workout name..."
               variant="filled"
               size="large"
             />
           </View>

           {/* Icon and Color Selection */}
           <View style={styles.section}>
             <Label>WORKOUT STYLE</Label>
             <View style={styles.styleContainer}>
               <TouchableOpacity
                 style={styles.styleButton}
                 onPress={() => setShowIconPicker(true)}
               >
                 <FontAwesome name={selectedIcon as any} size={24} color={selectedColor} />
                 <Caption style={styles.styleButtonText}>Icon</Caption>
               </TouchableOpacity>

               <TouchableOpacity
                 style={styles.styleButton}
                 onPress={() => setShowColorPicker(true)}
               >
                 <View style={[styles.colorPreview, { backgroundColor: selectedColor }]} />
                 <Caption style={styles.styleButtonText}>Color</Caption>
               </TouchableOpacity>

               <View style={styles.intensityContainer}>
                 <Label>Intensity</Label>
                 <Picker
                   selectedValue={selectedIntensity}
                   onValueChange={setSelectedIntensity}
                   style={styles.picker}
                 >
                   {INTENSITY_OPTIONS.map((intensity) => (
                     <Picker.Item key={intensity} label={intensity} value={intensity} />
                   ))}
                 </Picker>
               </View>
             </View>
           </View>

           {/* Exercise Selection */}
           <View style={styles.section}>
             <View style={styles.sectionHeader}>
               <Label>EXERCISES ({selectedExercises.length})</Label>
               <Button
                 title="Add Exercise"
                 variant="primary"
                 size="medium"
                 icon="plus"
                 onPress={() => setShowExercisePicker(true)}
               />
             </View>

             {selectedExercises.map((exercise, index) => (
               <Card key={index} variant="elevated" size="medium" style={styles.exerciseCard}>
                 <View style={styles.exerciseHeader}>
                   <FontAwesome name={exercise.icon as any} size={20} color={exercise.color} />
                   <BodyText style={styles.exerciseName}>{exercise.name}</BodyText>
                   <Button
                     title=""
                     variant="ghost"
                     size="small"
                     icon="trash"
                     onPress={() => handleRemoveExercise(index)}
                     style={styles.deleteButton}
                   />
                 </View>

                 <View style={styles.exerciseDetails}>
                   <View style={styles.detailRow}>
                     <View style={styles.detailItem}>
                       <Label>Sets</Label>
                                               <TextInput
                          value={exercise.sets.toString()}
                          onChangeText={(value) => handleUpdateExercise(index, 'sets', parseInt(value) || 0)}
                          keyboardType="numeric"
                          variant="filled"
                          size="small"
                          inputStyle={styles.smallInput}
                        />
                     </View>
                     <View style={styles.detailItem}>
                       <Label>Reps</Label>
                       <TextInput
                         value={exercise.reps.toString()}
                         onChangeText={(value) => handleUpdateExercise(index, 'reps', parseInt(value) || 0)}
                         keyboardType="numeric"
                         variant="filled"
                         size="small"
                         inputStyle={styles.smallInput}
                       />
                     </View>
                     <View style={styles.detailItem}>
                       <Label>Weight (lbs)</Label>
                       <TextInput
                         value={exercise.weight?.toString() || '0'}
                         onChangeText={(value) => handleUpdateExercise(index, 'weight', parseInt(value) || 0)}
                         keyboardType="numeric"
                         variant="filled"
                         size="small"
                         inputStyle={styles.smallInput}
                       />
                     </View>
                     <View style={styles.detailItem}>
                       <Label>Rest (sec)</Label>
                       <TextInput
                         value={exercise.restTime.toString()}
                         onChangeText={(value) => handleUpdateExercise(index, 'restTime', parseInt(value) || 0)}
                         keyboardType="numeric"
                         variant="filled"
                         size="small"
                         inputStyle={styles.smallInput}
                       />
                     </View>
                   </View>
                 </View>
               </Card>
             ))}
           </View>
         </ScrollView>

        {/* Icon Picker Modal */}
        <Modal
          visible={showIconPicker}
          animationType="slide"
          transparent={true}
        >
          <View style={styles.modalOverlay}>
            <Card variant="elevated" size="large" style={styles.modalContent}>
              <View style={styles.modalHeader}>
                <Title>Select Icon</Title>
                <Button
                  title=""
                  variant="ghost"
                  size="small"
                  icon="times"
                  onPress={() => setShowIconPicker(false)}
                />
              </View>
                             <ScrollView contentContainerStyle={styles.iconGrid}>
                 {ICON_OPTIONS.map((icon) => (
                   <TouchableOpacity
                     key={icon}
                     style={styles.iconOption}
                     onPress={() => {
                       setSelectedIcon(icon);
                       setShowIconPicker(false);
                     }}
                   >
                     <FontAwesome name={icon as any} size={24} color={selectedColor} />
                   </TouchableOpacity>
                 ))}
               </ScrollView>
            </Card>
          </View>
        </Modal>

        {/* Color Picker Modal */}
        <Modal
          visible={showColorPicker}
          animationType="slide"
          transparent={true}
        >
          <View style={styles.modalOverlay}>
            <Card variant="elevated" size="large" style={styles.modalContent}>
              <View style={styles.modalHeader}>
                <Title>Select Color</Title>
                <Button
                  title=""
                  variant="ghost"
                  size="small"
                  icon="times"
                  onPress={() => setShowColorPicker(false)}
                />
              </View>
              <View style={styles.colorGrid}>
                {COLOR_OPTIONS.map((color) => (
                  <TouchableOpacity
                    key={color}
                    style={[styles.colorOption, { backgroundColor: color }]}
                    onPress={() => {
                      setSelectedColor(color);
                      setShowColorPicker(false);
                    }}
                  />
                ))}
              </View>
            </Card>
          </View>
        </Modal>

        {/* Exercise Picker Modal */}
        <Modal
          visible={showExercisePicker}
          animationType="slide"
          presentationStyle="pageSheet"
        >
          <ThemedView style={styles.container}>
            <View style={styles.header}>
              <Button
                title="Cancel"
                variant="ghost"
                size="medium"
                onPress={() => setShowExercisePicker(false)}
                textStyle={styles.headerButton}
              />
              <Title style={styles.headerTitle}>SELECT EXERCISE</Title>
              <View style={{ width: 60 }} />
            </View>

               <View style={styles.categoryContainer}>
                 <Label style={styles.categoryLabel}>EXERCISE CATEGORY</Label>
                 <TouchableOpacity 
                   style={styles.categoryPicker}
                   onPress={() => setShowCategoryPicker(!showCategoryPicker)}
                 >
                   <Text style={styles.categoryPickerText}>
                     {selectedCategory.replace('_', ' ').toUpperCase()}
                   </Text>
                   <FontAwesome 
                     name={showCategoryPicker ? "chevron-up" : "chevron-down"} 
                     size={16} 
                     color={colors.primary[500]} 
                   />
                 </TouchableOpacity>
                 
                 {showCategoryPicker && (
                   <View style={styles.categoryDropdown}>
                     <Text style={styles.categoryDropdownHeader}>
                       {EXERCISE_CATEGORIES.length} Categories Available
                     </Text>
                     <ScrollView 
                       style={styles.categoryDropdownScroll}
                       showsVerticalScrollIndicator={true}
                       nestedScrollEnabled={true}
                     >
                       {EXERCISE_CATEGORIES.map((category) => (
                         <TouchableOpacity
                           key={category}
                           style={styles.categoryDropdownOption}
                           onPress={() => {
                             setSelectedCategory(category);
                             setShowCategoryPicker(false);
                           }}
                         >
                           <Text style={styles.categoryDropdownOptionText}>
                             {category.replace('_', ' ').toUpperCase()}
                           </Text>
                         </TouchableOpacity>
                       ))}
                     </ScrollView>
                   </View>
                 )}
               </View>

               <Label style={styles.exerciseListLabel}>
                 {getExercisesByCategory(selectedCategory).length} EXERCISES AVAILABLE
               </Label>

               <ScrollView 
                 style={styles.exercisePickerScrollView}
                 contentContainerStyle={styles.exercisePickerContent}
                 showsVerticalScrollIndicator={true}
                 nestedScrollEnabled={true}
               >
                 <View style={styles.exerciseList}>
                   {getExercisesByCategory(selectedCategory).map((exercise, index) => (
                     <TouchableOpacity
                       key={index}
                       style={styles.exerciseOption}
                       onPress={() => handleAddExercise(exercise)}
                       activeOpacity={0.7}
                     >
                                            <View style={styles.exerciseOptionContent}>
                       <Text style={[styles.exerciseOptionName, { color: colorScheme === 'dark' ? '#FFFFFF' : '#000000' }]}>{exercise.name}</Text>
                       <Text style={[styles.exerciseOptionEquipment, { color: colorScheme === 'dark' ? '#CCCCCC' : '#666666' }]}>
                         {exercise.equipment} • {exercise.difficulty}
                       </Text>
                     </View>
                     <View style={styles.exerciseOptionActions}>
                       <TouchableOpacity
                         style={styles.youtubeButton}
                         onPress={() => handleYouTubeSearch(exercise.name)}
                       >
                         <FontAwesome name="play" size={14} color="#FFFFFF" />
                      </TouchableOpacity>
                       <View style={styles.addButton}>
                         <FontAwesome name="plus" size={16} color={colors.primary[500]} />
                       </View>
                     </View>
                     </TouchableOpacity>
                   ))}
                 </View>
               </ScrollView>
          </ThemedView>
        </Modal>


      </ThemedView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    height: '100%',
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
     fontSize: Theme.typography.fontSize.base,
     flex: 1,
     textAlign: 'center',
   },
  headerButton: {
    color: Theme.colors.primary[500],
  },
  content: {
    flex: 1,
    padding: Theme.spacing.lg,
    minHeight: '100%',
  },
  scrollView: {
    flex: 1,
  },
  section: {
    marginBottom: Theme.spacing.xl,
  },
  styleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: Theme.spacing.sm,
  },
  styleButton: {
    alignItems: 'center',
    marginRight: Theme.spacing.lg,
  },
  styleButtonText: {
    marginTop: Theme.spacing.xs,
  },
  colorPreview: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: Theme.colors.border.light,
  },
  intensityContainer: {
    flex: 1,
  },
  picker: {
    marginTop: Theme.spacing.xs,
    color: Theme.colors.text.primary,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Theme.spacing.md,
  },
  exerciseCard: {
    marginBottom: Theme.spacing.md,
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
  deleteButton: {
    padding: 0,
    minWidth: 32,
    minHeight: 32,
  },
  exerciseDetails: {
    marginTop: Theme.spacing.sm,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  detailItem: {
    flex: 1,
    alignItems: 'center',
  },
  smallInput: {
    minWidth: 50,
    textAlign: 'center',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    maxWidth: '90%',
    maxHeight: '80%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Theme.spacing.lg,
  },
  iconGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  iconOption: {
    width: 60,
    height: 60,
    justifyContent: 'center',
    alignItems: 'center',
    margin: Theme.spacing.sm,
    backgroundColor: Theme.colors.background.secondary,
    borderRadius: Theme.borderRadius.md,
  },
  colorGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  colorOption: {
    width: 50,
    height: 50,
    margin: Theme.spacing.sm,
    borderRadius: Theme.borderRadius.md,
    borderWidth: 2,
    borderColor: Theme.colors.border.light,
  },
  categoryContainer: {
    marginBottom: Theme.spacing.lg,
  },
  categoryLabel: {
    marginBottom: Theme.spacing.sm,
    color: Theme.colors.text.primary,
  },
  categoryPicker: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: Theme.spacing.md,
    backgroundColor: Theme.colors.background.secondary,
    borderRadius: Theme.borderRadius.md,
    borderWidth: 1,
    borderColor: Theme.colors.border.light,
  },
  categoryPickerText: {
    fontSize: Theme.typography.fontSize.lg,
    fontWeight: 'bold',
    color: Theme.colors.text.primary,
  },
  exerciseList: {
    gap: Theme.spacing.sm,
  },
  exerciseListLabel: {
    marginBottom: Theme.spacing.md,
    color: Theme.colors.text.primary,
    textAlign: 'center',
  },
  addButton: {
    padding: Theme.spacing.sm,
    backgroundColor: Theme.colors.primary[100],
    borderRadius: Theme.borderRadius.sm,
    minWidth: 32,
    minHeight: 32,
    justifyContent: 'center',
    alignItems: 'center',
  },
  exerciseOptionActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Theme.spacing.sm,
  },
  youtubeButton: {
    padding: Theme.spacing.sm,
    backgroundColor: '#FF0000',
    borderRadius: Theme.borderRadius.sm,
    minWidth: 32,
    minHeight: 32,
    justifyContent: 'center',
    alignItems: 'center',
  },
  youtubeButtonText: {
    fontSize: Theme.typography.fontSize.xs,
    color: '#FFFFFF',
    fontWeight: 'bold',
    marginTop: 2,
  },
  exerciseOption: {
    marginBottom: Theme.spacing.sm,
    padding: Theme.spacing.md,
    backgroundColor: Theme.colors.background.secondary,
    borderRadius: Theme.borderRadius.md,
    borderWidth: 1,
    borderColor: Theme.colors.border.light,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  exerciseOptionContent: {
    flex: 1,
  },
  exerciseOptionName: {
    fontWeight: '700',
    marginBottom: Theme.spacing.xs,
  },
     exerciseOptionEquipment: {
     opacity: 0.7,
   },
     exercisePickerScrollView: {
    flex: 1,
    maxHeight: 400,
  },
  exercisePickerContent: {
    padding: Theme.spacing.md,
    paddingBottom: Theme.spacing.lg,
  },

  categoryDropdown: {
    marginTop: Theme.spacing.sm,
    backgroundColor: Theme.colors.background.primary,
    borderRadius: Theme.borderRadius.md,
    borderWidth: 1,
    borderColor: Theme.colors.border.light,
    maxHeight: 300,
    overflow: 'hidden',
  },
  categoryDropdownHeader: {
    padding: Theme.spacing.sm,
    backgroundColor: Theme.colors.background.secondary,
    borderBottomWidth: 1,
    borderBottomColor: Theme.colors.border.light,
    fontSize: Theme.typography.fontSize.sm,
    color: Theme.colors.text.secondary,
    textAlign: 'center',
  },
  categoryDropdownScroll: {
    maxHeight: 250,
  },
  categoryDropdownOption: {
    padding: Theme.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Theme.colors.border.light,
  },
  categoryDropdownOptionText: {
    fontSize: Theme.typography.fontSize.base,
    color: Theme.colors.text.primary,
  },
 });
