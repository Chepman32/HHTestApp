import AsyncStorage from "@react-native-async-storage/async-storage";
import { makeAutoObservable, runInAction } from "mobx";
import { observer } from "mobx-react-lite";
import { ReactNode, createContext, useContext, useEffect, useState } from "react";

import { setApiAuthToken } from "../lib/api/client";
import { generateUuid } from "../utils/uuid";

const STORAGE_KEY = "mecenate.session.userId";

export class SessionStore {
  isHydrated = false;
  userId: string | null = null;

  constructor() {
    makeAutoObservable(this);
  }

  async hydrate() {
    try {
      const storedUserId = await AsyncStorage.getItem(STORAGE_KEY);
      const userId = storedUserId ?? generateUuid();

      if (!storedUserId) {
        await AsyncStorage.setItem(STORAGE_KEY, userId);
      }

      runInAction(() => {
        this.userId = userId;
        this.isHydrated = true;
      });

      setApiAuthToken(userId);
    } catch (error) {
      const userId = generateUuid();

      runInAction(() => {
        this.userId = userId;
        this.isHydrated = true;
      });

      setApiAuthToken(userId);

      console.warn("Failed to persist session user ID.", error);
    }
  }
}

const SessionStoreContext = createContext<SessionStore | null>(null);

type SessionStoreProviderProps = {
  children: ReactNode;
};

const SessionStoreProviderBase = ({ children }: SessionStoreProviderProps) => {
  const [store] = useState(() => new SessionStore());

  useEffect(() => {
    void store.hydrate();
  }, [store]);

  return (
    <SessionStoreContext.Provider value={store}>
      {children}
    </SessionStoreContext.Provider>
  );
};

export const SessionStoreProvider = observer(SessionStoreProviderBase);

export function useSessionStore() {
  const store = useContext(SessionStoreContext);

  if (!store) {
    throw new Error("useSessionStore must be used within SessionStoreProvider");
  }

  return store;
}
