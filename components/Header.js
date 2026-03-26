import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useTheme } from '../contexts/ThemeContext';
import { Spacing, Typography, Shadows } from '../config/theme';
import { Ionicons } from '@expo/vector-icons';

export const Header = ({ title, showBackButton = false, onBackPress, rightComponent }) => {
  const { theme, isDark, toggleTheme } = useTheme();

  return (
    <View style={[styles.header, { backgroundColor: theme.colors.card }, Shadows.sm]}>
      <View style={styles.leftContainer}>
        {showBackButton && (
          <TouchableOpacity onPress={onBackPress} style={styles.iconButton}>
            <Ionicons name="arrow-back" size={24} color={theme.colors.text} />
          </TouchableOpacity>
        )}
      </View>

      <View style={styles.centerContainer}>
        <Text style={[styles.title, { color: theme.colors.text }]}>{title}</Text>
      </View>

      <View style={styles.rightContainer}>
        {rightComponent || (
          <TouchableOpacity onPress={toggleTheme} style={styles.iconButton}>
            <Ionicons
              name={isDark ? 'sunny' : 'moon'}
              size={24}
              color={theme.colors.text}
            />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.md,
    height: 60,
  },
  leftContainer: {
    width: 50,
    alignItems: 'flex-start',
  },
  centerContainer: {
    flex: 1,
    alignItems: 'center',
  },
  rightContainer: {
    width: 50,
    alignItems: 'flex-end',
  },
  title: {
    ...Typography.h3,
  },
  iconButton: {
    padding: Spacing.xs,
  },
});
