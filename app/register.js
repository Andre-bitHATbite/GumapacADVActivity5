import { useRouter } from "expo-router";
import { Controller, useForm } from "react-hook-form";
import {
    Alert,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { saveUser } from "../utils/storage";

export default function RegisterScreen() {
  const router = useRouter();
  const { control, handleSubmit, watch, formState: { errors, isSubmitting } } = useForm();

  const password = watch("password");

  const onRegister = async (data) => {
    try {
      const result = await saveUser({
        email: data.email,
        password: data.password,
        firstName: "",
        lastName: "",
        profilePhoto: null,
      });

      if (result.success) {
        Alert.alert("Success", "Account created! Please complete your profile.");
        router.push({
          pathname: "/setup",
          params: { email: data.email },
        });
      } else {
        Alert.alert("Error", result.error || "Failed to create account");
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
          <Text style={styles.appName}>Create Account</Text>
          <Text style={styles.subtitle}>Join us to get started</Text>
        </View>

        {/* FORM CARD */}
        <View style={styles.card}>
          {/* EMAIL FIELD */}
          <View style={styles.fieldGroup}>
            <Text style={styles.label}>Email Address</Text>
            <Controller
              control={control}
              name="email"
              rules={{
                required: "Email is required",
                pattern: {
                  value: /^\S+@\S+$/i,
                  message: "Please enter a valid email",
                },
              }}
              render={({ field: { onChange, value } }) => (
                <TextInput
                  style={[styles.input, errors.email && styles.inputError]}
                  placeholder="name@example.com"
                  placeholderTextColor="#b0b0b0"
                  value={value}
                  onChangeText={onChange}
                  keyboardType="email-address"
                  editable={!isSubmitting}
                />
              )}
            />
            {errors.email && (
              <Text style={styles.errorText}>✕ {errors.email.message}</Text>
            )}
          </View>

          {/* PASSWORD FIELD */}
          <View style={styles.fieldGroup}>
            <Text style={styles.label}>Password</Text>
            <Controller
              control={control}
              name="password"
              rules={{
                required: "Password is required",
                minLength: {
                  value: 6,
                  message: "Password must be at least 6 characters",
                },
              }}
              render={({ field: { onChange, value } }) => (
                <TextInput
                  style={[styles.input, errors.password && styles.inputError]}
                  placeholder="••••••••"
                  placeholderTextColor="#b0b0b0"
                  secureTextEntry
                  value={value}
                  onChangeText={onChange}
                  editable={!isSubmitting}
                />
              )}
            />
            {errors.password && (
              <Text style={styles.errorText}>✕ {errors.password.message}</Text>
            )}
          </View>

          {/* CONFIRM PASSWORD FIELD */}
          <View style={styles.fieldGroup}>
            <Text style={styles.label}>Confirm Password</Text>
            <Controller
              control={control}
              name="confirmPassword"
              rules={{
                required: "Please confirm your password",
                validate: value => value === password || "Passwords do not match",
              }}
              render={({ field: { onChange, value } }) => (
                <TextInput
                  style={[styles.input, errors.confirmPassword && styles.inputError]}
                  placeholder="••••••••"
                  placeholderTextColor="#b0b0b0"
                  secureTextEntry
                  value={value}
                  onChangeText={onChange}
                  editable={!isSubmitting}
                />
              )}
            />
            {errors.confirmPassword && (
              <Text style={styles.errorText}>✕ {errors.confirmPassword.message}</Text>
            )}
          </View>

          {/* REGISTER BUTTON */}
          <TouchableOpacity
            style={[styles.primaryButton, isSubmitting && styles.buttonDisabled]}
            onPress={handleSubmit(onRegister)}
            disabled={isSubmitting}
          >
            <Text style={styles.primaryButtonText}>
              {isSubmitting ? "Creating account..." : "Create Account"}
            </Text>
          </TouchableOpacity>

          {/* TERMS & CONDITIONS */}
          <Text style={styles.termsText}>
            By creating an account, you agree to our Terms & Conditions
          </Text>

          {/* BACK TO LOGIN */}
          <TouchableOpacity
            onPress={() => router.back()}
            disabled={isSubmitting}
          >
            <Text style={styles.backText}>Already have an account? Sign in</Text>
          </TouchableOpacity>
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
    paddingVertical: 30,
  },
  headerSection: {
    marginBottom: 24,
    alignItems: "center",
  },
  appName: {
    fontSize: 26,
    fontWeight: "800",
    color: "#0bb5a3",
    marginBottom: 6,
    letterSpacing: 0.5,
  },
  subtitle: {
    fontSize: 14,
    color: "#6b7280",
    fontWeight: "500",
  },
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 16,
    padding: 20,
    shadowColor: "#0bb5a3",
    shadowOpacity: 0.08,
    shadowRadius: 20,
    elevation: 8,
    marginBottom: 20,
  },
  fieldGroup: {
    marginBottom: 18,
  },
  label: {
    fontSize: 13,
    fontWeight: "700",
    color: "#1f2937",
    marginBottom: 8,
    textTransform: "capitalize",
    letterSpacing: 0.3,
  },
  input: {
    borderWidth: 1.5,
    borderColor: "#e5e7eb",
    backgroundColor: "#f9fafb",
    padding: 12,
    borderRadius: 10,
    fontSize: 15,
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
    padding: 13,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 6,
    shadowColor: "#0bb5a3",
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  primaryButtonText: {
    color: "#ffffff",
    fontWeight: "700",
    fontSize: 15,
    letterSpacing: 0.5,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  termsText: {
    fontSize: 11,
    color: "#9ca3af",
    textAlign: "center",
    marginTop: 12,
    fontWeight: "500",
    lineHeight: 16,
  },
  backText: {
    fontSize: 13,
    color: "#0bb5a3",
    fontWeight: "700",
    textAlign: "center",
    marginTop: 15,
    textDecorationLine: "underline",
  },
});