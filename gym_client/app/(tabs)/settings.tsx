import { StyleSheet, View, ScrollView, TouchableOpacity, Modal, Alert } from 'react-native';
import React, { useState } from 'react';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { FontAwesome } from '@expo/vector-icons';

import { ThemedView } from '@/components/ThemedView';
import { Heading, Title, Subtitle, BodyText, Caption, Label, Text } from '@/components/Text';
import { Colors, Theme } from '@/constants/Colors';
import { useAppColorScheme } from '@/hooks/useAppColorScheme';
import { Card, Badge, Button, Divider, TextInput } from '@/components/ui';

export default function SettingsScreen() {
  const colorScheme = useAppColorScheme();
  const colors = Colors[colorScheme ?? 'light'];
  const insets = useSafeAreaInsets();

  const [profileData, setProfileData] = useState({
    name: 'John Doe',
    email: 'john.doe@example.com',
    age: 28,
    height: 180,
    weight: 85,
    fitnessLevel: 'intermediate',
    primaryGoal: 'muscle_gain',
    experience: '2-5_years',
    bio: 'Dedicated fitness enthusiast focused on building strength and muscle.',
  });

  const [showEditProfile, setShowEditProfile] = useState(false);
  const [editForm, setEditForm] = useState(profileData);

  const fitnessLevels = ['beginner', 'intermediate', 'advanced', 'elite'];
  const primaryGoals = ['weight_loss', 'muscle_gain', 'strength', 'endurance', 'general_fitness'];
  const experienceLevels = ['0-1_years', '1-2_years', '2-5_years', '5+_years'];

  const handleSaveProfile = () => {
    setProfileData(editForm);
    setShowEditProfile(false);
    Alert.alert('Success', 'Profile updated successfully!');
  };

  const handleCancelEdit = () => {
    setEditForm(profileData);
    setShowEditProfile(false);
  };

  const getFitnessLevelColor = (level: string) => {
    switch (level) {
      case 'beginner': return Theme.colors.success[500];
      case 'intermediate': return Theme.colors.warning[500];
      case 'advanced': return Theme.colors.primary[500];
      case 'elite': return Theme.colors.error[500];
      default: return Theme.colors.neutral[500];
    }
  };

  const getGoalIcon = (goal: string) => {
    switch (goal) {
      case 'weight_loss': return 'scissors';
              case 'muscle_gain': return 'bolt';
      case 'strength': return 'bolt';
      case 'endurance': return 'heartbeat';
      case 'general_fitness': return 'star';
      default: return 'target';
    }
  };

  const getExperienceColor = (experience: string) => {
    switch (experience) {
      case '0-1_years': return Theme.colors.success[500];
      case '1-2_years': return Theme.colors.warning[500];
      case '2-5_years': return Theme.colors.primary[500];
      case '5+_years': return Theme.colors.error[500];
      default: return Theme.colors.neutral[500];
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['left', 'right']}>
      <ThemedView style={[styles.content, { paddingTop: insets.top + Theme.spacing.lg }]}>
        <ScrollView showsVerticalScrollIndicator={false}>
          {/* Header */}
          <View style={styles.header}>
            <Heading level={1} style={styles.mainTitle}>
              ATHLETE PROFILE
            </Heading>
            <BodyText style={styles.headerSubtitle}>
              Manage your fitness journey and preferences
            </BodyText>
          </View>

          {/* Profile Section */}
          <View style={styles.section}>
            <Title style={styles.sectionTitle}>ATHLETE INFO</Title>
            <Card variant="elevated" size="large" style={styles.profileCard}>
              <View style={styles.profileHeader}>
                <View style={styles.avatar}>
                  <FontAwesome name="user" size={32} color={colors.background} />
                </View>
                <View style={styles.profileInfo}>
                  <Title style={styles.profileName}>{profileData.name}</Title>
                  <Caption style={styles.profileEmail}>{profileData.email}</Caption>
                  <Badge
                    text={profileData.fitnessLevel.toUpperCase()}
                    variant="primary"
                    size="medium"
                    style={{ backgroundColor: getFitnessLevelColor(profileData.fitnessLevel) }}
                  />
                </View>
              </View>
              
              <Divider size="thin" spacing="medium" />
              
              <View style={styles.profileStats}>
                <View style={styles.statItem}>
                  <Text size="lg" weight="bold" style={styles.statValue}>{profileData.age}</Text>
                  <Caption style={styles.statLabel}>Age</Caption>
                </View>
                <View style={styles.statItem}>
                  <Text size="lg" weight="bold" style={styles.statValue}>{profileData.height}cm</Text>
                  <Caption style={styles.statLabel}>Height</Caption>
                </View>
                <View style={styles.statItem}>
                  <Text size="lg" weight="bold" style={styles.statValue}>{profileData.weight}kg</Text>
                  <Caption style={styles.statLabel}>Weight</Caption>
                </View>
              </View>
              
              <Button
                title="Edit Profile"
                variant="outline"
                size="medium"
                icon="edit"
                onPress={() => setShowEditProfile(true)}
                fullWidth
                style={styles.editButton}
              />
            </Card>
          </View>

          {/* Fitness Preferences */}
          <View style={styles.section}>
            <Title style={styles.sectionTitle}>FITNESS PREFERENCES</Title>
            <Card variant="elevated" size="large" style={styles.preferencesCard}>
              <View style={styles.preferenceItem}>
                <View style={styles.preferenceHeader}>
                  <FontAwesome name={getGoalIcon(profileData.primaryGoal) as any} size={20} color={colors.primary[500]} />
                  <Text weight="bold" style={styles.preferenceTitle}>Primary Goal</Text>
                </View>
                <Text style={styles.preferenceValue}>
                  {profileData.primaryGoal.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                </Text>
              </View>
              
              <Divider size="thin" spacing="medium" />
              
              <View style={styles.preferenceItem}>
                <View style={styles.preferenceHeader}>
                                            <FontAwesome name="graduation-cap" size={20} color={colors.primary[500]} />
                  <Text weight="bold" style={styles.preferenceTitle}>Experience Level</Text>
                </View>
                <Badge
                  text={profileData.experience.replace('_', ' ').toUpperCase()}
                  variant="primary"
                  size="medium"
                  style={{ backgroundColor: getExperienceColor(profileData.experience) }}
                />
              </View>
              
              <Divider size="thin" spacing="medium" />
              
              <View style={styles.preferenceItem}>
                <View style={styles.preferenceHeader}>
                                            <FontAwesome name="info-circle" size={20} color={colors.primary[500]} />
                  <Text weight="bold" style={styles.preferenceTitle}>Bio</Text>
                </View>
                <Text style={styles.preferenceValue}>{profileData.bio}</Text>
              </View>
            </Card>
          </View>

          {/* App Settings */}
          <View style={styles.section}>
            <Title style={styles.sectionTitle}>APP SETTINGS</Title>
            <Card variant="elevated" size="large" style={styles.settingsCard}>
              <TouchableOpacity style={styles.settingItem}>
                <View style={styles.settingInfo}>
                                            <FontAwesome name="paint-brush" size={20} color={colors.primary[500]} />
                  <Text weight="bold" style={styles.settingTitle}>Appearance</Text>
                </View>
                <FontAwesome name="chevron-right" size={16} color={colors.icon} />
              </TouchableOpacity>
              
              <Divider size="thin" spacing="none" />
              
              <TouchableOpacity style={styles.settingItem}>
                <View style={styles.settingInfo}>
                                            <FontAwesome name="bell" size={20} color={colors.primary[500]} />
                  <Text weight="bold" style={styles.settingTitle}>Notifications</Text>
                </View>
                <FontAwesome name="chevron-right" size={16} color={colors.icon} />
              </TouchableOpacity>
              
              <Divider size="thin" spacing="none" />
              
              <TouchableOpacity style={styles.settingItem}>
                <View style={styles.settingInfo}>
                                            <FontAwesome name="shield" size={20} color={colors.primary[500]} />
                  <Text weight="bold" style={styles.settingTitle}>Privacy</Text>
                </View>
                <FontAwesome name="chevron-right" size={16} color={colors.icon} />
              </TouchableOpacity>
            </Card>
          </View>

          {/* Account Section */}
          <View style={styles.section}>
            <Title style={styles.sectionTitle}>ACCOUNT</Title>
            <Card variant="elevated" size="large" style={styles.accountCard}>
              <TouchableOpacity style={styles.settingItem}>
                <View style={styles.settingInfo}>
                                            <FontAwesome name="key" size={20} color={colors.primary[500]} />
                  <Text weight="bold" style={styles.settingTitle}>Change Password</Text>
                </View>
                <FontAwesome name="chevron-right" size={16} color={colors.icon} />
              </TouchableOpacity>
              
              <Divider size="thin" spacing="none" />
              
              <TouchableOpacity style={styles.settingItem}>
                <View style={styles.settingInfo}>
                                            <FontAwesome name="download" size={20} color={colors.primary[500]} />
                  <Text weight="bold" style={styles.settingTitle}>Export Data</Text>
                </View>
                <FontAwesome name="chevron-right" size={16} color={colors.icon} />
              </TouchableOpacity>
              
              <Divider size="thin" spacing="none" />
              
              <TouchableOpacity style={styles.settingItem}>
                <View style={styles.settingInfo}>
                                            <FontAwesome name="sign-out" size={20} color={colors.error[500]} />
                                      <Text weight="bold" style={[styles.settingTitle, { color: colors.error[500] }]}>
                      Sign Out
                    </Text>
                </View>
                                  <FontAwesome name="chevron-right" size={16} color={colors.error[500]} />
              </TouchableOpacity>
            </Card>
          </View>
        </ScrollView>
      </ThemedView>

      {/* Edit Profile Modal */}
      <Modal
        visible={showEditProfile}
        animationType="slide"
        presentationStyle="pageSheet"
      >
        <ThemedView style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <TouchableOpacity onPress={handleCancelEdit}>
              <Text style={styles.modalButton}>Cancel</Text>
            </TouchableOpacity>
            <Title style={styles.modalTitle}>Edit Profile</Title>
                                <TouchableOpacity onPress={handleSaveProfile}>
                      <Text style={[styles.modalButton, { color: colors.primary[500] }]}>Save</Text>
                    </TouchableOpacity>
          </View>

          <ScrollView contentContainerStyle={styles.modalContent}>
            <View style={styles.formGroup}>
              <Label>Name</Label>
              <TextInput
                value={editForm.name}
                onChangeText={(text) => setEditForm({ ...editForm, name: text })}
                placeholder="Enter your name"
                variant="filled"
                size="large"
              />
            </View>

            <View style={styles.formGroup}>
              <Label>Email</Label>
              <TextInput
                value={editForm.email}
                onChangeText={(text) => setEditForm({ ...editForm, email: text })}
                placeholder="Enter your email"
                variant="filled"
                size="large"
                keyboardType="email-address"
              />
            </View>

            <View style={styles.formRow}>
              <View style={styles.formGroup}>
                <Label>Age</Label>
                <TextInput
                  value={editForm.age.toString()}
                  onChangeText={(text) => setEditForm({ ...editForm, age: parseInt(text) || 0 })}
                  placeholder="Age"
                  variant="filled"
                  size="medium"
                  keyboardType="numeric"
                />
              </View>

              <View style={styles.formGroup}>
                <Label>Height (cm)</Label>
                <TextInput
                  value={editForm.height.toString()}
                  onChangeText={(text) => setEditForm({ ...editForm, height: parseInt(text) || 0 })}
                  placeholder="Height"
                  variant="filled"
                  size="medium"
                  keyboardType="numeric"
                />
              </View>

              <View style={styles.formGroup}>
                <Label>Weight (kg)</Label>
                <TextInput
                  value={editForm.weight.toString()}
                  onChangeText={(text) => setEditForm({ ...editForm, weight: parseInt(text) || 0 })}
                  placeholder="Weight"
                  variant="filled"
                  size="medium"
                  keyboardType="numeric"
                />
              </View>
            </View>

            <View style={styles.formGroup}>
              <Label>Fitness Level</Label>
              <View style={styles.pickerContainer}>
                {fitnessLevels.map((level) => (
                  <TouchableOpacity
                    key={level}
                    style={[
                      styles.pickerOption,
                      editForm.fitnessLevel === level && styles.pickerOptionSelected
                    ]}
                    onPress={() => setEditForm({ ...editForm, fitnessLevel: level })}
                  >
                    <Text style={[
                      styles.pickerOptionText,
                      editForm.fitnessLevel === level && styles.pickerOptionTextSelected
                    ]}>
                      {level.charAt(0).toUpperCase() + level.slice(1)}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            <View style={styles.formGroup}>
              <Label>Primary Goal</Label>
              <View style={styles.pickerContainer}>
                {primaryGoals.map((goal) => (
                  <TouchableOpacity
                    key={goal}
                    style={[
                      styles.pickerOption,
                      editForm.primaryGoal === goal && styles.pickerOptionSelected
                    ]}
                    onPress={() => setEditForm({ ...editForm, primaryGoal: goal })}
                  >
                    <Text style={[
                      styles.pickerOptionText,
                      editForm.primaryGoal === goal && styles.pickerOptionTextSelected
                    ]}>
                      {goal.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            <View style={styles.formGroup}>
              <Label>Bio</Label>
              <TextInput
                value={editForm.bio}
                onChangeText={(text) => setEditForm({ ...editForm, bio: text })}
                placeholder="Tell us about yourself..."
                variant="filled"
                size="large"
                multiline
                numberOfLines={4}
                inputStyle={styles.bioInput}
              />
            </View>
          </ScrollView>
        </ThemedView>
      </Modal>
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
  section: {
    marginBottom: Theme.spacing.xl,
  },
  sectionTitle: {
    marginBottom: Theme.spacing.md,
    fontSize: Theme.typography.fontSize.xl,
    letterSpacing: 1,
  },
  profileCard: {
    alignItems: 'center',
  },
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Theme.spacing.lg,
    width: '100%',
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Theme.colors.primary[500],
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Theme.spacing.lg,
  },
  profileInfo: {
    flex: 1,
  },
  profileName: {
    marginBottom: Theme.spacing.xs,
  },
  profileEmail: {
    marginBottom: Theme.spacing.sm,
    opacity: 0.7,
  },
  profileStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    marginBottom: Theme.spacing.lg,
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: Theme.typography.fontSize.xl,
    color: Theme.colors.primary[500],
    marginBottom: Theme.spacing.xs,
  },
  statLabel: {
    opacity: 0.7,
  },
  editButton: {
    marginTop: Theme.spacing.md,
  },
  preferencesCard: {
    gap: Theme.spacing.md,
  },
  preferenceItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  preferenceHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  preferenceTitle: {
    marginLeft: Theme.spacing.sm,
    marginRight: Theme.spacing.md,
  },
  preferenceValue: {
    opacity: 0.8,
  },
  settingsCard: {
    gap: 0,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: Theme.spacing.md,
  },
  settingInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingTitle: {
    marginLeft: Theme.spacing.sm,
  },
  accountCard: {
    gap: 0,
  },
  modalContainer: {
    flex: 1,
    backgroundColor: Theme.colors.background.primary,
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: Theme.spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: Theme.colors.border.light,
  },
  modalTitle: {
    marginBottom: 0,
  },
  modalButton: {
    fontSize: Theme.typography.fontSize.base,
    fontWeight: 'bold',
  },
  modalContent: {
    flex: 1,
    padding: Theme.spacing.lg,
  },
  formGroup: {
    marginBottom: Theme.spacing.lg,
  },
  formRow: {
    flexDirection: 'row',
    gap: Theme.spacing.md,
  },
  pickerContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Theme.spacing.sm,
    marginTop: Theme.spacing.sm,
  },
  pickerOption: {
    paddingHorizontal: Theme.spacing.md,
    paddingVertical: Theme.spacing.sm,
    borderRadius: Theme.borderRadius.md,
    borderWidth: 1,
    borderColor: Theme.colors.border.light,
    backgroundColor: Theme.colors.background.primary,
  },
  pickerOptionSelected: {
    backgroundColor: Theme.colors.primary[500],
    borderColor: Theme.colors.primary[500],
  },
  pickerOptionText: {
    color: Theme.colors.text.primary,
  },
  pickerOptionTextSelected: {
    color: Theme.colors.text.inverse,
  },
  bioInput: {
    minHeight: 100,
    textAlignVertical: 'top',
  },
}); 