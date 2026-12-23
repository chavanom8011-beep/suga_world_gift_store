import { createContext, useContext, useEffect, useState } from 'react';
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
  signOut as firebaseSignOut,
} from 'firebase/auth';
import { auth, isFirebaseConfigured } from '../lib/firebase';
import { checkIsAdmin } from '../services/storeService';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isFirebaseConfigured || !auth) {
      setLoading(false);
      return;
    }

    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        const adminStatus = await checkIsAdmin(currentUser.uid);
        setIsAdmin(adminStatus);
      } else {
        setIsAdmin(false);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  async function loginWithEmail(email, password) {
    if (!auth) throw new Error('Firebase Authentication is not configured.');
    const cred = await signInWithEmailAndPassword(auth, email, password);
    const adminStatus = await checkIsAdmin(cred.user.uid);
    setIsAdmin(adminStatus);
    return { user: cred.user, isAdmin: adminStatus };
  }

  async function loginWithGoogle() {
    if (!auth) throw new Error('Firebase Authentication is not configured.');
    const provider = new GoogleAuthProvider();
    const cred = await signInWithPopup(auth, provider);
    const adminStatus = await checkIsAdmin(cred.user.uid);
    setIsAdmin(adminStatus);
    return { user: cred.user, isAdmin: adminStatus };
  }

  async function logout() {
    if (!auth) return;
    await firebaseSignOut(auth);
    setIsAdmin(false);
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isAdmin,
        loading,
        isFirebaseConfigured,
        loginWithEmail,
        loginWithGoogle,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
