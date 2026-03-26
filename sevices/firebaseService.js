import { 
  collection, 
  doc, 
  getDocs, 
  getDoc,
  setDoc, 
  updateDoc, 
  deleteDoc,
  query, 
  where,
  onSnapshot,
  Timestamp
} from 'firebase/firestore';
import { db } from '../config/firebase';

// Classroom Services
export const classroomService = {
  // Get all classrooms
  getAllClassrooms: async () => {
    try {
      const querySnapshot = await getDocs(collection(db, 'classrooms'));
      return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    } catch (error) {
      console.error('Error fetching classrooms:', error);
      throw error;
    }
  },

  // Get classrooms by building and floor
  getClassroomsByLocation: async (building, floor) => {
    try {
      const q = query(
        collection(db, 'classrooms'),
        where('building', '==', building),
        where('floor', '==', floor)
      );
      const querySnapshot = await getDocs(q);
      return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    } catch (error) {
      console.error('Error fetching classrooms by location:', error);
      throw error;
    }
  },

  // Listen to classroom status changes
  subscribeToClassroom: (classroomId, callback) => {
    const docRef = doc(db, 'classrooms', classroomId);
    return onSnapshot(docRef, (doc) => {
      if (doc.exists()) {
        callback({ id: doc.id, ...doc.data() });
      }
    });
  },

  // Update classroom status
  updateClassroomStatus: async (classroomId, status) => {
    try {
      const docRef = doc(db, 'classrooms', classroomId);
      await updateDoc(docRef, { status, updatedAt: Timestamp.now() });
    } catch (error) {
      console.error('Error updating classroom status:', error);
      throw error;
    }
  },
};

// Booking Services
export const bookingService = {
  // Create a new booking
  createBooking: async (bookingData) => {
    try {
      const bookingRef = doc(collection(db, 'bookings'));
      const booking = {
        ...bookingData,
        createdAt: Timestamp.now(),
        status: 'confirmed',
      };
      await setDoc(bookingRef, booking);
      return { id: bookingRef.id, ...booking };
    } catch (error) {
      console.error('Error creating booking:', error);
      throw error;
    }
  },

  // Get bookings by teacher
  getTeacherBookings: async (teacherId) => {
    try {
      const q = query(
        collection(db, 'bookings'),
        where('teacherId', '==', teacherId)
      );
      const querySnapshot = await getDocs(q);
      return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    } catch (error) {
      console.error('Error fetching teacher bookings:', error);
      throw error;
    }
  },

  // Get bookings for a specific date
  getBookingsByDate: async (date) => {
    try {
      const q = query(
        collection(db, 'bookings'),
        where('date', '==', date)
      );
      const querySnapshot = await getDocs(q);
      return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    } catch (error) {
      console.error('Error fetching bookings by date:', error);
      throw error;
    }
  },

  // Cancel a booking
  cancelBooking: async (bookingId) => {
    try {
      const docRef = doc(db, 'bookings', bookingId);
      await updateDoc(docRef, { 
        status: 'cancelled',
        cancelledAt: Timestamp.now()
      });
    } catch (error) {
      console.error('Error cancelling booking:', error);
      throw error;
    }
  },

  // Subscribe to bookings in real-time
  subscribeToBookings: (callback) => {
    return onSnapshot(collection(db, 'bookings'), (snapshot) => {
      const bookings = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      callback(bookings);
    });
  },
};

// Timetable Services
export const timetableService = {
  // Get timetable by division
  getTimetableByDivision: async (division) => {
    try {
      const docRef = doc(db, 'timetables', division);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        return { id: docSnap.id, ...docSnap.data() };
      }
      return null;
    } catch (error) {
      console.error('Error fetching timetable:', error);
      throw error;
    }
  },

  // Get teacher's timetable
  getTeacherTimetable: async (teacherId) => {
    try {
      const q = query(
        collection(db, 'timetables'),
        where('teachers', 'array-contains', teacherId)
      );
      const querySnapshot = await getDocs(q);
      return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    } catch (error) {
      console.error('Error fetching teacher timetable:', error);
      throw error;
    }
  },

  // Upload/Update timetable (Admin only)
  uploadTimetable: async (division, timetableData) => {
    try {
      const docRef = doc(db, 'timetables', division);
      await setDoc(docRef, {
        ...timetableData,
        updatedAt: Timestamp.now()
      });
    } catch (error) {
      console.error('Error uploading timetable:', error);
      throw error;
    }
  },
};

// Notification Services
export const notificationService = {
  // Get user notifications
  getUserNotifications: async (userId) => {
    try {
      const q = query(
        collection(db, 'notifications'),
        where('userId', '==', userId)
      );
      const querySnapshot = await getDocs(q);
      return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    } catch (error) {
      console.error('Error fetching notifications:', error);
      throw error;
    }
  },

  // Mark notification as read
  markAsRead: async (notificationId) => {
    try {
      const docRef = doc(db, 'notifications', notificationId);
      await updateDoc(docRef, { read: true });
    } catch (error) {
      console.error('Error marking notification as read:', error);
      throw error;
    }
  },

  // Subscribe to notifications
  subscribeToNotifications: (userId, callback) => {
    const q = query(
      collection(db, 'notifications'),
      where('userId', '==', userId)
    );
    return onSnapshot(q, (snapshot) => {
      const notifications = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      callback(notifications);
    });
  },
};
