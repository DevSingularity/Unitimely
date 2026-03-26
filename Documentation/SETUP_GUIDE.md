# UniTimely - Quick Setup Guide

## 🚀 Getting Started in 5 Minutes

### Step 1: Install Dependencies
```bash
cd UniTimely
npm install
```

### Step 2: Firebase Setup

1. Go to [Firebase Console](https://console.firebase.google.com)
2. Create a new project named "UniTimely"
3. Enable the following services:
   - **Authentication** → Email/Password
   - **Firestore Database** → Start in production mode
   - **Cloud Messaging** → Enable

4. Get your config:
   - Go to Project Settings → General
   - Scroll to "Your apps" → Web app
   - Copy the firebaseConfig object

5. Update `config/firebase.js`:
   ```javascript
   const firebaseConfig = {
     apiKey: "paste-your-api-key",
     authDomain: "paste-your-auth-domain",
     projectId: "paste-your-project-id",
     storageBucket: "paste-your-storage-bucket",
     messagingSenderId: "paste-your-sender-id",
     appId: "paste-your-app-id"
   };
   ```

### Step 3: Create Test Users

In Firebase Console → Authentication → Users → Add User:

| Email | Password | Role |
|-------|----------|------|
| admin@college.edu | test123 | admin |
| teacher@college.edu | test123 | teacher |
| student@college.edu | test123 | student |

### Step 4: Setup Firestore Security Rules

In Firebase Console → Firestore → Rules:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Allow authenticated users to read all data
    match /{document=**} {
      allow read: if request.auth != null;
    }
    
    // Users can only write their own data
    match /users/{userId} {
      allow write: if request.auth.uid == userId;
    }
    
    // Bookings
    match /bookings/{bookingId} {
      allow create: if request.auth != null;
      allow update, delete: if request.auth != null;
    }
    
    // Classrooms
    match /classrooms/{classroomId} {
      allow write: if request.auth != null;
    }
    
    // Timetables - admin only write
    match /timetables/{timetableId} {
      allow write: if request.auth != null;
    }
  }
}
```

### Step 5: Add User Role Data

In Firestore, create a collection `users` and add documents:

**Document ID**: (use the UID from Authentication)

**Admin User**:
```json
{
  "email": "admin@college.edu",
  "name": "Admin User",
  "role": "admin",
  "createdAt": "2024-01-01T00:00:00Z"
}
```

**Teacher User**:
```json
{
  "email": "teacher@college.edu",
  "name": "John Teacher",
  "role": "teacher",
  "division": "IT-A",
  "createdAt": "2024-01-01T00:00:00Z"
}
```

**Student User**:
```json
{
  "email": "student@college.edu",
  "name": "Jane Student",
  "role": "student",
  "division": "IT-A",
  "createdAt": "2024-01-01T00:00:00Z"
}
```

### Step 6: Add Sample Classroom Data

In Firestore, create a collection `classrooms` and add some sample rooms:

```json
{
  "roomNumber": "A101",
  "building": "A",
  "floor": "1",
  "capacity": 60,
  "status": "available"
}
```

Add more rooms (A102, A103, B201, etc.) as needed.

### Step 7: Run the App

```bash
npm start
```

Then:
- Press `a` for Android emulator
- Press `i` for iOS simulator
- Scan QR code with Expo Go app on your phone

### Step 8: Login and Test

1. Login with any of the test credentials
2. The dashboard will show role-specific options
3. Navigate through different screens
4. Toggle between dark and light mode

## 🎯 Quick Test Scenarios

### As a Teacher:
1. Login with teacher@college.edu
2. Go to "Book a Room"
3. Select an available classroom
4. Fill in booking details
5. Confirm booking

### As a Student:
1. Login with student@college.edu
2. View timetable
3. Check classroom availability
4. View notifications

### As an Admin:
1. Login with admin@college.edu
2. View all classrooms
3. Access booking management
4. View analytics

## 🔧 Troubleshooting

### "Cannot connect to Firebase"
- Check your Firebase config in `config/firebase.js`
- Ensure Firebase project is created
- Check internet connection

### "Authentication failed"
- Verify users are created in Firebase Authentication
- Check email/password are correct
- Ensure Email/Password auth is enabled

### "No data showing"
- Add sample data to Firestore as described above
- Check Firestore security rules allow read access
- Verify user is authenticated

### Theme not persisting
- Clear app data/cache
- Reinstall the app
- Check AsyncStorage permissions

## 📱 Testing on Physical Device

### Android:
1. Install Expo Go from Play Store
2. Scan QR code from terminal
3. App will load on your device

### iOS:
1. Install Expo Go from App Store
2. Scan QR code from terminal
3. App will load on your device

## 🎨 Customization Tips

### Change Colors:
Edit `config/theme.js` → `GoogleColors` object

### Add New Screen:
1. Create screen in `screens/` folder
2. Add to navigation in `navigation/AppNavigator.js`
3. Import and use in appropriate tab

### Modify UI Components:
All reusable components are in `components/` folder

## 📚 Next Steps

- Read the full PROJECT_README.md for detailed documentation
- Explore the codebase
- Add more features
- Customize for your institution's needs

## 🆘 Need Help?

- Check Firebase Console for errors
- Use Expo diagnostics: `expo doctor`
- Check logs: `expo start --clear`
- Review Firebase documentation

---

**You're all set! Start building your classroom management system! 🎉**
