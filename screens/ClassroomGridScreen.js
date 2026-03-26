import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../contexts/ThemeContext';
import { Header } from '../components/Header';
import { RoomStatusCard } from '../components/RoomStatusCard';
import { Spacing, Typography, BorderRadius } from '../config/theme';
import { classroomService } from '../services/firebaseService';

export const ClassroomGridScreen = ({ navigation }) => {
  const { theme } = useTheme();
  const [loading, setLoading] = useState(true);
  const [selectedBuilding, setSelectedBuilding] = useState('A');
  const [selectedFloor, setSelectedFloor] = useState('1');
  const [classrooms, setClassrooms] = useState([]);
  const [filter, setFilter] = useState('all'); // all, available, occupied, booked

  const buildings = ['A', 'B', 'C', 'D'];
  const floors = ['1', '2', '3', '4'];

  useEffect(() => {
    loadClassrooms();
  }, [selectedBuilding, selectedFloor]);

  const loadClassrooms = async () => {
    try {
      setLoading(true);
      // Mock data for demonstration - replace with actual Firebase call
      const mockClassrooms = [
        {
          id: '1',
          roomNumber: 'A101',
          building: 'A',
          floor: '1',
          capacity: 60,
          status: 'available',
        },
        {
          id: '2',
          roomNumber: 'A102',
          building: 'A',
          floor: '1',
          capacity: 50,
          status: 'occupied',
          currentBooking: {
            subject: 'Data Structures',
            division: 'IT-A',
            timeSlot: '10:00 - 11:00',
          },
        },
        {
          id: '3',
          roomNumber: 'A103',
          building: 'A',
          floor: '1',
          capacity: 40,
          status: 'booked',
          currentBooking: {
            subject: 'Database Management',
            division: 'CS-B',
            timeSlot: '11:00 - 12:00',
          },
        },
        {
          id: '4',
          roomNumber: 'A104',
          building: 'A',
          floor: '1',
          capacity: 70,
          status: 'blocked',
        },
        {
          id: '5',
          roomNumber: 'A105',
          building: 'A',
          floor: '1',
          capacity: 45,
          status: 'available',
        },
      ];

      // Filter by building and floor
      const filtered = mockClassrooms.filter(
        (room) => room.building === selectedBuilding && room.floor === selectedFloor
      );

      setClassrooms(filtered);
      setLoading(false);
    } catch (error) {
      console.error('Error loading classrooms:', error);
      setLoading(false);
    }
  };

  const getFilteredClassrooms = () => {
    if (filter === 'all') return classrooms;
    return classrooms.filter((room) => room.status === filter);
  };

  const FilterButton = ({ label, value, count }) => (
    <TouchableOpacity
      style={[
        styles.filterButton,
        {
          backgroundColor:
            filter === value ? theme.colors.primary : theme.colors.surface,
          borderColor: filter === value ? theme.colors.primary : theme.colors.border,
        },
      ]}
      onPress={() => setFilter(value)}
    >
      <Text
        style={[
          styles.filterText,
          { color: filter === value ? '#FFFFFF' : theme.colors.text },
        ]}
      >
        {label}
      </Text>
      {count !== undefined && (
        <View
          style={[
            styles.countBadge,
            { backgroundColor: filter === value ? '#FFFFFF' : theme.colors.primary },
          ]}
        >
          <Text
            style={[
              styles.countText,
              { color: filter === value ? theme.colors.primary : '#FFFFFF' },
            ]}
          >
            {count}
          </Text>
        </View>
      )}
    </TouchableOpacity>
  );

  const BuildingButton = ({ building }) => (
    <TouchableOpacity
      style={[
        styles.buildingButton,
        {
          backgroundColor:
            selectedBuilding === building ? theme.colors.primary : theme.colors.surface,
        },
      ]}
      onPress={() => setSelectedBuilding(building)}
    >
      <Text
        style={[
          styles.buildingText,
          { color: selectedBuilding === building ? '#FFFFFF' : theme.colors.text },
        ]}
      >
        {building}
      </Text>
    </TouchableOpacity>
  );

  const FloorButton = ({ floor }) => (
    <TouchableOpacity
      style={[
        styles.floorButton,
        {
          backgroundColor:
            selectedFloor === floor ? theme.colors.success : theme.colors.surface,
        },
      ]}
      onPress={() => setSelectedFloor(floor)}
    >
      <Text
        style={[
          styles.floorText,
          { color: selectedFloor === floor ? '#FFFFFF' : theme.colors.text },
        ]}
      >
        Floor {floor}
      </Text>
    </TouchableOpacity>
  );

  const filteredClassrooms = getFilteredClassrooms();

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Header
        title="Classroom Grid"
        showBackButton
        onBackPress={() => navigation.goBack()}
      />

      <ScrollView style={styles.scrollView}>
        {/* Building Selection */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
            Select Building
          </Text>
          <View style={styles.buildingContainer}>
            {buildings.map((building) => (
              <BuildingButton key={building} building={building} />
            ))}
          </View>
        </View>

        {/* Floor Selection */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>Select Floor</Text>
          <View style={styles.floorContainer}>
            {floors.map((floor) => (
              <FloorButton key={floor} floor={floor} />
            ))}
          </View>
        </View>

        {/* Status Filters */}
        <View style={styles.section}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <FilterButton
              label="All"
              value="all"
              count={classrooms.length}
            />
            <FilterButton
              label="Available"
              value="available"
              count={classrooms.filter((r) => r.status === 'available').length}
            />
            <FilterButton
              label="Occupied"
              value="occupied"
              count={classrooms.filter((r) => r.status === 'occupied').length}
            />
            <FilterButton
              label="Booked"
              value="booked"
              count={classrooms.filter((r) => r.status === 'booked').length}
            />
            <FilterButton
              label="Blocked"
              value="blocked"
              count={classrooms.filter((r) => r.status === 'blocked').length}
            />
          </ScrollView>
        </View>

        {/* Classroom List */}
        <View style={styles.classroomList}>
          {loading ? (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color={theme.colors.primary} />
            </View>
          ) : filteredClassrooms.length > 0 ? (
            filteredClassrooms.map((room) => (
              <RoomStatusCard
                key={room.id}
                room={room}
                onPress={() => navigation.navigate('RoomDetails', { room })}
              />
            ))
          ) : (
            <View style={styles.emptyContainer}>
              <Text style={[styles.emptyText, { color: theme.colors.textSecondary }]}>
                No classrooms found for the selected criteria
              </Text>
            </View>
          )}
        </View>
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
  section: {
    paddingHorizontal: Spacing.md,
    marginBottom: Spacing.lg,
  },
  sectionTitle: {
    ...Typography.h4,
    marginBottom: Spacing.md,
  },
  buildingContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  buildingButton: {
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.lg,
    borderRadius: BorderRadius.md,
    marginRight: Spacing.sm,
    marginBottom: Spacing.sm,
    minWidth: 60,
    alignItems: 'center',
  },
  buildingText: {
    fontSize: 16,
    fontWeight: '600',
  },
  floorContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  floorButton: {
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.lg,
    borderRadius: BorderRadius.md,
    marginRight: Spacing.sm,
    marginBottom: Spacing.sm,
  },
  floorText: {
    fontSize: 14,
    fontWeight: '600',
  },
  filterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.md,
    borderRadius: BorderRadius.full,
    borderWidth: 1,
    marginRight: Spacing.sm,
  },
  filterText: {
    fontSize: 14,
    fontWeight: '600',
    marginRight: Spacing.xs,
  },
  countBadge: {
    borderRadius: BorderRadius.full,
    paddingHorizontal: Spacing.xs,
    paddingVertical: 2,
    minWidth: 20,
    alignItems: 'center',
  },
  countText: {
    fontSize: 12,
    fontWeight: '600',
  },
  classroomList: {
    paddingBottom: Spacing.xl,
  },
  loadingContainer: {
    padding: Spacing.xxl,
    alignItems: 'center',
  },
  emptyContainer: {
    padding: Spacing.xxl,
    alignItems: 'center',
  },
  emptyText: {
    ...Typography.body,
    textAlign: 'center',
  },
});
