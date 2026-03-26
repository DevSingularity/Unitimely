# UniTimely - React Native Mobile App

A real-time classroom booking and timetable management system for colleges, built with React Native and Firebase.

## 🎨 Design Features

- **Minimalistic UI**: Clean, user-friendly interface following Google Material Design principles
- **Google Brand Colors**: Uses official Google colors (#0F71F2, #318C07, #F2A20C, #D92929, #868686)
- **Dark/Light Mode**: Seamless theme switching with persistent user preference
- **Role-Based UI**: Different interfaces for Admin, Teacher, and Student users
- **Real-Time Updates**: Live classroom availability and booking synchronization

## 📱 Key Features

### For All Users
- Real-time classroom availability grid
- Timetable viewing
- Push notifications for updates
- Dark/Light theme toggle

### For Teachers
- Book available classrooms instantly
- View personal teaching schedule
- Manage booking history
- Add booking notes and details

### For Students
- View class schedules
- Check available study spaces
- Receive timetable updates

### For Administrators
- Upload and manage timetables
- Override bookings
- Monitor all classroom activities
- Manage user permissions

## 🛠️ Tech Stack

- **Frontend**: React Native (Expo)
- **Navigation**: React Navigation
- **State Management**: React Context API
- **Database**: Firebase Firestore
- **Authentication**: Firebase Auth
- **Notifications**: Firebase Cloud Messaging
- **Icons**: Expo Vector Icons (Ionicons)

## 📦 Installation

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- Expo CLI (`npm install -g expo-cli`)
- Firebase account

### Setup Steps

1. **Clone the repository**
   ```bash
   cd UniTimely
   npm install
   ```

2. **Configure Firebase**
   - Create a new Firebase project at https://console.firebase.google.com
   - Enable Authentication (Email/Password)
   - Create a Firestore database
   - Enable Cloud Messaging
   - Download your Firebase configuration

3. **Update Firebase Config**
   Edit `config/firebase.js` with your Firebase credentials:
   ```javascript
   const firebaseConfig = {
     apiKey: "YOUR_API_KEY",
     authDomain: "YOUR_AUTH_DOMAIN",
     projectId: "YOUR_PROJECT_ID",
     storageBucket: "YOUR_STORAGE_BUCKET",
     messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
     appId: "YOUR_APP_ID"
   };
   ```

4. **Start the development server**
   ```bash
   npm start
   # or
   expo start
   ```

5. **Run on device**
   - Scan the QR code with Expo Go app (Android/iOS)
   - Or press 'a' for Android emulator
   - Or press 'i' for iOS simulator

## 📁 Project Structure

```
UniTimely/
├── App.js                      # Main app entry point
├── package.json                # Dependencies
├── babel.config.js            # Babel configuration
├── app.json                   # Expo configuration
├── config/
│   ├── firebase.js            # Firebase configuration
│   └── theme.js               # Theme configuration (colors, typography)
├── contexts/
│   ├── AuthContext.js         # Authentication context
│   └── ThemeContext.js        # Theme context (dark/light mode)
├── services/
│   └── firebaseService.js     # Firebase CRUD operations
├── navigation/
│   └── AppNavigator.js        # Navigation configuration
├── components/
│   ├── Button.js              # Reusable button component
│   ├── Card.js                # Card component
│   ├── Header.js              # Header with theme toggle
│   ├── RoomStatusCard.js      # Classroom status display
│   └── TimetableGrid.js       # Timetable grid component
└── screens/
    ├── LoginScreen.js         # Login/authentication
    ├── DashboardScreen.js     # Main dashboard (role-based)
    ├── ClassroomGridScreen.js # Classroom availability grid
    ├── BookRoomScreen.js      # Room booking (teachers)
    ├── TimetableScreen.js     # Timetable viewer
    └── NotificationsScreen.js # Notifications panel
```

## 🎨 Theme System

The app uses a comprehensive theme system with support for dark and light modes:

### Colors
- **Primary**: #0F71F2 (Google Blue)
- **Success**: #318C07 (Google Green)
- **Warning**: #F2A20C (Google Yellow)
- **Danger**: #D92929 (Google Red)
- **Gray**: #868686

### Usage
```javascript
import { useTheme } from './contexts/ThemeContext';

const MyComponent = () => {
  const { theme, isDark, toggleTheme } = useTheme();
  
  return (
    <View style={{ backgroundColor: theme.colors.background }}>
      <Text style={{ color: theme.colors.text }}>Hello</Text>
    </View>
  );
};
```

## 🔐 Authentication

The app uses Firebase Authentication with email/password:

```javascript
import { useAuth } from './contexts/AuthContext';

const MyComponent = () => {
  const { user, userRole, login, logout } = useAuth();
  
  const handleLogin = async () => {
    const result = await login(email, password);
    if (result.success) {
      // Login successful
    }
  };
};
```

## 🗄️ Firestore Data Structure

### Collections

#### `users`
```javascript
{
  uid: string,
  name: string,
  email: string,
  role: 'admin' | 'teacher' | 'student',
  division: string (for students/teachers),
  createdAt: timestamp
}
```

#### `classrooms`
```javascript
{
  roomNumber: string,
  building: string,
  floor: string,
  capacity: number,
  status: 'available' | 'occupied' | 'booked' | 'blocked',
  currentBooking: {
    subject: string,
    division: string,
    timeSlot: string
  } (optional)
}
```

#### `bookings`
```javascript
{
  classroomId: string,
  roomNumber: string,
  teacherId: string,
  teacherName: string,
  division: string,
  subject: string,
  date: string,
  startTime: string,
  endTime: string,
  timeSlot: string,
  notes: string,
  status: 'confirmed' | 'cancelled',
  createdAt: timestamp
}
```

#### `timetables`
```javascript
{
  division: string (document ID),
  schedule: {
    Monday: {
      '9:00 - 10:00': {
        subject: string,
        room: string,
        teacher: string
      }
    }
  },
  updatedAt: timestamp
}
```

## 🚀 Deployment

### Build for Production

#### Android
```bash
expo build:android
```

#### iOS
```bash
expo build:ios
```

### Publishing Updates
```bash
expo publish
```

## 🔧 Configuration

### Enable Push Notifications
1. Set up Firebase Cloud Messaging in Firebase Console
2. Add the notification icon to `assets/notification-icon.png`
3. Configure notification permissions in `app.json`

### Customize Theme
Edit `config/theme.js` to modify colors, spacing, typography, and other design tokens.

## 📱 Demo Credentials

For testing purposes:

- **Admin**: admin@college.edu
- **Teacher**: teacher@college.edu
- **Student**: student@college.edu

(Set these up in Firebase Authentication)

## 🎯 Features Roadmap

- [ ] QR code room validation
- [ ] Attendance logging
- [ ] Analytics dashboard
- [ ] Offline mode support
- [ ] Google Calendar sync
- [ ] Gemini AI integration for smart suggestions
- [ ] Exam timetable mode
- [ ] Internal navigation maps

## 🤝 Contributing

This is a college project by:
- **Saman Pandey** - Team Leader, Frontend & UI/UX
- **Jagdish Padhi** - Backend Infrastructure
- **Vedang Mendhurwar** - Database & Testing

## 📄 License

This project is created for educational purposes as part of a college project.

## 🐛 Known Issues

- Mock data is currently used for demonstration
- Real Firebase integration needs to be completed
- Push notifications need FCM token setup

## 📞 Support

For issues or questions, please create an issue in the repository or contact the development team.

---

**Built using React Native and Firebase**
