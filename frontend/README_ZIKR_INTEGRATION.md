# Zikr Counter API Integration with Redux

## Overview
This document describes the integration of the zikr counter API with Redux state management in the frontend application.

## Architecture

### 1. API Layer (`src/services/zikrApi.js`)
- **Base URL**: `http://localhost:8000/api/zikr`
- **Authentication**: JWT token via Authorization header
- **Error Handling**: Automatic token refresh and error logging
- **Endpoints**:
  - `GET /get` - Fetch all zikrs
  - `POST /add` - Add new zikr
  - `PUT /increment/:id` - Increment zikr count
  - `PUT /decrement/:id` - Decrement zikr count
  - `PUT /reset/:id` - Reset zikr count
  - `PUT /save/:id` - Save zikr session
  - `DELETE /delete/:id` - Delete zikr
  - `GET /total/today` - Get total today

### 2. Redux Store Structure

#### Zikr Slice (`src/store/slices/zikrSlice.ts`)
```typescript
interface ZikrState {
  zikrs: Zikr[];
  totalToday: number;
  loading: boolean;
  error: string | null;
  searchTerm: string;
}
```

#### Auth Slice (`src/store/slices/authSlice.ts`)
```typescript
interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;
}
```

### 3. Components

#### DhikrCounter Component
- **Location**: `src/components/DhikrCounter.tsx`
- **Features**:
  - Real-time zikr counting
  - Add new zikrs
  - Search functionality
  - Progress tracking
  - Session saving
  - Delete zikrs
  - Error handling with auto-dismiss

#### ProtectedRoute Component
- **Location**: `src/components/ProtectedRoute.tsx`
- **Features**:
  - Authentication check
  - Loading states
  - Automatic redirect to login

#### Header Component
- **Location**: `src/components/Header.tsx`
- **Features**:
  - User information display
  - Logout functionality
  - Real-time clock

## Usage

### 1. Starting the Application
```bash
# Backend (Port 8000)
cd backend
npm start

# Frontend (Port 5173)
cd frontend
npm run dev
```

### 2. Authentication Flow
1. User visits `/login`
2. Enters credentials
3. JWT token stored in localStorage
4. Automatic API authentication via axios interceptors
5. Protected routes accessible

### 3. Zikr Operations
- **Add Zikr**: Enter name and click "Add"
- **Increment**: Click "+" button or counter circle
- **Decrement**: Click "-" button
- **Reset**: Click "Reset" button
- **Save**: Click "Save" to store current count
- **Delete**: Click trash icon
- **Search**: Use search input to filter zikrs

## Key Features

### Error Handling
- Automatic error display with 5-second auto-dismiss
- Network error handling
- Authentication error handling
- Input validation

### Loading States
- Button disabled states during API calls
- Loading indicators
- Skeleton loading for initial data fetch

### Real-time Updates
- Optimistic UI updates
- Automatic state synchronization
- Real-time total calculation

### Security
- JWT token authentication
- Automatic token refresh
- Protected routes
- User-specific data isolation

## File Structure
```
frontend/src/
├── components/
│   ├── DhikrCounter.tsx      # Main zikr counter component
│   ├── ProtectedRoute.tsx    # Route protection
│   ├── Header.tsx           # Header with user info
│   └── LoginForm.tsx        # Login form
├── services/
│   ├── zikrApi.js          # Zikr API service
│   └── api.js              # Auth API service
├── store/
│   ├── index.ts            # Redux store configuration
│   ├── hooks.ts            # Typed Redux hooks
│   └── slices/
│       ├── zikrSlice.ts    # Zikr state management
│       └── authSlice.ts    # Auth state management
└── hooks/
    └── useAuth.ts          # Authentication hook
```

## API Integration Points

### Backend Endpoints
All endpoints require authentication via JWT token in Authorization header:
```
Authorization: Bearer <token>
```

### Frontend State Management
- **Zikr State**: Managed by Redux Toolkit with async thunks
- **Auth State**: JWT token and user info persistence
- **UI State**: Loading, error, and search states

## Testing
1. Start both backend and frontend servers
2. Navigate to `/login`
3. Create account or login
4. Navigate to `/dhikr`
5. Test all CRUD operations
6. Verify real-time updates
7. Test error scenarios

## Troubleshooting

### Common Issues
1. **CORS Errors**: Ensure backend CORS is configured
2. **Authentication Errors**: Check JWT token in localStorage
3. **API Errors**: Verify backend server is running on port 8000
4. **State Issues**: Check Redux DevTools for state debugging

### Debug Tools
- Redux DevTools for state inspection
- Browser DevTools for network requests
- Console logs for error tracking 