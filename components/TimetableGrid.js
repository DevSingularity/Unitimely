import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useTheme } from '../contexts/ThemeContext';
import { Spacing, Typography, BorderRadius } from '../config/theme';

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const TIME_SLOTS = [
  '9:00 - 10:00',
  '10:00 - 11:00',
  '11:00 - 12:00',
  '12:00 - 1:00',
  '1:00 - 2:00',
  '2:00 - 3:00',
  '3:00 - 4:00',
  '4:00 - 5:00',
];

export const TimetableGrid = ({ schedule = {} }) => {
  const { theme } = useTheme();

  const getClassForSlot = (day, timeSlot) => {
    return schedule[day]?.[timeSlot] || null;
  };

  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false}>
      <View style={styles.container}>
        {/* Header Row */}
        <View style={styles.headerRow}>
          <View style={[styles.headerCell, styles.timeCell]}>
            <Text style={[styles.headerText, { color: theme.colors.text }]}>Time</Text>
          </View>
          {DAYS.map((day) => (
            <View key={day} style={[styles.headerCell, { backgroundColor: theme.colors.primary }]}>
              <Text style={[styles.headerText, { color: '#FFFFFF' }]}>{day.substring(0, 3)}</Text>
            </View>
          ))}
        </View>

        {/* Timetable Grid */}
        {TIME_SLOTS.map((timeSlot) => (
          <View key={timeSlot} style={styles.row}>
            <View
              style={[
                styles.cell,
                styles.timeCell,
                { backgroundColor: theme.colors.surface },
              ]}
            >
              <Text style={[styles.timeText, { color: theme.colors.textSecondary }]}>
                {timeSlot}
              </Text>
            </View>

            {DAYS.map((day) => {
              const classInfo = getClassForSlot(day, timeSlot);
              return (
                <View
                  key={`${day}-${timeSlot}`}
                  style={[
                    styles.cell,
                    { backgroundColor: classInfo ? theme.colors.card : theme.colors.surface },
                    { borderColor: theme.colors.border },
                  ]}
                >
                  {classInfo ? (
                    <View style={styles.classInfo}>
                      <Text
                        style={[styles.subjectText, { color: theme.colors.text }]}
                        numberOfLines={1}
                      >
                        {classInfo.subject}
                      </Text>
                      <Text
                        style={[styles.roomText, { color: theme.colors.textSecondary }]}
                        numberOfLines={1}
                      >
                        {classInfo.room}
                      </Text>
                      <Text
                        style={[styles.teacherText, { color: theme.colors.textSecondary }]}
                        numberOfLines={1}
                      >
                        {classInfo.teacher}
                      </Text>
                    </View>
                  ) : (
                    <Text style={[styles.emptyText, { color: theme.colors.textSecondary }]}>
                      -
                    </Text>
                  )}
                </View>
              );
            })}
          </View>
        ))}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: Spacing.md,
  },
  headerRow: {
    flexDirection: 'row',
    marginBottom: Spacing.xs,
  },
  headerCell: {
    width: 100,
    padding: Spacing.sm,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: BorderRadius.sm,
    marginHorizontal: 2,
  },
  timeCell: {
    width: 90,
  },
  headerText: {
    fontSize: 14,
    fontWeight: '600',
  },
  row: {
    flexDirection: 'row',
    marginBottom: Spacing.xs,
  },
  cell: {
    width: 100,
    minHeight: 80,
    padding: Spacing.sm,
    borderRadius: BorderRadius.sm,
    borderWidth: 1,
    marginHorizontal: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  classInfo: {
    width: '100%',
  },
  timeText: {
    fontSize: 12,
    textAlign: 'center',
  },
  subjectText: {
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 2,
  },
  roomText: {
    fontSize: 10,
    marginBottom: 2,
  },
  teacherText: {
    fontSize: 10,
  },
  emptyText: {
    fontSize: 14,
  },
});
