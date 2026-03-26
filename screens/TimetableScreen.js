import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../contexts/ThemeContext';
import { useAuth } from '../contexts/AuthContext';
import { Header } from '../components/Header';
import { TimetableGrid } from '../components/TimetableGrid';
import { Spacing, Typography } from '../config/theme';
import { timetableService } from '../services/firebaseService';

export const TimetableScreen = ({ navigation }) => {
  const { theme } = useTheme();
  const { userData, userRole } = useAuth();
  const [loading, setLoading] = useState(true);
  const [timetable, setTimetable] = useState(null);

  useEffect(() => {
    loadTimetable();
  }, []);

  const loadTimetable = async () => {
    try {
      setLoading(true);
      
      // Mock timetable data - replace with actual Firebase call
      const mockTimetable = {
        Monday: {
          '9:00 - 10:00': {
            subject: 'Data Structures',
            room: 'A101',
            teacher: 'Dr. Smith',
          },
          '10:00 - 11:00': {
            subject: 'Algorithms',
            room: 'A102',
            teacher: 'Dr. Johnson',
          },
          '11:00 - 12:00': {
            subject: 'Database Management',
            room: 'B201',
            teacher: 'Prof. Williams',
          },
        },
        Tuesday: {
          '9:00 - 10:00': {
            subject: 'Operating Systems',
            room: 'A103',
            teacher: 'Dr. Brown',
          },
          '10:00 - 11:00': {
            subject: 'Computer Networks',
            room: 'B202',
            teacher: 'Prof. Davis',
          },
        },
        Wednesday: {
          '9:00 - 10:00': {
            subject: 'Web Development',
            room: 'C301',
            teacher: 'Dr. Miller',
          },
          '11:00 - 12:00': {
            subject: 'Software Engineering',
            room: 'A101',
            teacher: 'Prof. Wilson',
          },
        },
        Thursday: {
          '10:00 - 11:00': {
            subject: 'Machine Learning',
            room: 'B203',
            teacher: 'Dr. Moore',
          },
          '2:00 - 3:00': {
            subject: 'Cloud Computing',
            room: 'C302',
            teacher: 'Prof. Taylor',
          },
        },
        Friday: {
          '9:00 - 10:00': {
            subject: 'Artificial Intelligence',
            room: 'A104',
            teacher: 'Dr. Anderson',
          },
          '11:00 - 12:00': {
            subject: 'Computer Graphics',
            room: 'B204',
            teacher: 'Prof. Thomas',
          },
        },
        Saturday: {
          '9:00 - 10:00': {
            subject: 'Lab Session',
            room: 'Lab 1',
            teacher: 'Dr. Smith',
          },
        },
      };

      setTimetable(mockTimetable);
      setLoading(false);
    } catch (error) {
      console.error('Error loading timetable:', error);
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Header
        title={userRole === 'teacher' ? 'My Teaching Schedule' : 'My Timetable'}
        showBackButton
        onBackPress={() => navigation.goBack()}
      />

      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={theme.colors.primary} />
          <Text style={[styles.loadingText, { color: theme.colors.textSecondary }]}>
            Loading timetable...
          </Text>
        </View>
      ) : timetable ? (
        <ScrollView style={styles.scrollView}>
          <View style={styles.header}>
            <Text style={[styles.title, { color: theme.colors.text }]}>
              {userData?.division || 'Weekly Schedule'}
            </Text>
            <Text style={[styles.subtitle, { color: theme.colors.textSecondary }]}>
              {userRole === 'student' 
                ? 'Your class schedule for the week'
                : 'Your teaching schedule for the week'
              }
            </Text>
          </View>

          <TimetableGrid schedule={timetable} />

          {/* Legend */}
          <View style={[styles.legend, { backgroundColor: theme.colors.card }]}>
            <Text style={[styles.legendTitle, { color: theme.colors.text }]}>
              Legend
            </Text>
            <View style={styles.legendItem}>
              <View style={[styles.legendDot, { backgroundColor: theme.colors.primary }]} />
              <Text style={[styles.legendText, { color: theme.colors.textSecondary }]}>
                Regular Class
              </Text>
            </View>
            <View style={styles.legendItem}>
              <View style={[styles.legendDot, { backgroundColor: theme.colors.success }]} />
              <Text style={[styles.legendText, { color: theme.colors.textSecondary }]}>
                Lab Session
              </Text>
            </View>
            <View style={styles.legendItem}>
              <View style={[styles.legendDot, { backgroundColor: theme.colors.surface }]} />
              <Text style={[styles.legendText, { color: theme.colors.textSecondary }]}>
                Free Period
              </Text>
            </View>
          </View>
        </ScrollView>
      ) : (
        <View style={styles.emptyContainer}>
          <Text style={[styles.emptyText, { color: theme.colors.textSecondary }]}>
            No timetable available
          </Text>
        </View>
      )}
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
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    ...Typography.body,
    marginTop: Spacing.md,
  },
  header: {
    padding: Spacing.md,
  },
  title: {
    ...Typography.h2,
    marginBottom: Spacing.xs,
  },
  subtitle: {
    ...Typography.caption,
  },
  legend: {
    margin: Spacing.md,
    padding: Spacing.md,
    borderRadius: 12,
  },
  legendTitle: {
    ...Typography.h4,
    marginBottom: Spacing.sm,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.xs,
  },
  legendDot: {
    width: 16,
    height: 16,
    borderRadius: 8,
    marginRight: Spacing.sm,
  },
  legendText: {
    ...Typography.caption,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: Spacing.xl,
  },
  emptyText: {
    ...Typography.body,
    textAlign: 'center',
  },
});
