import React, { useEffect, useState } from 'react';
import { AuthContext } from './AuthContext';
import { 
  createUserWithEmailAndPassword, 
  onAuthStateChanged, 
  signInWithEmailAndPassword, 
  signOut, 
  signInWithPopup, 
  updateProfile, 
  GoogleAuthProvider 
} from 'firebase/auth';
import { auth } from '../../firebase/firebase.init';

import axios from 'axios'; 
const googleProvider = new GoogleAuthProvider();

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Function to save user to backend
  const saveUserToBackend = async (user) => {
    try {
      // Adjust the URL to your backend API
      await axios.put('https://app-orbit-server-pi.vercel.app/users', {
        email: user.email,
        name: user.displayName || 'No Name',
        photoURL: user.photoURL || '',
        role: 'user', // ✅ Default role
      });
    } catch (error) {
      console.error('Failed to save user to backend:', error);
    }
  };

  // Observe user
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async currentUser => {
      setUser(currentUser);
      setLoading(false);

      // NEW: Send user info to backend after login/auth state change
      if (currentUser?.email) {
        await saveUserToBackend(currentUser);
      }
    });

    return () => unsubscribe();
  }, []);

  const createUser = (email, password) => {
    setLoading(true);
    return createUserWithEmailAndPassword(auth, email, password);
  };

  const login = (email, password) => {
    setLoading(true);
    return signInWithEmailAndPassword(auth, email, password);
  };

  const logout = () => {
    setLoading(true);
    return signOut(auth);
  };

  const googleLogin = () => {
    setLoading(true);
    return signInWithPopup(auth, googleProvider);
  };

  const updateUserProfile = (name, photoURL) => {
    return updateProfile(auth.currentUser, {
      displayName: name,
      photoURL: photoURL
    });
  };

  const authInfo = {
    user,
    loading,
    createUser,
    login,
    logout,
    googleLogin,
    updateUserProfile
  };

  return (
    <AuthContext.Provider value={authInfo}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
