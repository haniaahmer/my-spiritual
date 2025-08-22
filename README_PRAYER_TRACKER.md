# Prayer Tracker API & Frontend Integration

## Overview
The Prayer Tracker system provides comprehensive functionality for tracking daily prayers, managing qadha (missed prayers), and maintaining prayer streaks. The system includes both backend API endpoints and frontend Redux integration.

## Backend API Endpoints

### Base URL
```
http://localhost:8000/api/prayer
```

### Authentication
All endpoints require authentication via JWT token in the Authorization header:
```
Authorization: Bearer <token>
```

### Endpoints

#### 1. Log Prayer
**POST** `/log`
Log a completed prayer for a specific date.

**Request Body:**
```json
{
  "date": "2024-01-15",
  "prayerName": "fajr",
  "time": "5:30 AM",
  "note": "Optional note"
}
```

**Response:**
```json
{
  "message": "Prayer logged successfully",
  "data": {
    "_id": "...",
    "userId": "...",
    "date": "2024-01-15T00:00:00.000Z",
    "prayers": {
      "fajr": {
        "completed": true,
        "qadha": false,
        "time": "5:30 AM",
        "note": "Optional note"
      }
    },
    "completionPercentage": 20,
    "completedToday": 1
  }
}
```

#### 2. Mark Prayer as Qadha
**POST** `/qadha`
Mark a prayer as qadha (missed prayer).

**Request Body:**
```json
{
  "date": "2024-01-15",
  "prayerName": "dhuhr",
  "reason": "Work meeting"
}
```

#### 3. Get Today's Prayer Log
**GET** `/today`
Get today's prayer log or create a new one if it doesn't exist.

**Response:**
```json
{
  "data": {
    "_id": "...",
    "userId": "...",
    "date": "2024-01-15T00:00:00.000Z",
    "prayers": {
      "fajr": { "completed": true, "qadha": false, "time": "", "note": "" },
      "dhuhr": { "completed": false, "qadha": false, "time": "", "note": "" },
      "asr": { "completed": false, "qadha": false, "time": "", "note": "" },
      "maghrib": { "completed": false, "qadha": false, "time": "", "note": "" },
      "isha": { "completed": false, "qadha": false, "time": "", "note": "" }
    },
    "completionPercentage": 20,
    "completedToday": 1,
    "qadhaToday": 0
  }
}
```

#### 4. Get Prayer Statistics
**GET** `/stats`
Get comprehensive prayer statistics including streak, totals, and averages.

**Response:**
```json
{
  "currentStreak": 7,
  "totalCompleted": 234,
  "totalQadha": 12,
  "weeklyAverage": 4.2,
  "qadhaLogs": [...]
}
```

#### 5. Get Prayer Streak
**GET** `/streak`
Get current prayer streak count.

**Response:**
```json
{
  "streak": 7
}
```

#### 6. Get Prayer Logs
**GET** `/logs?startDate=2024-01-01&endDate=2024-01-31`
Get prayer logs for a date range.

#### 7. Get Qadha Prayers
**GET** `/qadha`
Get all qadha prayers for the user.

## Frontend Integration

### Redux Store Structure

The prayer tracker uses Redux Toolkit with the following state structure:

```typescript
interface PrayerState {
  todayLog: PrayerLog | null;
  stats: PrayerStats | null;
  logs: PrayerLog[];
  qadhaLogs: PrayerLog[];
  loading: boolean;
  error: string | null;
}
```

### Custom Hook: usePrayer

The `usePrayer` hook provides easy access to all prayer functionality:

```typescript
const {
  todayLog,
  stats,
  qadhaLogs,
  loading,
  error,
  fetchToday,
  fetchStats,
  fetchQadha,
  logPrayer,
  markAsQadha,
  clearState
} = usePrayer();
```

### API Service: prayerApi.js

The prayer API service handles all HTTP requests:

```typescript
// Log a prayer
await logPrayer(date, prayerName, time, note);

// Mark as qadha
await markPrayerAsQadha(date, prayerName, reason);

// Get today's log
await getTodayPrayerLog();

// Get statistics
await getPrayerStats();
```

## Database Schema

### PrayerLog Model

```javascript
{
  userId: ObjectId,
  date: Date,
  prayers: {
    fajr: {
      completed: Boolean,
      qadha: Boolean,
      time: String,
      note: String
    },
    dhuhr: { ... },
    asr: { ... },
    maghrib: { ... },
    isha: { ... }
  },
  streakCount: Number,
  totalCompleted: Number,
  totalQadha: Number,
  dailyGoal: Number,
  notes: String
}
```

## Features

### ✅ Completed Features
- [x] Log daily prayers (Fajr, Dhuhr, Asr, Maghrib, Isha)
- [x] Mark prayers as qadha (missed prayers)
- [x] Track prayer streaks
- [x] Calculate completion percentages
- [x] Get prayer statistics
- [x] View qadha prayers
- [x] Real-time updates
- [x] Error handling and loading states
- [x] Toast notifications
- [x] Responsive UI

### 🔄 Future Enhancements
- [ ] Prayer time notifications
- [ ] Prayer time calculations based on location
- [ ] Weekly/monthly reports
- [ ] Prayer reminders
- [ ] Export prayer data
- [ ] Prayer community features

## Usage Examples

### Logging a Prayer
```typescript
const { logPrayer } = usePrayer();

const handleLogPrayer = async () => {
  try {
    await logPrayer(
      new Date().toISOString().split('T')[0],
      'fajr',
      new Date().toLocaleTimeString()
    );
    toast({ title: "Success", description: "Prayer logged!" });
  } catch (error) {
    console.error("Error logging prayer:", error);
  }
};
```

### Marking as Qadha
```typescript
const { markAsQadha } = usePrayer();

const handleMarkQadha = async () => {
  try {
    await markAsQadha(
      new Date().toISOString().split('T')[0],
      'dhuhr',
      'Work meeting'
    );
    toast({ title: "Qadha Marked", description: "Prayer marked as qadha" });
  } catch (error) {
    console.error("Error marking qadha:", error);
  }
};
```

## Error Handling

The system includes comprehensive error handling:

1. **API Errors**: All API calls include try-catch blocks
2. **Validation**: Input validation on both frontend and backend
3. **User Feedback**: Toast notifications for success/error states
4. **Loading States**: Loading indicators during API calls
5. **Network Errors**: Graceful handling of network failures

## Security

- All endpoints require authentication
- JWT token validation
- Input sanitization
- Rate limiting (can be added)
- CORS configuration

## Performance

- Efficient database queries with proper indexing
- Redux state management for optimal re-renders
- Lazy loading of components
- Optimized API responses

## Testing

To test the prayer tracker:

1. Start the backend server: `cd backend && npm start`
2. Start the frontend: `cd frontend && npm run dev`
3. Navigate to the Prayer Tracker page
4. Test logging prayers and marking qadha
5. Verify statistics update in real-time

## Troubleshooting

### Common Issues

1. **Authentication Errors**: Ensure user is logged in and token is valid
2. **Network Errors**: Check if backend server is running on port 8000
3. **Database Errors**: Verify MongoDB connection
4. **CORS Errors**: Check CORS configuration in backend

### Debug Mode

Enable debug logging by setting `NODE_ENV=development` in the backend.

## Contributing

When contributing to the prayer tracker:

1. Follow the existing code structure
2. Add proper TypeScript types
3. Include error handling
4. Test all functionality
5. Update documentation

---

This prayer tracker system provides a comprehensive solution for Muslims to track their daily prayers, maintain streaks, and manage missed prayers (qadha) in a user-friendly interface. 