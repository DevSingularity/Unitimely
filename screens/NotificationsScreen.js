import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../contexts/ThemeContext';
import { useAuth } from '../contexts/AuthContext';
import { Header } from '../components/Header';
import { Card } from '../components/Card';
import { Spacing, Typography, BorderRadius } from '../config/theme';
import { notificationService } from '../services/firebaseService';
import { Ionicons } from '@expo/vector-icons';

export const NotificationsScreen = ({ navigation }) => {
  const { theme } = useTheme();
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    loadNotifications();
  }, []);

  const loadNotifications = async () => {
    try {
      setLoading(true);
      
      // Mock notifications - replace with actual Firebase call
      const mockNotifications = [
        {
          id: '1',
          title: 'Booking Confirmed',
          message: 'Your booking for Room A101 has been confirmed',
          type: 'success',
          timestamp: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
          read: false,
        },
        {
          id: '2',
          title: 'Timetable Updated',
          message: 'The timetable for IT-A has been updated',
          type: 'info',
          timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
          read: false,
        },
        {
          id: '3',
          title: 'Room Change',
          message: 'Your class has been moved from A102 to B201',
          type: 'warning',
          timestamp: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(),
          read: true,
        },
        {
          id: '4',
          title: 'Booking Cancelled',
          message: 'Your booking for tomorrow has been cancelled by admin',
          type: 'danger',
          timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
          read: true,
        },
        {
          id: '5',
          title: 'New Announcement',
          message: 'College will remain closed on Monday',
          type: 'info',
          timestamp: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(),
          read: true,
        },
      ];

      setNotifications(mockNotifications);
      setLoading(false);
    } catch (error) {
      console.error('Error loading notifications:', error);
      setLoading(false);
    }
  };

  const markAsRead = async (notificationId) => {
    try {
      await notificationService.markAsRead(notificationId);
      setNotifications((prev) =>
        prev.map((notif) =>
          notif.id === notificationId ? { ...notif, read: true } : notif
        )
      );
    } catch (error) {
      console.error('Error marking notification as read:', error);
    }
  };

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'success':
        return 'checkmark-circle';
      case 'warning':
        return 'warning';
      case 'danger':
        return 'close-circle';
      case 'info':
      default:
        return 'information-circle';
    }
  };

  const getNotificationColor = (type) => {
    switch (type) {
      case 'success':
        return theme.colors.success;
      case 'warning':
        return theme.colors.warning;
      case 'danger':
        return theme.colors.danger;
      case 'info':
      default:
        return theme.colors.primary;
    }
  };

  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 60) {
      return `${diffMins}m ago`;
    } else if (diffHours < 24) {
      return `${diffHours}h ago`;
    } else if (diffDays < 7) {
      return `${diffDays}d ago`;
    } else {
      return date.toLocaleDateString();
    }
  };

  const NotificationCard = ({ notification }) => {
    const iconColor = getNotificationColor(notification.type);
    
    return (
      <TouchableOpacity
        onPress={() => !notification.read && markAsRead(notification.id)}
        activeOpacity={0.7}
      >
        <Card
          style={[
            styles.notificationCard,
            !notification.read && { backgroundColor: theme.colors.primary + '08' },
          ]}
        >
          <View style={styles.notificationContent}>
            <View style={[styles.iconContainer, { backgroundColor: iconColor + '20' }]}>
              <Ionicons
                name={getNotificationIcon(notification.type)}
                size={24}
                color={iconColor}
              />
            </View>

            <View style={styles.textContainer}>
              <View style={styles.header}>
                <Text
                  style={[
                    styles.title,
                    { color: theme.colors.text },
                    !notification.read && styles.unreadTitle,
                  ]}
                >
                  {notification.title}
                </Text>
                {!notification.read && (
                  <View style={[styles.badge, { backgroundColor: theme.colors.primary }]} />
                )}
              </View>

              <Text style={[styles.message, { color: theme.colors.textSecondary }]}>
                {notification.message}
              </Text>

              <Text style={[styles.timestamp, { color: theme.colors.textSecondary }]}>
                {formatTime(notification.timestamp)}
              </Text>
            </View>
          </View>
        </Card>
      </TouchableOpacity>
    );
  };

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Header
        title="Notifications"
        showBackButton
        onBackPress={() => navigation.goBack()}
      />

      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={theme.colors.primary} />
        </View>
      ) : (
        <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
          {unreadCount > 0 && (
            <View style={[styles.unreadBanner, { backgroundColor: theme.colors.primary + '10' }]}>
              <Text style={[styles.unreadText, { color: theme.colors.primary }]}>
                You have {unreadCount} unread notification{unreadCount > 1 ? 's' : ''}
              </Text>
            </View>
          )}

          {notifications.length > 0 ? (
            notifications.map((notification) => (
              <NotificationCard key={notification.id} notification={notification} />
            ))
          ) : (
            <View style={styles.emptyContainer}>
              <Ionicons
                name="notifications-off-outline"
                size={64}
                color={theme.colors.textSecondary}
              />
              <Text style={[styles.emptyText, { color: theme.colors.textSecondary }]}>
                No notifications yet
              </Text>
            </View>
          )}
        </ScrollView>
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
  scrollContent: {
    padding: Spacing.md,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  unreadBanner: {
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.md,
    alignItems: 'center',
  },
  unreadText: {
    ...Typography.caption,
    fontWeight: '600',
  },
  notificationCard: {
    marginBottom: Spacing.sm,
  },
  notificationContent: {
    flexDirection: 'row',
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.md,
  },
  textContainer: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.xs,
  },
  title: {
    ...Typography.h4,
    flex: 1,
  },
  unreadTitle: {
    fontWeight: '700',
  },
  badge: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginLeft: Spacing.xs,
  },
  message: {
    ...Typography.body,
    marginBottom: Spacing.xs,
  },
  timestamp: {
    ...Typography.small,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: Spacing.xxl * 2,
  },
  emptyText: {
    ...Typography.body,
    marginTop: Spacing.md,
  },
});
