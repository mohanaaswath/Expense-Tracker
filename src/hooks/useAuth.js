import { useCallback, useEffect, useState } from "react";
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut as firebaseSignOut,
  updateProfile,
} from "firebase/auth";
import { auth } from "../utils/firebase";

const getAuthErrorMessage = (error) => {
  if (
    error?.code === "auth/configuration-not-found" ||
    error?.code === "auth/operation-not-allowed"
  ) {
    return "Email/Password sign-in is not enabled for this Firebase project. In Firebase Console, open Authentication → Sign-in method, enable Email/Password, and save. Also confirm the web app config belongs to this project.";
  }

  if (error?.code === "auth/network-request-failed") {
    return "Unable to reach Firebase. Check your connection and Firebase project configuration.";
  }

  return error?.message || "Authentication failed. Please try again.";
};

export const useAuth = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(
      auth,
      (nextUser) => {
        setUser(nextUser);
        setLoading(false);
      },
      (authError) => {
        setError(getAuthErrorMessage(authError));
        setLoading(false);
      },
    );

    return unsubscribe;
  }, []);

  const signIn = useCallback(async ({ email, password }) => {
    setError(null);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      return { success: true };
    } catch (authError) {
      const message = getAuthErrorMessage(authError);
      setError(message);
      return { success: false, error: message };
    }
  }, []);

  const signUp = useCallback(async ({ email, password, fullName }) => {
    setError(null);
    try {
      const credential = await createUserWithEmailAndPassword(
        auth,
        email,
        password,
      );
      await updateProfile(credential.user, { displayName: fullName.trim() });
      return {
        success: true,
        message: `Welcome, ${fullName.trim()}! Your account has been created.`,
      };
    } catch (authError) {
      const message = getAuthErrorMessage(authError);
      setError(message);
      return { success: false, error: message };
    }
  }, []);

  const signOut = useCallback(async () => {
    setError(null);
    try {
      await firebaseSignOut(auth);
      return { success: true };
    } catch (authError) {
      const message = getAuthErrorMessage(authError);
      setError(message);
      return { success: false, error: message };
    }
  }, []);

  return { user, loading, error, signIn, signUp, signOut };
};
