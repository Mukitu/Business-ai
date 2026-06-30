import { create } from 'zustand';
import { supabase } from '../lib/supabase';
import type { User, Session } from '@supabase/supabase-js';

export interface Profile {
  id: string;
  userId: string;
  displayName?: string | null;
  avatarUrl?: string | null;
  languagePreference: string;
}

export interface Subscription {
  id: string;
  status: string; // 'active' | 'inactive' | 'pending' | 'expired' | 'cancelled'
  planId: string;
  amount: number;
  expiresAt?: string;
}

interface AuthState {
  user: User | null;
  session: Session | null;
  profile: Profile | null;
  subscription: Subscription | null;
  isLoading: boolean;
  error: string | null;
  isSandbox: boolean;
  
  // Actions
  initialize: () => Promise<void>;
  setUser: (user: User | null) => void;
  setSession: (session: Session | null) => void;
  setError: (error: string | null) => void;
  clearError: () => void;
  enterSandbox: (merchantName?: string) => void;
  
  // Methods
  signUp: (email: string, phone: string, businessName: string, industry: string) => Promise<void>;
  signIn: (email: string) => Promise<void>;
  signOut: () => Promise<void>;
  verifyOtp: (phone: string, token: string) => Promise<void>;
  updateProfile: (updates: Partial<Profile>) => Promise<void>;
  verifySubscription: () => Promise<boolean>;
}

export const useAuth = create<AuthState>((set, get) => ({
  user: null,
  session: null,
  profile: null,
  subscription: null,
  isLoading: true,
  error: null,
  isSandbox: false,

  initialize: async () => {
    set({ isLoading: true, error: null });

    const cachedSandboxUser = localStorage.getItem('sb_user');
    const cachedSandboxProfile = localStorage.getItem('sb_profile');
    const cachedSandboxSub = localStorage.getItem('sb_subscription');

    const isPlaceholder = !supabase || (typeof window !== 'undefined' && 
      (((import.meta as any).env?.VITE_SUPABASE_URL || '').includes('your-project') || 
       ((import.meta as any).env?.VITE_SUPABASE_URL || '') === ''));

    if (isPlaceholder) {
      console.log('Using placeholder Supabase URL. Activating Sandbox/Local Demo Mode.');
      set({ isSandbox: true });
      if (cachedSandboxUser && cachedSandboxProfile) {
        try {
          const user = JSON.parse(cachedSandboxUser);
          const profile = JSON.parse(cachedSandboxProfile);
          const subscription = cachedSandboxSub ? JSON.parse(cachedSandboxSub) : null;
          set({ user, profile, subscription });
        } catch (e) {
          console.error('Error parsing sandbox session:', e);
        }
      }
      set({ isLoading: false });
      return;
    }

    try {
      const { data: { session }, error: sessionError } = await supabase.auth.getSession();
      if (sessionError) throw sessionError;

      if (session) {
        set({ session, user: session.user, isSandbox: false });
        await get().verifySubscription();
      }
    } catch (err: any) {
      console.warn('Supabase getSession failed, booting fallback Sandbox Mode:', err.message);
      set({ isSandbox: true });
      if (cachedSandboxUser && cachedSandboxProfile) {
        try {
          const user = JSON.parse(cachedSandboxUser);
          const profile = JSON.parse(cachedSandboxProfile);
          const subscription = cachedSandboxSub ? JSON.parse(cachedSandboxSub) : null;
          set({ user, profile, subscription });
        } catch (e) {
          console.error('Error parsing fallback sandbox session:', e);
        }
      }
    } finally {
      set({ isLoading: false });
    }

    // Listen to Auth State Changes
    if (!isPlaceholder) {
      try {
        supabase.auth.onAuthStateChange(async (event, session) => {
          if (get().isSandbox) return;
          if (session) {
            set({ session, user: session.user });
            await get().verifySubscription();
          } else {
            set({ session: null, user: null, profile: null, subscription: null });
          }
        });
      } catch (e) {
        console.warn('Could not register Supabase auth state change listener:', e);
      }
    }
  },

  setUser: (user) => set({ user }),
  setSession: (session) => set({ session }),
  setError: (error) => set({ error }),
  clearError: () => set({ error: null }),

  enterSandbox: (merchantName = 'আল-মদিনা জেনারেল স্টোর') => {
    const mockUser = {
      id: 'sb-usr-demo',
      email: 'merchant@example.com',
      user_metadata: { phone: '01812345678', businessName: merchantName, industry: 'Retail' }
    } as any;
    const mockProfile: Profile = {
      id: mockUser.id,
      userId: mockUser.id,
      displayName: merchantName,
      languagePreference: 'bn',
      avatarUrl: null
    };
    const mockSub: Subscription = {
      id: 'sb-sub-active',
      status: 'active',
      planId: 'premium_daily',
      amount: 5,
      expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString()
    };

    localStorage.setItem('sb_user', JSON.stringify(mockUser));
    localStorage.setItem('sb_profile', JSON.stringify(mockProfile));
    localStorage.setItem('sb_subscription', JSON.stringify(mockSub));

    set({
      user: mockUser,
      profile: mockProfile,
      subscription: mockSub,
      isSandbox: true,
      error: null,
      isLoading: false
    });
  },

  signUp: async (email, phone, businessName, industry) => {
    set({ isLoading: true, error: null });

    if (get().isSandbox) {
      const mockUser = {
        id: 'sb-usr-' + Math.random().toString(36).substring(2, 11),
        email,
        user_metadata: { phone, businessName, industry }
      } as any;

      const mockProfile: Profile = {
        id: mockUser.id,
        userId: mockUser.id,
        displayName: businessName,
        languagePreference: 'bn',
        avatarUrl: null,
      };

      const mockSub: Subscription = {
        id: 'sb-sub-active',
        status: 'active',
        planId: 'premium_daily',
        amount: 5,
        expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString()
      };

      localStorage.setItem('sb_user', JSON.stringify(mockUser));
      localStorage.setItem('sb_profile', JSON.stringify(mockProfile));
      localStorage.setItem('sb_subscription', JSON.stringify(mockSub));

      set({ 
        user: mockUser, 
        profile: mockProfile, 
        subscription: mockSub,
        isLoading: false,
        isSandbox: true,
        error: null
      });
      return;
    }

    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        phone,
        password: 'TemporaryStrongPassword123!',
        options: {
          data: {
            phone,
            businessName,
            industry,
          }
        }
      });
      if (error) throw error;

      if (data.user) {
        const dummyProfile: Profile = {
          id: data.user.id,
          userId: data.user.id,
          displayName: businessName,
          languagePreference: 'bn',
          avatarUrl: null,
        };
        set({ user: data.user, profile: dummyProfile });
      }
    } catch (err: any) {
      if (err.message && (err.message.includes('Failed to fetch') || err.message.includes('network'))) {
        console.warn('Network issue during signup, auto-activating Sandbox Mode.');
        set({ isSandbox: true, isLoading: false });
        await get().signUp(email, phone, businessName, industry);
      } else {
        set({ error: err.message || 'Signup failed', isLoading: false });
        throw err;
      }
    } finally {
      set({ isLoading: false });
    }
  },

  signIn: async (email) => {
    set({ isLoading: true, error: null });

    if (get().isSandbox) {
      const cachedSandboxUser = localStorage.getItem('sb_user');
      const cachedSandboxProfile = localStorage.getItem('sb_profile');

      if (cachedSandboxUser && cachedSandboxProfile) {
        const user = JSON.parse(cachedSandboxUser);
        const profile = JSON.parse(cachedSandboxProfile);
        set({ user, profile, isLoading: false, error: null });
      } else {
        const mockUser = {
          id: 'sb-usr-' + Math.random().toString(36).substring(2, 11),
          email,
          user_metadata: { phone: '01700000000', businessName: 'Kamal Boutique', industry: 'Retail' }
        } as any;
        const mockProfile: Profile = {
          id: mockUser.id,
          userId: mockUser.id,
          displayName: 'Kamal Boutique',
          languagePreference: 'bn',
          avatarUrl: null
        };
        const mockSub: Subscription = {
          id: 'sb-sub-active',
          status: 'active',
          planId: 'premium_daily',
          amount: 5,
          expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString()
        };

        localStorage.setItem('sb_user', JSON.stringify(mockUser));
        localStorage.setItem('sb_profile', JSON.stringify(mockProfile));
        localStorage.setItem('sb_subscription', JSON.stringify(mockSub));

        set({ user: mockUser, profile: mockProfile, subscription: mockSub, isLoading: false, isSandbox: true, error: null });
      }
      return;
    }

    try {
      const { error } = await supabase.auth.signInWithOtp({
        email,
        options: {
          emailRedirectTo: window.location.origin,
        }
      });
      if (error) throw error;
    } catch (err: any) {
      if (err.message && (err.message.includes('Failed to fetch') || err.message.includes('network'))) {
        console.warn('Network issue during signin, auto-activating Sandbox Mode.');
        set({ isSandbox: true, isLoading: false });
        await get().signIn(email);
      } else {
        set({ error: err.message || 'OTP sending failed', isLoading: false });
        throw err;
      }
    } finally {
      set({ isLoading: false });
    }
  },

  signOut: async () => {
    set({ isLoading: true, error: null });

    if (get().isSandbox) {
      localStorage.removeItem('sb_user');
      localStorage.removeItem('sb_profile');
      localStorage.removeItem('sb_subscription');
      set({ user: null, session: null, profile: null, subscription: null, isSandbox: true, isLoading: false });
      return;
    }

    try {
      await supabase.auth.signOut();
    } catch (err: any) {
      console.warn('Supabase signOut failed:', err);
    } finally {
      set({ user: null, session: null, profile: null, subscription: null, isLoading: false });
    }
  },

  verifyOtp: async (phone, token) => {
    set({ isLoading: true, error: null });

    if (get().isSandbox) {
      set({ isLoading: false });
      return;
    }

    try {
      const { data, error } = await supabase.auth.verifyOtp({
        phone,
        token,
        type: 'sms',
      });
      if (error) throw error;
      if (data.session) {
        set({ session: data.session, user: data.session.user });
        await get().verifySubscription();
      }
    } catch (err: any) {
      set({ error: err.message || 'OTP verification failed', isLoading: false });
      throw err;
    } finally {
      set({ isLoading: false });
    }
  },

  updateProfile: async (updates) => {
    set({ isLoading: true, error: null });
    try {
      const currentProfile = get().profile;
      if (!currentProfile) throw new Error('No active profile loaded');

      const updated = { ...currentProfile, ...updates };
      set({ profile: updated });

      if (get().isSandbox) {
        localStorage.setItem('sb_profile', JSON.stringify(updated));
        set({ isLoading: false });
        return;
      }

      const { error } = await (supabase
        .from('profiles') as any)
        .upsert({
          user_id: currentProfile.userId,
          display_name: updated.displayName,
          avatar_url: updated.avatarUrl,
          language_preference: updated.languagePreference,
        });
      if (error) {
        console.warn('Profiles upsert warning:', error.message);
      }
    } catch (err: any) {
      set({ error: err.message || 'Profile update failed' });
    } finally {
      set({ isLoading: false });
    }
  },

  verifySubscription: async () => {
    const user = get().user;
    if (!user) return false;

    if (get().isSandbox) {
      const cachedSandboxSub = localStorage.getItem('sb_subscription');
      if (cachedSandboxSub) {
        try {
          set({ subscription: JSON.parse(cachedSandboxSub) });
          return true;
        } catch (e) {
          console.error(e);
        }
      }
      const mockSub: Subscription = {
        id: 'sb-sub-active',
        status: 'active',
        planId: 'premium_daily',
        amount: 5,
        expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString()
      };
      localStorage.setItem('sb_subscription', JSON.stringify(mockSub));
      set({ subscription: mockSub });
      return true;
    }

    try {
      const { data, error } = await (supabase
        .from('subscriptions') as any)
        .select('*')
        .eq('user_id', user.id)
        .eq('status', 'active')
        .maybeSingle();

      if (error) {
        console.warn('Subscription fetch warning:', error.message);
      }

      if (data) {
        const sub: Subscription = {
          id: data.id,
          status: data.status,
          planId: data.plan_id,
          amount: data.amount,
          expiresAt: data.expires_at,
        };
        set({ subscription: sub });
        return true;
      } else {
        set({ subscription: null });
        return false;
      }
    } catch {
      set({ subscription: null });
      return false;
    }
  },
}));
