"use client";

import React, { useMemo, ReactNode } from 'react';
import { initializeFirebase } from '.';
import { FirebaseProvider } from './provider';

export const FirebaseClientProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const firebaseServices = useMemo(() => {
    if (typeof window !== "undefined") {
      return initializeFirebase();
    }
    return null;
  }, []);

  if (!firebaseServices) {
    return <>{children}</>;
  }

  const { app, auth, firestore } = firebaseServices;

  return (
    <FirebaseProvider app={app} auth={auth} firestore={firestore}>
      {children}
    </FirebaseProvider>
  );
};
