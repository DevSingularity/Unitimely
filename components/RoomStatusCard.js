import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Card } from './Card';
import { useTheme } from '../contexts/ThemeContext';
import { Spacing, Typography, BorderRadius } from '../config/theme';

export const RoomStatusCard = ({ room, onPress }) => {
  const { theme } = useTheme();

  const getStatusColor = (status) => {
    switch (status) {
      case 'available':
        return theme.colors.available;
      case 'occupied':
        return theme.colors.occupied;
      case 'booked':
        return theme.colors.booked;
      case 'blocked':
        return theme.colors.blocked;
      default:
        return theme.colors.gray;
    }
  };

  const getStatusText = (status) => {
    return status.charAt(0).toUpperCase() + status.slice(1);
  };

  return (
    <Card onPress={onPress} style={styles.card}>
      <View style={styles.header}>
        <View style={styles.roomInfo}>
          <Text style={[styles.roomNumber, { color: theme.colors.text }]}>
            {room.roomNumber}
          </Text>
          <Text style={[styles.capacity, { color: theme.colors.textSecondary }]}>
            Capacity: {room.capacity}
          </Text>
        </View>
        <View style={[styles.statusBadge, { backgroundColor: getStatusColor(room.status) }]}>
          <Text style={styles.statusText}>{getStatusText(room.status)}</Text>
        </View>
      </View>

      {room.currentBooking && (
        <View style={[styles.bookingInfo, { borderTopColor: theme.colors.border }]}>
          <Text style={[styles.bookingText, { color: theme.colors.textSecondary }]}>
            {room.currentBooking.subject} • {room.currentBooking.division}
          </Text>
          <Text style={[styles.bookingTime, { color: theme.colors.textSecondary }]}>
            {room.currentBooking.timeSlot}
          </Text>
        </View>
      )}

      <View style={styles.footer}>
        <Text style={[styles.building, { color: theme.colors.textSecondary }]}>
          {room.building} • Floor {room.floor}
        </Text>
      </View>
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    marginHorizontal: Spacing.md,
    marginBottom: Spacing.md,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: Spacing.sm,
  },
  roomInfo: {
    flex: 1,
  },
  roomNumber: {
    ...Typography.h3,
    marginBottom: Spacing.xs,
  },
  capacity: {
    ...Typography.caption,
  },
  statusBadge: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.full,
  },
  statusText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  bookingInfo: {
    borderTopWidth: 1,
    paddingTop: Spacing.sm,
    marginTop: Spacing.sm,
    marginBottom: Spacing.sm,
  },
  bookingText: {
    ...Typography.caption,
    marginBottom: Spacing.xs,
  },
  bookingTime: {
    ...Typography.small,
  },
  footer: {
    marginTop: Spacing.xs,
  },
  building: {
    ...Typography.small,
  },
});
