
import { 
    getAuth, 
    createUserWithEmailAndPassword, 
    signInWithEmailAndPassword, 
    signOut,
    onAuthStateChanged
} from "firebase/auth";

// A function to get the current authentication state
export const on_auth_state_changed = (callback) => {
    return onAuthStateChanged(getAuth(), callback);
};

// A function to handle user registration
export const register_user = async (email, password) => {
    try {
        const user_credential = await createUserWithEmailAndPassword(getAuth(), email, password);
        return { success: true, user: user_credential.user };
    } catch (error) {
        return { success: false, error: error.message };
    }
};

// A function to handle user login
export const login_user = async (email, password) => {
    try {
        const user_credential = await signInWithEmailAndPassword(getAuth(), email, password);
        return { success: true, user: user_credential.user };
    } catch (error) {
        return { success: false, error: error.message };
    }
};

// A function to handle user logout
export const logout_user = async () => {
    try {
        await signOut(getAuth());
        return { success: true };
    } catch (error) {
        return { success: false, error: error.message };
    }
};

// A helper function to get the current user's ID token
export const get_id_token = async () => {
    const user = getAuth().currentUser;
    if (user) {
        return await user.getIdToken();
    }
    return null;
};
