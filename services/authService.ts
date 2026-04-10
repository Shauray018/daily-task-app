import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
} from 'firebase/auth';
import { auth } from './firebase';
import { useAuthStore } from '../store/authStore';

export const registerUser = async (email: string, password: string) => {
  const { setError } = useAuthStore.getState();
  try {
    const cred = await createUserWithEmailAndPassword(auth, email, password);
    return cred.user;
  } catch (e: any) {
    setError(e.message);
    throw e;
  }
};

export const loginUser = async (email: string, password: string) => {
  const { setError } = useAuthStore.getState();
  try {
    const cred = await signInWithEmailAndPassword(auth, email, password);
    return cred.user;
  } catch (e: any) {
    setError(e.message);
    throw e;
  }
};

export const logoutUser = () => signOut(auth);

export const subscribeToAuthChanges = () => {
  const { setUser, setLoading } = useAuthStore.getState();
  return onAuthStateChanged(auth, (firebaseUser) => {
    if (firebaseUser) {
      setUser({
        uid: firebaseUser.uid,
        email: firebaseUser.email,
        displayName: firebaseUser.displayName,
      });
    } else {
      setUser(null);
    }
    setLoading(false);
  });
};