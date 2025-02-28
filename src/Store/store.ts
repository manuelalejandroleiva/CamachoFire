import { configureStore, ThunkAction, Action } from "@reduxjs/toolkit";
import UserSlice from './user.store'
import RouteSlice from './Route.store'
import RouteGeneral from './RouteAppsGeneral'
import InspeccionSlice from './Inspeccion.store'
import RouteInternalSlice from './IntenalRoute.store'
import CameraSlice from './Camera.store'
import ClienteStore from './Cliente.store'
import ClienteExtintor from './ClienteExtintor.store'





/**
 * Register all store module.
 */
export const store = configureStore({
  reducer: {
    UserSlice,
    RouteSlice,
    RouteGeneral,
    InspeccionSlice,
    RouteInternalSlice,
    CameraSlice,
    ClienteStore,
    ClienteExtintor
   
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