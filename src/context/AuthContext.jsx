import {
    createContext,
    useContext,
    useEffect,
    useState,
    useRef
} from 'react';

import { Alert } from 'react-native';

// Services

import {
    registerUser,
    loginUser,
    logoutUser,
    subscribeToAuth,
    updateUserName,
    resetPassword,
} from '../services/authService';

import {
    isBiometricEnabled,
    authenticateBiometrics
} from '../services/biometricService';

// Create context

const AuthContext = createContext(null);

// User data

function getUserData(user) {
    if (!user) {
        return null;
    }

    return {
        uid: user.uid,
        displayName: user.displayName,
        email: user.email,
        photoURL: user.photoURL,
        emailVerified: user.emailVerified,
    };
}

// Authentication provider

export function AuthProvider({ children }) {

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Biometric state

    const [isLocked, setIsLocked] = useState(false);
    const [isAuthenticating, setIsAuthenticating] = useState(false);
    const [requiresPasswordLogin, setRequiresPasswordLogin] = useState(false);

    const authenticatingRef = useRef(false);

    // Listen for authentication changes

    useEffect(() => {

        let active = true;
        let initialSession = true;
        let sessionVersion = 0;

        const unsubscribe = subscribeToAuth(async (currentUser) => {

            const version = ++sessionVersion;
            const checkBiometrics = initialSession;

            initialSession = false;

            if (!currentUser) {
                if (active) {
                    setUser(null);
                    setIsLocked(false);
                    setLoading(false);
                }

                return;
            }

            try {
                const shouldLock = checkBiometrics
                    ? await isBiometricEnabled(currentUser.uid)
                    : false;

                if (!active || version !== sessionVersion) {
                    return;
                }

                if (checkBiometrics) {
                    setIsLocked(shouldLock);
                }

                setUser(getUserData(currentUser));

            } catch (error) {

                console.error('Biometric session error:', error);

                if (active && version === sessionVersion) {
                    setUser(getUserData(currentUser));
                    setIsLocked(true);
                }

            } finally {

                if (active && version === sessionVersion) {
                    setLoading(false);
                }
            }
        });

        return () => {
            active = false;
            unsubscribe();
        };

    }, []);

    // Register

    async function register(name, email, password) {
        const registeredUser = await registerUser(
            name,
            email,
            password
        );

        setUser(getUserData(registeredUser));
        setIsLocked(false);
        setRequiresPasswordLogin(false);

        return registeredUser;
    }

    // Login

    async function login(email, password) {
        const loggedUser = await loginUser(email, password);

        setUser(getUserData(loggedUser));
        setIsLocked(false);
        setRequiresPasswordLogin(false);

        return loggedUser;
    }

    // Biometric unlock

    async function unlockWithBiometrics() {

        if (!user || !isLocked || authenticatingRef.current) {
            return false;
        }

        authenticatingRef.current = true;
        setIsAuthenticating(true);

        try {

            const enabled = await isBiometricEnabled(user.uid);

            if (!enabled) {
                Alert.alert(
                    'Biometrics unavailable',
                    'Please log in with your password.'
                );

                return false;
            }

            const success = await authenticateBiometrics();

            if (success) {
                setIsLocked(false);
            }

            return success;

        } catch (error) {

            Alert.alert(
                'Authentication failed',
                'Please try again or log in with your password.'
            );

            return false;

        } finally {

            authenticatingRef.current = false;
            setIsAuthenticating(false);
        }
    }

    // Use password instead of biometrics

    async function usePasswordLogin() {

        if (authenticatingRef.current) {
            return;
        }

        authenticatingRef.current = true;
        setIsAuthenticating(true);

        try {

            setRequiresPasswordLogin(true);

            await logoutUser();

            setUser(null);
            setIsLocked(false);

        } catch (error) {

            setRequiresPasswordLogin(false);

            Alert.alert(
                'Unable to continue',
                'Please try again.'
            );

        } finally {

            authenticatingRef.current = false;
            setIsAuthenticating(false);
        }
    }

    // Update user name

    async function updateName(name) {
        const updatedUser = await updateUserName(name);

        setUser(currentUser =>
            currentUser?.uid === updatedUser.uid
                ? getUserData(updatedUser)
                : currentUser
        );

        return updatedUser;
    }

    // Forgot password

    async function forgotPassword(email) {
        await resetPassword(email);
    }

    // Logout

    async function logout() {

        await logoutUser();

        setUser(null);
        setIsLocked(false);
        setRequiresPasswordLogin(false);
    }

    // Context values

    return (
        <AuthContext.Provider
            value={{
                user,
                loading,
                isAuthenticated: !!user && !isLocked,

                // Authentication

                register,
                login,
                logout,
                updateName,
                forgotPassword,

                // Biometrics

                isLocked,
                isAuthenticating,
                requiresPasswordLogin,
                unlockWithBiometrics,
                usePasswordLogin
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

// Custom hook

export function useAuth() {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error(
            'useAuth must be used within AuthProvider'
        );
    }

    return context;
}