import { configureStore } from '@reduxjs/toolkit';
import statsReducer from'../features/stats/statsSlice';
import userReducer from'../features/user/userSlice';

export const store = configureStore({
    reducer: {
        user: userReducer,
        stats: statsReducer
    }
});