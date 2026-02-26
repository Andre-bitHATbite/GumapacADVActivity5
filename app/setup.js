import * as ImagePicker from "expo-image-picker";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import {
    Alert,
    Image,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { updateUserProfile } from "../utils/storage";

export default function Setup() {
  const router = useRouter();
  const { email } = useLocalSearchParams();
  const { control, handleSubmit, formState: { errors } } = useForm();
  const [image, setImage] = useState(null);

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 1,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  const onSubmit = async (data) => {
    if (!image) {
      Alert.alert("Required", "Please select a profile photo");
      return;
    }

    try {
      const result = await updateUserProfile(email, {
        firstName: data.firstName,
        lastName: data.lastName,
        profilePhoto: image,
      });

      if (result.success) {
        Alert.alert("Success", "Profile completed! Welcome!");
        router.replace("/");
      } else {
        Alert.alert("Error", result.error || "Failed to update profile");
      }
    } catch (error) {
      Alert.alert("Error", error.message || "Something went wrong");
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* HEADER SECTION */}
        <View style={styles.headerSection}>
          <Text style={styles.appName}>Complete Profile</Text>
          <Text style={styles.subtitle}>Add your details to get started</Text>
        </View>

        {/* FORM CARD */}
        <View style={styles.card}>
          {/* PROFILE PHOTO SECTION */}
          <View style={styles.photoSection}>
            {image ? (
              <Image source={{ uri: image }} style={styles.profileImage} />
            ) : (
              <View style={styles.placeholderImage}>
                <Text style={styles.placeholderText}>📷</Text>
              </View>
            )}
          </View>

          <TouchableOpacity
            style={styles.photoPickerButton}
            onPress={pickImage}
          >
            <Text style={styles.photoPickerText}>
              {image ? "Change Photo" : "Add Profile Photo"}
            </Text>
          </TouchableOpacity>

          {/* FIRST NAME FIELD */}
          <View style={styles.fieldGroup}>
            <Text style={styles.label}>First Name</Text>
            <Controller
              control={control}
              name="firstName"
              rules={{ required: "First name is required" }}
              render={({ field: { onChange, value } }) => (
                <TextInput
                  style={[styles.input, errors.firstName && styles.inputError]}
                  placeholder="John"
                  placeholderTextColor="#b0b0b0"
                  value={value}
                  onChangeText={onChange}
                />
              )}
            />
            {errors.firstName && (
              <Text style={styles.errorText}>✕ {errors.firstName.message}</Text>
            )}
          </View>

          {/* LAST NAME FIELD */}
          <View style={styles.fieldGroup}>
            <Text style={styles.label}>Last Name</Text>
            <Controller
              control={control}
              name="lastName"
              rules={{ required: "Last name is required" }}
              render={({ field: { onChange, value } }) => (
                <TextInput
                  style={[styles.input, errors.lastName && styles.inputError]}
                  placeholder="Doe"
                  placeholderTextColor="#b0b0b0"
                  value={value}
                  onChangeText={onChange}
                />
              )}
            />
            {errors.lastName && (
              <Text style={styles.errorText}>✕ {errors.lastName.message}</Text>
            )}
          </View>

          {/* COMPLETE BUTTON */}
          <TouchableOpacity
            style={[styles.primaryButton, !image && styles.buttonDisabled]}
            onPress={handleSubmit(onSubmit)}
            disabled={!image}
          >
            <Text style={styles.primaryButtonText}>
              Complete Profile
            </Text>
          </TouchableOpacity>

          <Text style={styles.skipText}>You can update these later in settings</Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#eafaf6",
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: "center",
    paddingHorizontal: 20,
    paddingVertical: 40,
  },
  headerSection: {
    marginBottom: 40,
    alignItems: "center",
  },
  appName: {
    fontSize: 32,
    fontWeight: "800",
    color: "#0bb5a3",
    marginBottom: 8,
    letterSpacing: 0.5,
  },
  subtitle: {
    fontSize: 16,
    color: "#6b7280",
    fontWeight: "500",
  },
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 20,
    padding: 28,
    shadowColor: "#0bb5a3",
    shadowOpacity: 0.08,
    shadowRadius: 20,
    elevation: 8,
    marginBottom: 30,
  },
  photoSection: {
    alignItems: "center",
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
  placeholderText: {
    fontSize: 48,
  },
  photoPickerButton: {
    backgroundColor: "#e0f2f1",
    borderColor: "#0bb5a3",
    borderWidth: 2,
    padding: 12,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 28,
  },
  photoPickerText: {
    color: "#0bb5a3",
    fontWeight: "700",
    fontSize: 14,
    letterSpacing: 0.3,
  },
  fieldGroup: {
    marginBottom: 24,
  },
  label: {
    fontSize: 14,
    fontWeight: "700",
    color: "#1f2937",
    marginBottom: 10,
    textTransform: "capitalize",
    letterSpacing: 0.3,
  },
  input: {
    borderWidth: 1.5,
    borderColor: "#e5e7eb",
    backgroundColor: "#f9fafb",
    padding: 14,
    borderRadius: 12,
    fontSize: 16,
    color: "#1f2937",
    fontWeight: "500",
  },
  inputError: {
    borderColor: "#ff6b6b",
    backgroundColor: "#fff5f5",
  },
  errorText: {
    color: "#ff6b6b",
    fontSize: 13,
    fontWeight: "600",
    marginTop: 8,
    marginLeft: 2,
  },
  primaryButton: {
    backgroundColor: "#0bb5a3",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 8,
    shadowColor: "#0bb5a3",
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  primaryButtonText: {
    color: "#ffffff",
    fontWeight: "700",
    fontSize: 16,
    letterSpacing: 0.5,
  },
  buttonDisabled: {
    opacity: 0.5,
  },
  skipText: {
    fontSize: 12,
    color: "#9ca3af",
    textAlign: "center",
    marginTop: 16,
    fontWeight: "500",
  },
});