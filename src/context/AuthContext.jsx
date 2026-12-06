import {
    createContext,
    useContext,
    useEffect,
    useState,
} from 'react';

// Services

import {
    registerUser,
    loginUser,
    logoutUser,
    subscribeToAuth,
    updateUserName,
    resetPassword,
} from '../services/authService';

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

    // Listen for authentication changes

    useEffect(() => {
        const unsubscribe = subscribeToAuth((currentUser) => {
            setUser(getUserData(currentUser));
            setLoading(false);
        });

        return unsubscribe;
    }, []);

    // Register

    async function register(name, email, password) {
        const registeredUser = await registerUser(
            name,
            email,
            password
        );

        setUser(getUserData(registeredUser));

        return registeredUser;
    }

    // Login

    async function login(email, password) {
        const loggedUser = await loginUser(email, password);

        setUser(getUserData(loggedUser));

        return loggedUser;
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
    }

    // Context values

    return (
        <AuthContext.Provider
            value={{
                user,
                loading,
                isAuthenticated: !!user,
                register,
                login,
                logout,
                updateName,
                forgotPassword,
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