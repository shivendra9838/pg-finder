import React, { createContext, useContext, useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';

const AuthContext = createContext({})

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [userProfile, setUserProfile] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    // Get initial session - Use Promise chain
    supabase?.auth?.getSession()?.then(({ data: { session } }) => {
        if (session?.user) {
          setUser(session?.user)
          fetchUserProfile(session?.user?.id)
        }
        setLoading(false)
      })

    // Listen for auth changes - NEVER ASYNC callback
    const { data: { subscription } } = supabase?.auth?.onAuthStateChange(
      (event, session) => {
        if (session?.user) {
          setUser(session?.user)
          fetchUserProfile(session?.user?.id)  // Fire-and-forget, NO AWAIT
        } else {
          setUser(null)
          setUserProfile(null)
        }
        setLoading(false)
      }
    )

    return () => subscription?.unsubscribe()
  }, [])

  const fetchUserProfile = async (userId) => {
    try {
      const { data, error } = await supabase?.from('user_profiles')?.select('*')?.eq('id', userId)?.single()

      if (error) {
        console.error('Error fetching user profile:', error)
        return
      }

      setUserProfile(data)
    } catch (error) {
      console.error('Error in fetchUserProfile:', error)
    }
  }

  const signUp = async (email, password, userData = {}) => {
    try {
      setError(null)
      const { data, error } = await supabase?.auth?.signUp({
        email,
        password,
        options: {
          data: {
            full_name: userData?.full_name || '',
            role: userData?.role || 'student',
            phone: userData?.phone || '',
            university: userData?.university || ''
          }
        }
      })

      if (error) {
        setError(error?.message)
        return { user: null, error }
      }

      return { user: data?.user, error: null };
    } catch (error) {
      setError('Something went wrong during signup')
      return { user: null, error }
    }
  }

  const signIn = async (email, password) => {
    try {
      setError(null)
      const { data, error } = await supabase?.auth?.signInWithPassword({
        email,
        password
      })

      if (error) {
        if (error?.message?.includes('Failed to fetch') || 
            error?.message?.includes('AuthRetryableFetchError')) {
          setError('Cannot connect to authentication service. Your Supabase project may be paused or inactive. Please check your Supabase dashboard and resume your project if needed.')
          return { user: null, error }
        }
        setError(error?.message)
        return { user: null, error }
      }

      return { user: data?.user, error: null };
    } catch (error) {
      if (error?.message?.includes('Failed to fetch') || 
          error?.message?.includes('NetworkError')) {
        setError('Cannot connect to authentication service. Your Supabase project may be paused or deleted. Please visit your Supabase dashboard to check project status.')
        return { user: null, error }
      }
      setError('Something went wrong during signin')
      return { user: null, error }
    }
  }

  const signOut = async () => {
    try {
      setError(null)
      const { error } = await supabase?.auth?.signOut()
      if (error) {
        setError(error?.message)
      }
      return { error }
    } catch (error) {
      setError('Something went wrong during signout')
      return { error }
    }
  }

  const updateProfile = async (updates) => {
    try {
      setError(null)
      if (!user) return { error: 'No user logged in' }

      const { data, error } = await supabase?.from('user_profiles')?.update(updates)?.eq('id', user?.id)?.select()?.single()

      if (error) {
        setError(error?.message)
        return { data: null, error }
      }

      setUserProfile(data)
      return { data, error: null }
    } catch (error) {
      setError('Something went wrong updating profile')
      return { data: null, error }
    }
  }

  const resetPassword = async (email) => {
    try {
      setError(null)
      const { error } = await supabase?.auth?.resetPasswordForEmail(email)
      
      if (error) {
        setError(error?.message)
        return { error }
      }

      return { error: null }
    } catch (error) {
      setError('Something went wrong sending reset email')
      return { error }
    }
  }

  const updatePassword = async (password) => {
    try {
      setError(null)
      const { error } = await supabase?.auth?.updateUser({ password })
      
      if (error) {
        setError(error?.message)
        return { error }
      }

      return { error: null }
    } catch (error) {
      setError('Something went wrong updating password')
      return { error }
    }
  }

  const value = {
    user,
    userProfile,
    loading,
    error,
    signUp,
    signIn,
    signOut,
    updateProfile,
    resetPassword,
    updatePassword,
    clearError: () => setError(null)
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export default AuthProvider