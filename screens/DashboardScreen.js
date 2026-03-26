import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, RefreshControl } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../contexts/ThemeContext';
import { useAuth } from '../contexts/AuthContext';
import { Header } from '../components/Header';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Spacing, Typography } from '../config/theme';
import { Ionicons } from '@expo/vector-icons';

export const DashboardScreen = ({ navigation }) => {
  const { theme } = useTheme();
  const { userData, userRole, logout } = useAuth();
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    // Simulate refresh
    setTimeout(() => setRefreshing(false), 1000);
  }, []);

  const handleLogout = async () => {
    await logout();
  };

  const DashboardCard = ({ icon, title, description, onPress, color }) => (
    <Card onPress={onPress}>
      <View style={styles.dashboardCard}>
        <View style={[styles.iconContainer, { backgroundColor: color + '20' }]}>
          <Ionicons name={icon} size={32} color={color} />
        </View>
        <View style={styles.cardContent}>
          <Text style={[styles.cardTitle, { color: theme.colors.text }]}>{title}</Text>
          <Text style={[styles.cardDescription, { color: theme.colors.textSecondary }]}>
            {description}
          </Text>
        </View>
        <Ionicons name="chevron-forward" size={24} color={theme.colors.textSecondary} />
      </View>
    </Card>
  );

  const renderAdminDashboard = () => (
    <>
      <DashboardCard
        icon="grid"
        title="Classroom Grid"
        description="View all classroom statuses"
        onPress={() => navigation.navigate('ClassroomGrid')}
        color={theme.colors.primary}
      />
      <DashboardCard
        icon="calendar"
        title="Manage Timetables"
        description="Upload and modify timetables"
        onPress={() => navigation.navigate('AdminTimetable')}
        color={theme.colors.success}
      />
      <DashboardCard
        icon="bookmark"
        title="Booking Management"
        description="View and manage all bookings"
        onPress={() => navigation.navigate('AdminBookings')}
        color={theme.colors.warning}
      />
      <DashboardCard
        icon="bar-chart"
        title="Analytics"
        description="View usage statistics"
        onPress={() => navigation.navigate('Analytics')}
        color={theme.colors.primary}
      />
    </>
  );

  const renderTeacherDashboard = () => (
    <>
      <DashboardCard
        icon="add-circle"
        title="Book a Room"
        description="Reserve an available classroom"
        onPress={() => navigation.navigate('BookRoom')}
        color={theme.colors.primary}
      />
      <DashboardCard
        icon="calendar"
        title="My Timetable"
        description="View your teaching schedule"
        onPress={() => navigation.navigate('MyTimetable')}
        color={theme.colors.success}
      />
      <DashboardCard
        icon="grid"
        title="Room Availability"
        description="Check available classrooms"
        onPress={() => navigation.navigate('ClassroomGrid')}
        color={theme.colors.warning}
      />
      <DashboardCard
        icon="list"
        title="My Bookings"
        description="View your booking history"
        onPress={() => navigation.navigate('MyBookings')}
        color={theme.colors.primary}
      />
    </>
  );

  const renderStudentDashboard = () => (
    <>
      <DashboardCard
        icon="calendar"
        title="My Timetable"
        description="View your class schedule"
        onPress={() => navigation.navigate('MyTimetable')}
        color={theme.colors.primary}
      />
      <DashboardCard
        icon="grid"
        title="Room Availability"
        description="Check available study spaces"
        onPress={() => navigation.navigate('ClassroomGrid')}
        color={theme.colors.success}
      />
      <DashboardCard
        icon="notifications"
        title="Notifications"
        description="View updates and announcements"
        onPress={() => navigation.navigate('Notifications')}
        color={theme.colors.warning}
      />
    </>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Header
        title="Dashboard"
        rightComponent={
          <Button
            title="Logout"
            onPress={handleLogout}
            variant="outline"
            style={styles.logoutButton}
            textStyle={styles.logoutText}
          />
        }
      />
      
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {/* Welcome Section */}
        <View style={styles.welcomeSection}>
          <Text style={[styles.welcomeText, { color: theme.colors.textSecondary }]}>
            Welcome back,
          </Text>
          <Text style={[styles.userName, { color: theme.colors.text }]}>
            {userData?.name || 'User'}
          </Text>
          <View style={[styles.roleBadge, { backgroundColor: theme.colors.primary + '20' }]}>
            <Text style={[styles.roleText, { color: theme.colors.primary }]}>
              {userRole?.toUpperCase()}
            </Text>
          </View>
        </View>

        {/* Quick Stats */}
        <View style={styles.statsContainer}>
          <Card style={styles.statCard}>
            <Text style={[styles.statValue, { color: theme.colors.primary }]}>24</Text>
            <Text style={[styles.statLabel, { color: theme.colors.textSecondary }]}>
              Available Rooms
            </Text>
          </Card>
          <Card style={styles.statCard}>
            <Text style={[styles.statValue, { color: theme.colors.success }]}>8</Text>
            <Text style={[styles.statLabel, { color: theme.colors.textSecondary }]}>
              {userRole === 'student' ? 'Classes Today' : 'Active Bookings'}
            </Text>
          </Card>
        </View>

        {/* Role-Based Menu */}
        <View style={styles.menuSection}>
          <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
            Quick Actions
          </Text>
          {userRole === 'admin' && renderAdminDashboard()}
          {userRole === 'teacher' && renderTeacherDashboard()}
          {userRole === 'student' && renderStudentDashboard()}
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
  scrollContent: {
    padding: Spacing.md,
  },
  welcomeSection: {
    marginBottom: Spacing.lg,
  },
  welcomeText: {
    ...Typography.caption,
  },
  userName: {
    ...Typography.h1,
    marginBottom: Spacing.sm,
  },
  roleBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: 20,
  },
  roleText: {
    fontSize: 12,
    fontWeight: '600',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Spacing.lg,
  },
  statCard: {
    flex: 1,
    marginHorizontal: Spacing.xs,
    alignItems: 'center',
    paddingVertical: Spacing.lg,
  },
  statValue: {
    fontSize: 32,
    fontWeight: '700',
    marginBottom: Spacing.xs,
  },
  statLabel: {
    ...Typography.caption,
    textAlign: 'center',
  },
  menuSection: {
    marginBottom: Spacing.lg,
  },
  sectionTitle: {
    ...Typography.h3,
    marginBottom: Spacing.md,
  },
  dashboardCard: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconContainer: {
    width: 60,
    height: 60,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.md,
  },
  cardContent: {
    flex: 1,
  },
  cardTitle: {
    ...Typography.h4,
    marginBottom: Spacing.xs,
  },
  cardDescription: {
    ...Typography.caption,
  },
  logoutButton: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    minHeight: 36,
  },
  logoutText: {
    fontSize: 14,
  },
});
