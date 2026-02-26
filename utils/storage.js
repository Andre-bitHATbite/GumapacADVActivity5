import AsyncStorage from "@react-native-async-storage/async-storage";

const CURRENT_USER_KEY = "currentUser";

/**
 * Save user data to storage
 */
export const saveUser = async (userData) => {
  try {
    await AsyncStorage.setItem(CURRENT_USER_KEY, JSON.stringify(userData));
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

/**
 * Get current user from storage
 */
export const getCurrentUser = async () => {
  try {
    const user = await AsyncStorage.getItem(CURRENT_USER_KEY);
    return user ? JSON.parse(user) : null;
  } catch (error) {
    console.error("Error getting user:", error);
    return null;
  }
};

/**
 * Logout user by clearing storage
 */
export const logoutUser = async () => {
  try {
    await AsyncStorage.removeItem(CURRENT_USER_KEY);
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

/**
 * Clear all storage
 */
export const clearStorage = async () => {
  try {
    await AsyncStorage.clear();
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

/**
 * Authenticate a user by email and password
 */
export const loginUser = async (email, password) => {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return { success: false, error: "No user found" };
    }
    if (user.email === email && user.password === password) {
      return { success: true };
    }
    return { success: false, error: "Invalid credentials" };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

/**
 * Update the profile fields of the current user.
 * `email` is used to verify the correct user, and `updates` may
 * include firstName, lastName, profilePhoto, etc.
 */
export const updateUserProfile = async (email, updates) => {
  try {
    const user = await getCurrentUser();
    if (!user || user.email !== email) {
      return { success: false, error: "User not found" };
    }
    const updated = { ...user, ...updates };
    await AsyncStorage.setItem(CURRENT_USER_KEY, JSON.stringify(updated));
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
};
