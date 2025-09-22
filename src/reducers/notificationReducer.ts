import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export interface Notification {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info' | 'warning';
  timeout?: number;
}

export interface NotificationState {
  notifications: Notification[];
}

const initialState: NotificationState = {
  notifications: [],
};

const notificationSlice = createSlice({
  name: "notification",
  initialState,
  reducers: {
    addNotification: (state, action: PayloadAction<Omit<Notification, 'id'>>) => {
      const newNotification = {
        ...action.payload,
        id: Date.now().toString(),
        timeout: action.payload.timeout || 5000, // Default 5 seconds
      };
      state.notifications.push(newNotification);
    },
    removeNotification: (state, action: PayloadAction<string>) => {
      state.notifications = state.notifications.filter(
        notification => notification.id !== action.payload
      );
    },
    clearAllNotifications: (state) => {
      state.notifications = [];
    },
    // For backward compatibility
    setMessage: (state, action: PayloadAction<string>) => {
      state.notifications.push({
        id: Date.now().toString(),
        message: action.payload,
        type: 'info',
        timeout: 3000,
      });
    },
    clearMessage: (state) => {
      state.notifications = [];
    },
  },
});

export const { 
  addNotification, 
  removeNotification, 
  clearAllNotifications,
  setMessage, 
  clearMessage 
} = notificationSlice.actions;
export default notificationSlice.reducer;
