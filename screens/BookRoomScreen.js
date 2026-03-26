import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  ScrollView,
  Alert,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../contexts/ThemeContext';
import { useAuth } from '../contexts/AuthContext';
import { Header } from '../components/Header';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { Spacing, Typography, BorderRadius } from '../config/theme';
import { bookingService, classroomService } from '../services/firebaseService';
import { Ionicons } from '@expo/vector-icons';

export const BookRoomScreen = ({ navigation }) => {
  const { theme } = useTheme();
  const { user, userData } = useAuth();
  const [loading, setLoading] = useState(false);
  const [availableRooms, setAvailableRooms] = useState([]);
  const [selectedRoom, setSelectedRoom] = useState(null);

  const [formData, setFormData] = useState({
    division: '',
    subject: '',
    date: new Date().toISOString().split('T')[0],
    startTime: '',
    endTime: '',
    notes: '',
  });

  useEffect(() => {
    loadAvailableRooms();
  }, []);

  const loadAvailableRooms = async () => {
    try {
      const rooms = await classroomService.getAllClassrooms();
      const available = rooms.filter((room) => room.status === 'available');
      setAvailableRooms(available);
    } catch (error) {
      console.error('Error loading rooms:', error);
    }
  };

  const handleInputChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleBookRoom = async () => {
    // Validate form
    if (!selectedRoom) {
      Alert.alert('Error', 'Please select a classroom');
      return;
    }

    if (!formData.division || !formData.subject || !formData.startTime || !formData.endTime) {
      Alert.alert('Error', 'Please fill all required fields');
      return;
    }

    try {
      setLoading(true);
      
      const bookingData = {
        classroomId: selectedRoom.id,
        roomNumber: selectedRoom.roomNumber,
        teacherId: user.uid,
        teacherName: userData.name,
        division: formData.division,
        subject: formData.subject,
        date: formData.date,
        startTime: formData.startTime,
        endTime: formData.endTime,
        timeSlot: `${formData.startTime} - ${formData.endTime}`,
        notes: formData.notes,
      };

      await bookingService.createBooking(bookingData);
      
      Alert.alert(
        'Success',
        'Classroom booked successfully!',
        [
          {
            text: 'OK',
            onPress: () => navigation.goBack(),
          },
        ]
      );
    } catch (error) {
      Alert.alert('Error', 'Failed to book classroom. Please try again.');
      console.error('Booking error:', error);
    } finally {
      setLoading(false);
    }
  };

  const RoomCard = ({ room }) => (
    <TouchableOpacity
      onPress={() => setSelectedRoom(room)}
      style={[
        styles.roomCard,
        {
          backgroundColor: theme.colors.card,
          borderColor:
            selectedRoom?.id === room.id ? theme.colors.primary : theme.colors.border,
          borderWidth: selectedRoom?.id === room.id ? 2 : 1,
        },
      ]}
    >
      <View style={styles.roomCardContent}>
        <View style={styles.roomInfo}>
          <Text style={[styles.roomNumber, { color: theme.colors.text }]}>
            {room.roomNumber}
          </Text>
          <Text style={[styles.roomCapacity, { color: theme.colors.textSecondary }]}>
            Capacity: {room.capacity}
          </Text>
        </View>
        {selectedRoom?.id === room.id && (
          <Ionicons name="checkmark-circle" size={24} color={theme.colors.primary} />
        )}
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Header title="Book a Room" showBackButton onBackPress={() => navigation.goBack()} />

      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        {/* Room Selection */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
            Select Classroom *
          </Text>
          {availableRooms.length > 0 ? (
            availableRooms.map((room) => <RoomCard key={room.id} room={room} />)
          ) : (
            <Card>
              <Text style={[styles.noRoomsText, { color: theme.colors.textSecondary }]}>
                No available classrooms at the moment
              </Text>
            </Card>
          )}
        </View>

        {/* Booking Form */}
        <Card>
          <Text style={[styles.formTitle, { color: theme.colors.text }]}>
            Booking Details
          </Text>

          <View style={styles.inputGroup}>
            <Text style={[styles.label, { color: theme.colors.text }]}>Division *</Text>
            <TextInput
              style={[
                styles.input,
                {
                  backgroundColor: theme.colors.surface,
                  color: theme.colors.text,
                  borderColor: theme.colors.border,
                },
              ]}
              placeholder="e.g., IT-A, CS-B"
              placeholderTextColor={theme.colors.textSecondary}
              value={formData.division}
              onChangeText={(value) => handleInputChange('division', value)}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={[styles.label, { color: theme.colors.text }]}>Subject *</Text>
            <TextInput
              style={[
                styles.input,
                {
                  backgroundColor: theme.colors.surface,
                  color: theme.colors.text,
                  borderColor: theme.colors.border,
                },
              ]}
              placeholder="e.g., Data Structures"
              placeholderTextColor={theme.colors.textSecondary}
              value={formData.subject}
              onChangeText={(value) => handleInputChange('subject', value)}
            />
          </View>

          <View style={styles.row}>
            <View style={[styles.inputGroup, styles.halfWidth]}>
              <Text style={[styles.label, { color: theme.colors.text }]}>Start Time *</Text>
              <TextInput
                style={[
                  styles.input,
                  {
                    backgroundColor: theme.colors.surface,
                    color: theme.colors.text,
                    borderColor: theme.colors.border,
                  },
                ]}
                placeholder="09:00"
                placeholderTextColor={theme.colors.textSecondary}
                value={formData.startTime}
                onChangeText={(value) => handleInputChange('startTime', value)}
              />
            </View>

            <View style={[styles.inputGroup, styles.halfWidth]}>
              <Text style={[styles.label, { color: theme.colors.text }]}>End Time *</Text>
              <TextInput
                style={[
                  styles.input,
                  {
                    backgroundColor: theme.colors.surface,
                    color: theme.colors.text,
                    borderColor: theme.colors.border,
                  },
                ]}
                placeholder="10:00"
                placeholderTextColor={theme.colors.textSecondary}
                value={formData.endTime}
                onChangeText={(value) => handleInputChange('endTime', value)}
              />
            </View>
          </View>

          <View style={styles.inputGroup}>
            <Text style={[styles.label, { color: theme.colors.text }]}>
              Notes (Optional)
            </Text>
            <TextInput
              style={[
                styles.input,
                styles.textArea,
                {
                  backgroundColor: theme.colors.surface,
                  color: theme.colors.text,
                  borderColor: theme.colors.border,
                },
              ]}
              placeholder="Add any additional notes..."
              placeholderTextColor={theme.colors.textSecondary}
              value={formData.notes}
              onChangeText={(value) => handleInputChange('notes', value)}
              multiline
              numberOfLines={3}
            />
          </View>
        </Card>

        <Button
          title="Confirm Booking"
          onPress={handleBookRoom}
          loading={loading}
          disabled={!selectedRoom}
          variant="primary"
          fullWidth
          style={styles.submitButton}
        />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: Spacing.md,
    paddingBottom: Spacing.xxl,
  },
  section: {
    marginBottom: Spacing.lg,
  },
  sectionTitle: {
    ...Typography.h4,
    marginBottom: Spacing.md,
  },
  roomCard: {
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    marginBottom: Spacing.sm,
  },
  roomCardContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  roomInfo: {
    flex: 1,
  },
  roomNumber: {
    ...Typography.h4,
    marginBottom: Spacing.xs,
  },
  roomCapacity: {
    ...Typography.caption,
  },
  noRoomsText: {
    ...Typography.body,
    textAlign: 'center',
  },
  formTitle: {
    ...Typography.h4,
    marginBottom: Spacing.md,
  },
  inputGroup: {
    marginBottom: Spacing.md,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  halfWidth: {
    width: '48%',
  },
  label: {
    ...Typography.caption,
    fontWeight: '600',
    marginBottom: Spacing.xs,
  },
  input: {
    height: 50,
    borderRadius: BorderRadius.md,
    paddingHorizontal: Spacing.md,
    fontSize: 16,
    borderWidth: 1,
  },
  textArea: {
    height: 80,
    paddingTop: Spacing.md,
    textAlignVertical: 'top',
  },
  submitButton: {
    marginTop: Spacing.md,
  },
});
