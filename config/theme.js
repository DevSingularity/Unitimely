// Theme configuration with Google brand colors
export const GoogleColors = {
  blue: '#0F71F2',
  green: '#318C07',
  yellow: '#F2A20C',
  red: '#D92929',
  gray: '#868686',
};

export const LightTheme = {
  dark: false,
  colors: {
    primary: GoogleColors.blue,
    success: GoogleColors.green,
    warning: GoogleColors.yellow,
    danger: GoogleColors.red,
    gray: GoogleColors.gray,
    
    background: '#FFFFFF',
    surface: '#F8F9FA',
    card: '#FFFFFF',
    text: '#202124',
    textSecondary: '#5F6368',
    border: '#DADCE0',
    notification: GoogleColors.blue,
    
    // Status colors for rooms
    available: GoogleColors.green,
    occupied: GoogleColors.yellow,
    booked: GoogleColors.red,
    blocked: GoogleColors.gray,
    
    // Additional UI colors
    shadow: 'rgba(0, 0, 0, 0.1)',
    overlay: 'rgba(0, 0, 0, 0.5)',
    disabled: '#E8EAED',
    divider: '#E8EAED',
  },
};

export const DarkTheme = {
  dark: true,
  colors: {
    primary: '#4A9EFF',
    success: '#57B846',
    warning: '#FFB84D',
    danger: '#FF4B4B',
    gray: '#9AA0A6',
    
    background: '#121212',
    surface: '#1E1E1E',
    card: '#2C2C2C',
    text: '#E8EAED',
    textSecondary: '#9AA0A6',
    border: '#3C4043',
    notification: '#4A9EFF',
    
    // Status colors for rooms
    available: '#57B846',
    occupied: '#FFB84D',
    booked: '#FF4B4B',
    blocked: '#9AA0A6',
    
    // Additional UI colors
    shadow: 'rgba(0, 0, 0, 0.4)',
    overlay: 'rgba(0, 0, 0, 0.7)',
    disabled: '#3C4043',
    divider: '#3C4043',
  },
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const BorderRadius = {
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  full: 9999,
};

export const Typography = {
  h1: {
    fontSize: 32,
    fontWeight: '700',
    letterSpacing: -0.5,
  },
  h2: {
    fontSize: 24,
    fontWeight: '600',
    letterSpacing: -0.3,
  },
  h3: {
    fontSize: 20,
    fontWeight: '600',
  },
  h4: {
    fontSize: 18,
    fontWeight: '600',
  },
  body: {
    fontSize: 16,
    fontWeight: '400',
    lineHeight: 24,
  },
  caption: {
    fontSize: 14,
    fontWeight: '400',
  },
  small: {
    fontSize: 12,
    fontWeight: '400',
  },
};

export const Shadows = {
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 8,
  },
};
