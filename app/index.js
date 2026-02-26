import { useFocusEffect, useRouter } from "expo-router";
import { useCallback, useState } from "react";
import {
    Alert,
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { getCurrentUser, logoutUser } from "../utils/storage";

export default function HomeScreen() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Load user data when screen is focused
  useFocusEffect(
    useCallback(() => {
      const loadUser = async () => {
        const currentUser = await getCurrentUser();
        if (!currentUser) {
          router.replace("/login");
        } else {
          setUser(currentUser);
        }
        setLoading(false);
      };
      loadUser();
    }, [])
  );

  const handleLogout = async () => {
    const result = await logoutUser();
    if (result.success) {
      setUser(null);
      router.replace("/login");
    } else {
      Alert.alert("Error", result.error);
    }
  };

  if (loading) {
    return (
      <View style={styles.container}>
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>✨</Text>
          <Text style={styles.loadingLabel}>Loading your profile...</Text>
        </View>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* HEADER */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>
            Welcome, {user?.firstName || "User"}! 👋
          </Text>
          <Text style={styles.timestamp}>{new Date().toLocaleDateString()}</Text>
        </View>

        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>

      {/* PROFILE CARD SECTION */}
      <View style={styles.profileCard}>
        {/* PROFILE IMAGE */}
        <View style={styles.profileImageContainer}>
          {user?.profilePhoto ? (
            <Image
              source={{ uri: user.profilePhoto }}
              style={styles.profileImage}
            />
          ) : (
            <View style={styles.placeholderImage}>
              <Text style={styles.placeholderEmoji}>👤</Text>
            </View>
          )}
        </View>

        {/* PROFILE NAME */}
        <Text style={styles.profileName}>
          {user?.firstName} {user?.lastName}
        </Text>
        <Text style={styles.profileEmail}>{user?.email}</Text>
      </View>

      {/* INFORMATION GRID */}
      {user && (
        <View style={styles.infoSection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Profile Details</Text>
            <View style={styles.sectionBadge}>
              <Text style={styles.badgeText}>✓</Text>
            </View>
          </View>

          {/* INFO CARDS GRID */}
          <View style={styles.infoGrid}>
            <View style={[styles.infoCard, styles.infoCardFirst]}>
              <Text style={styles.infoLabel}>First Name</Text>
              <Text style={styles.infoValue}>{user.firstName || "—"}</Text>
            </View>

            <View style={styles.infoCard}>
              <Text style={styles.infoLabel}>Last Name</Text>
              <Text style={styles.infoValue}>{user.lastName || "—"}</Text>
            </View>

            <View style={[styles.infoCard, styles.infoCardFull]}>
              <Text style={styles.infoLabel}>Email Address</Text>
              <Text style={styles.infoValueEmail}>{user.email}</Text>
            </View>
          </View>
        </View>
      )}


    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 20,
    backgroundColor: "#eafaf6",
  },

  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  loadingText: {
    fontSize: 48,
    marginBottom: 12,
  },

  loadingLabel: {
    fontSize: 16,
    color: "#0bb5a3",
    fontWeight: "600",
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 24,
    backgroundColor: "#ffffff",
    padding: 20,
    borderRadius: 16,
    shadowColor: "#0bb5a3",
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },

  greeting: {
    fontSize: 24,
    fontWeight: "800",
    color: "#0bb5a3",
    letterSpacing: 0.3,
  },

  timestamp: {
    fontSize: 12,
    color: "#9ca3af",
    fontWeight: "500",
    marginTop: 6,
  },

  logoutButton: {
    backgroundColor: "#fff0f1",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1.5,
    borderColor: "#ffded9",
  },

  logoutText: {
    color: "#ff6b6b",
    fontWeight: "700",
    fontSize: 13,
    letterSpacing: 0.3,
  },

  profileCard: {
    backgroundColor: "#ffffff",
    borderRadius: 20,
    padding: 28,
    alignItems: "center",
    shadowColor: "#0bb5a3",
    shadowOpacity: 0.1,
    shadowRadius: 16,
    elevation: 6,
    marginBottom: 28,
  },

  profileImageContainer: {
    marginBottom: 20,
  },

  profileImage: {
    width: 140,
    height: 140,
    borderRadius: 70,
    borderWidth: 3,
    borderColor: "#0bb5a3",
  },

  placeholderImage: {
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: "#f0f4f8",
    borderWidth: 2,
    borderColor: "#d1d5db",
    justifyContent: "center",
    alignItems: "center",
  },

  placeholderEmoji: {
    fontSize: 56,
  },

  profileName: {
    fontSize: 22,
    fontWeight: "800",
    color: "#1f2937",
    marginBottom: 6,
    letterSpacing: 0.3,
  },

  profileEmail: {
    fontSize: 14,
    color: "#6b7280",
    fontWeight: "500",
  },

  infoSection: {
    marginTop: 8,
    marginBottom: 40,
  },

  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: "#0bb5a3",
    letterSpacing: 0.3,
  },

  sectionBadge: {
    backgroundColor: "#d1fae5",
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
  },

  badgeText: {
    color: "#0bb5a3",
    fontWeight: "700",
    fontSize: 16,
  },

  infoGrid: {
    gap: 12,
  },

  infoCard: {
    backgroundColor: "#ffffff",
    padding: 16,
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: "#0bb5a3",
    shadowColor: "#0bb5a3",
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },

  infoCardFirst: {
    marginBottom: 4,
  },

  infoCardFull: {
    marginTop: 4,
  },

  infoLabel: {
    fontSize: 12,
    fontWeight: "700",
    color: "#9ca3af",
    textTransform: "uppercase",
    letterSpacing: 0.8,
    marginBottom: 6,
  },

  infoValue: {
    fontSize: 16,
    fontWeight: "700",
    color: "#1f2937",
    letterSpacing: 0.3,
  },

  infoValueEmail: {
    fontSize: 14,
    fontWeight: "600",
    color: "#0bb5a3",
    letterSpacing: 0.2,
  },

  footer: {
    alignItems: "center",
    paddingVertical: 20,
    borderTopWidth: 1,
    borderTopColor: "#d1d5db",
    marginTop: 20,
  },

  footerText: {
    fontSize: 12,
    color: "#9ca3af",
    fontWeight: "500",
    textAlign: "center",
  },
});