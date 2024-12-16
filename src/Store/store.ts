import { configureStore, ThunkAction, Action } from "@reduxjs/toolkit";
import UserSlice from './user.store'





/**
 * Register all store module.
 */
export const store = configureStore({
  reducer: {
    UserSlice
   
  },
  
});

//Export Types
export type AppDispatch = typeof store.dispatch;

export type RootState = ReturnType<typeof store.getState>;

export type AppThunk<ReturnType = void> = ThunkAction<
  ReturnType,
  RootState,
  unknown,
  Action<string>
>;