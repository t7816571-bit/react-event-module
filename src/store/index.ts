import { configureStore } from "@reduxjs/toolkit";
import { persistReducer, persistStore } from "redux-persist";
import storageSession from "redux-persist/lib/storage/session";
import formReducer from "./formSlice";

const persistConfig = {
  key: "form",
  storage: storageSession, // sessionStorage
};

const persistedReducer = persistReducer(
  persistConfig,
  formReducer
);

export const store = configureStore({
  reducer: persistedReducer,
});

export const persistor = persistStore(store);
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
