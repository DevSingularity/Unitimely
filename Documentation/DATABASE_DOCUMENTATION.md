# UniTimely - API & Database Documentation

## 🗄️ Firestore Database Structure

### Collections Overview

```
unitimely-db/
├── users/               # User profiles and roles
├── classrooms/          # Classroom information
├── bookings/            # Booking records
├── timetables/          # Class schedules
└── notifications/       # User notifications
```

---

## 📊 Collection Schemas

### 1. `users` Collection

Stores user profile information and roles.

**Document ID**: User's Firebase Auth UID

```typescript
{
  uid: string,              // Firebase Auth UID
  email: string,            // User email
  name: string,             // Full name
  role: 'admin' | 'teacher' | 'student',
  division?: string,        // For students/teachers (e.g., "IT-A")
  phoneNumber?: string,     // Optional contact
  department?: string,      // For teachers/admin
  year?: number,            // For students (1-4)
  createdAt: Timestamp,
  updatedAt: Timestamp
}
```

**Example**:
```json
{
  "uid": "abc123xyz",
  "email": "teacher@college.edu",
  "name": "John Smith",
  "role": "teacher",
  "division": "IT-A",
  "department": "Information Technology",
  "phoneNumber": "+1234567890",
  "createdAt": "2024-01-01T00:00:00Z",
  "updatedAt": "2024-01-01T00:00:00Z"
}
```

---

### 2. `classrooms` Collection

Stores classroom information and real-time status.

**Document ID**: Auto-generated or custom (e.g., "A101")

```typescript
{
  id: string,
  roomNumber: string,       // e.g., "A101"
  building: string,         // e.g., "A", "B", "C"
  floor: string,            // e.g., "1", "2", "Ground"
  capacity: number,         // Maximum occupancy
  status: 'available' | 'occupied' | 'booked' | 'blocked',
  features: string[],       // e.g., ["Projector", "AC", "Whiteboard"]
  currentBooking?: {
    bookingId: string,
    subject: string,
    division: string,
    teacherId: string,
    timeSlot: string
  },
  updatedAt: Timestamp
}
```

**Example**:
```json
{
  "id": "A101",
  "roomNumber": "A101",
  "building": "A",
  "floor": "1",
  "capacity": 60,
  "status": "occupied",
  "features": ["Projector", "AC", "Smart Board"],
  "currentBooking": {
    "bookingId": "booking123",
    "subject": "Data Structures",
    "division": "IT-A",
    "teacherId": "teacher123",
    "timeSlot": "10:00 - 11:00"
  },
  "updatedAt": "2024-01-15T10:00:00Z"
}
```

---

### 3. `bookings` Collection

Stores all booking records.

**Document ID**: Auto-generated

```typescript
{
  id: string,
  classroomId: string,      // Reference to classroom
  roomNumber: string,
  teacherId: string,        // Reference to user
  teacherName: string,
  division: string,         // Which class is using it
  subject: string,          // Subject being taught
  date: string,             // ISO date format "YYYY-MM-DD"
  startTime: string,        // "HH:MM" format
  endTime: string,          // "HH:MM" format
  timeSlot: string,         // Combined "HH:MM - HH:MM"
  notes?: string,           // Optional booking notes
  purpose?: string,         // e.g., "Lecture", "Lab", "Extra Class"
  status: 'confirmed' | 'cancelled' | 'completed',
  createdAt: Timestamp,
  updatedAt: Timestamp,
  cancelledAt?: Timestamp,
  cancelledBy?: string,
  cancellationReason?: string
}
```

**Example**:
```json
{
  "id": "booking123",
  "classroomId": "A101",
  "roomNumber": "A101",
  "teacherId": "teacher123",
  "teacherName": "John Smith",
  "division": "IT-A",
  "subject": "Data Structures",
  "date": "2024-01-15",
  "startTime": "10:00",
  "endTime": "11:00",
  "timeSlot": "10:00 - 11:00",
  "notes": "Extra revision class for exam preparation",
  "purpose": "Extra Class",
  "status": "confirmed",
  "createdAt": "2024-01-14T15:30:00Z",
  "updatedAt": "2024-01-14T15:30:00Z"
}
```

---

### 4. `timetables` Collection

Stores weekly timetable schedules.

**Document ID**: Division name (e.g., "IT-A")

```typescript
{
  division: string,         // Division identifier
  semester: number,         // Current semester
  academicYear: string,     // e.g., "2024-2025"
  schedule: {
    [day: string]: {       // "Monday", "Tuesday", etc.
      [timeSlot: string]: { // "9:00 - 10:00", etc.
        subject: string,
        subjectCode: string,
        room: string,
        teacher: string,
        teacherId: string,
        type: 'lecture' | 'lab' | 'practical' | 'tutorial'
      }
    }
  },
  updatedAt: Timestamp,
  updatedBy: string         // Admin who updated
}
```

**Example**:
```json
{
  "division": "IT-A",
  "semester": 5,
  "academicYear": "2024-2025",
  "schedule": {
    "Monday": {
      "9:00 - 10:00": {
        "subject": "Data Structures",
        "subjectCode": "IT301",
        "room": "A101",
        "teacher": "John Smith",
        "teacherId": "teacher123",
        "type": "lecture"
      },
      "10:00 - 11:00": {
        "subject": "Database Management",
        "subjectCode": "IT302",
        "room": "A102",
        "teacher": "Jane Doe",
        "teacherId": "teacher456",
        "type": "lecture"
      }
    },
    "Tuesday": {
      "9:00 - 12:00": {
        "subject": "Data Structures Lab",
        "subjectCode": "IT301L",
        "room": "Lab 1",
        "teacher": "John Smith",
        "teacherId": "teacher123",
        "type": "lab"
      }
    }
  },
  "updatedAt": "2024-01-01T00:00:00Z",
  "updatedBy": "admin123"
}
```

---

### 5. `notifications` Collection

Stores user notifications.

**Document ID**: Auto-generated

```typescript
{
  id: string,
  userId: string,           // Recipient user ID
  title: string,
  message: string,
  type: 'success' | 'info' | 'warning' | 'danger',
  category: 'booking' | 'timetable' | 'announcement' | 'system',
  read: boolean,
  relatedId?: string,       // ID of related booking/timetable
  relatedType?: string,     // Type of related entity
  actionUrl?: string,       // Deep link to relevant screen
  imageUrl?: string,        // Optional notification image
  priority: 'high' | 'normal' | 'low',
  createdAt: Timestamp,
  readAt?: Timestamp
}
```

**Example**:
```json
{
  "id": "notif123",
  "userId": "teacher123",
  "title": "Booking Confirmed",
  "message": "Your booking for Room A101 has been confirmed for tomorrow at 10:00 AM",
  "type": "success",
  "category": "booking",
  "read": false,
  "relatedId": "booking123",
  "relatedType": "booking",
  "priority": "high",
  "createdAt": "2024-01-14T15:31:00Z"
}
```

---

## 🔧 Firebase Service Functions

### Classroom Service

```javascript
// Get all classrooms
await classroomService.getAllClassrooms()

// Get classrooms by location
await classroomService.getClassroomsByLocation('A', '1')

// Subscribe to classroom updates (real-time)
const unsubscribe = classroomService.subscribeToClassroom('A101', (data) => {
  console.log('Room updated:', data);
});

// Update classroom status
await classroomService.updateClassroomStatus('A101', 'booked')
```

### Booking Service

```javascript
// Create a booking
await bookingService.createBooking({
  classroomId: 'A101',
  roomNumber: 'A101',
  teacherId: 'teacher123',
  teacherName: 'John Smith',
  division: 'IT-A',
  subject: 'Data Structures',
  date: '2024-01-15',
  startTime: '10:00',
  endTime: '11:00',
  notes: 'Extra class'
})

// Get teacher's bookings
await bookingService.getTeacherBookings('teacher123')

// Get bookings by date
await bookingService.getBookingsByDate('2024-01-15')

// Cancel a booking
await bookingService.cancelBooking('booking123')

// Subscribe to all bookings (real-time)
const unsubscribe = bookingService.subscribeToBookings((bookings) => {
  console.log('Bookings updated:', bookings);
});
```

### Timetable Service

```javascript
// Get timetable by division
await timetableService.getTimetableByDivision('IT-A')

// Get teacher's timetable
await timetableService.getTeacherTimetable('teacher123')

// Upload/Update timetable (Admin)
await timetableService.uploadTimetable('IT-A', {
  semester: 5,
  schedule: { /* schedule object */ }
})
```

### Notification Service

```javascript
// Get user notifications
await notificationService.getUserNotifications('user123')

// Mark notification as read
await notificationService.markAsRead('notif123')

// Subscribe to notifications (real-time)
const unsubscribe = notificationService.subscribeToNotifications(
  'user123',
  (notifications) => {
    console.log('New notifications:', notifications);
  }
);
```

---

## 🔐 Security Rules

### Recommended Firestore Rules

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    
    // Helper function to check authentication
    function isSignedIn() {
      return request.auth != null;
    }
    
    // Helper function to check user role
    function getUserRole() {
      return get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role;
    }
    
    // Users collection
    match /users/{userId} {
      allow read: if isSignedIn();
      allow write: if isSignedIn() && 
                      (request.auth.uid == userId || getUserRole() == 'admin');
    }
    
    // Classrooms collection
    match /classrooms/{classroomId} {
      allow read: if isSignedIn();
      allow write: if isSignedIn() && 
                      (getUserRole() == 'admin' || getUserRole() == 'teacher');
    }
    
    // Bookings collection
    match /bookings/{bookingId} {
      allow read: if isSignedIn();
      allow create: if isSignedIn() && getUserRole() == 'teacher';
      allow update, delete: if isSignedIn() && 
                               (getUserRole() == 'admin' || 
                                resource.data.teacherId == request.auth.uid);
    }
    
    // Timetables collection
    match /timetables/{timetableId} {
      allow read: if isSignedIn();
      allow write: if isSignedIn() && getUserRole() == 'admin';
    }
    
    // Notifications collection
    match /notifications/{notificationId} {
      allow read: if isSignedIn() && resource.data.userId == request.auth.uid;
      allow write: if isSignedIn() && getUserRole() == 'admin';
      allow update: if isSignedIn() && resource.data.userId == request.auth.uid;
    }
  }
}
```

---

## 📡 Real-Time Listeners

### Setting Up Real-Time Updates

```javascript
import { onSnapshot, collection, query, where } from 'firebase/firestore';
import { db } from './config/firebase';

// Listen to all available classrooms
const q = query(
  collection(db, 'classrooms'),
  where('status', '==', 'available')
);

const unsubscribe = onSnapshot(q, (snapshot) => {
  const rooms = snapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data()
  }));
  console.log('Available rooms:', rooms);
});

// Don't forget to unsubscribe when component unmounts
// unsubscribe();
```

---

## 🔄 Data Flow Examples

### Booking Flow

1. **Teacher initiates booking**
   ```
   Teacher Screen → BookRoomScreen
   ```

2. **Select available room**
   ```
   GET /classrooms?status=available
   ```

3. **Submit booking**
   ```
   POST /bookings
   {
     classroomId, teacherId, division,
     subject, date, startTime, endTime
   }
   ```

4. **Update classroom status**
   ```
   UPDATE /classrooms/{id}
   { status: 'booked', currentBooking: {...} }
   ```

5. **Send notification**
   ```
   CREATE /notifications
   { userId, title, message, type: 'success' }
   ```

---

## 🎯 Query Examples

### Complex Queries

```javascript
// Get all bookings for today for a specific classroom
const today = new Date().toISOString().split('T')[0];
const q = query(
  collection(db, 'bookings'),
  where('classroomId', '==', 'A101'),
  where('date', '==', today),
  where('status', '==', 'confirmed')
);

// Get all classrooms in building A, floor 1, that are available
const q = query(
  collection(db, 'classrooms'),
  where('building', '==', 'A'),
  where('floor', '==', '1'),
  where('status', '==', 'available')
);

// Get unread notifications for current user
const q = query(
  collection(db, 'notifications'),
  where('userId', '==', currentUserId),
  where('read', '==', false),
  orderBy('createdAt', 'desc')
);
```

---

## 📊 Indexing Requirements

Create these composite indexes in Firestore:

1. **bookings**
   - `date` (Ascending) + `status` (Ascending)
   - `teacherId` (Ascending) + `date` (Descending)
   - `classroomId` (Ascending) + `date` (Ascending)

2. **classrooms**
   - `building` (Ascending) + `floor` (Ascending) + `status` (Ascending)

3. **notifications**
   - `userId` (Ascending) + `read` (Ascending) + `createdAt` (Descending)

---

## 🚀 Performance Tips

1. **Use pagination** for large collections
2. **Implement caching** for frequently accessed data
3. **Use real-time listeners sparingly**
4. **Denormalize data** where appropriate
5. **Use batch writes** for multiple updates
6. **Set up appropriate indexes**

---

This documentation provides the complete database structure and API patterns for UniTimely.
