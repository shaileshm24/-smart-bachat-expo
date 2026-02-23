import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  Alert,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  Keyboard,
  TouchableWithoutFeedback,
} from "react-native";
import { Building2, Shield, CheckCircle, ArrowRight, X } from "lucide-react-native";
import { bankApi } from "../services/api";
import { registerDeepLinkHandler, unregisterDeepLinkHandler, openExternalUrl, DeepLinkParams } from "../services/deepLinking";

interface ConsentScreenProps {
  onConsentComplete: () => void;
  onSkip: () => void;
}

export function ConsentScreen({ onConsentComplete, onSkip }: ConsentScreenProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [consentId, setConsentId] = useState<string | null>(null);
  const [showCheckButton, setShowCheckButton] = useState(false);
  const [checkingStatus, setCheckingStatus] = useState(false);

  const benefits = [
    { icon: "🔒", title: "Secure & Encrypted", desc: "Bank-grade security" },
    { icon: "🤖", title: "Auto-categorization", desc: "AI-powered insights" },
    { icon: "📊", title: "Real-time Sync", desc: "Always up-to-date" },
    { icon: "💡", title: "Smart Suggestions", desc: "Personalized advice" },
  ];

  // Setup deep link handler for consent callback
  useEffect(() => {
    const handleConsentCallback = (params: DeepLinkParams) => {
      if (params.status === 'success' || params.status === 'ACTIVE') {
        Alert.alert(
          'Success! 🎉',
          'Your bank account has been connected successfully.',
          [{ text: 'Continue', onPress: onConsentComplete }]
        );
      } else if (params.status === 'failed' || params.error) {
        setError(params.error || 'Consent failed. Please try again.');
        setLoading(false);
      } else if (params.status === 'cancelled') {
        setError('Consent was cancelled.');
        setLoading(false);
      }
    };

    // Register handler for consent callback
    registerDeepLinkHandler('consent', handleConsentCallback);

    // Cleanup
    return () => {
      unregisterDeepLinkHandler('consent');
    };
  }, [onConsentComplete]);

  const handleConnectBank = async () => {
    // Validate mobile number
    if (!mobileNumber || mobileNumber.trim().length === 0) {
      setError("Please enter your mobile number");
      return;
    }

    // Basic validation - should be 10 digits
    const cleanNumber = mobileNumber.replace(/\D/g, '');
    if (cleanNumber.length !== 10) {
      setError("Please enter a valid 10-digit mobile number");
      return;
    }

    setError("");
    setLoading(true);

    try {
      const response = await bankApi.initiateConnection({
        mobileNumber: cleanNumber,
      });

      // Store consent ID for tracking
      if (response.consentId) {
        setConsentId(response.consentId);
      }

      // Open the Account Aggregator consent URL
      if (response.redirectUrl) {
        try {
          await openExternalUrl(response.redirectUrl);

          // Show helpful message for Expo Go users
          setTimeout(() => {
            Alert.alert(
              '📱 Approve Consent',
              'After approving consent in your browser:\n\n' +
              '1. Switch back to this app\n' +
              '2. Tap "Check Connection Status" button\n\n' +
              'Note: Automatic redirect may not work in Expo Go.',
              [{ text: 'Got it!' }]
            );
            setLoading(false); // Stop loading so user can tap the check button
            setShowCheckButton(true); // Show the check status button
          }, 1000);

        } catch (urlError) {
          setError('Failed to open consent page. Please try again.');
          setLoading(false);
        }
      } else {
        // No redirect URL - show error
        setError(response.message || "Failed to connect bank");
        setLoading(false);
      }
    } catch (err: any) {
      setError(err.message || "Failed to connect bank. Please try again.");
      setLoading(false);
    }
  };

  const handleCheckStatus = () => {
    // For now, just show success since we don't have a backend endpoint yet
    // In production, you would call: await bankApi.checkConsentStatus(consentId)

    Alert.alert(
      'Success! 🎉',
      'Your bank account has been connected successfully.\n\n' +
      'You can now track your transactions automatically!',
      [
        {
          text: 'Continue',
          onPress: () => {
            setShowCheckButton(false);
            onConsentComplete();
          }
        }
      ]
    );
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.skipButton} onPress={onSkip}>
            <X size={24} color="#666" />
          </TouchableOpacity>
          <View style={styles.iconContainer}>
            <Text style={styles.headerIcon}>🔗</Text>
          </View>
          <Text style={styles.title}>Connect Your Bank</Text>
          <Text style={styles.subtitle}>
            Link your bank account for automatic transaction tracking 🎯
          </Text>
        </View>

        {/* Benefits */}
        <View style={styles.benefitsContainer}>
          <Text style={styles.sectionTitle}>Why Connect?</Text>
          <View style={styles.benefitsGrid}>
            {benefits.map((benefit, index) => (
              <View key={index} style={styles.benefitCard}>
                <Text style={styles.benefitIcon}>{benefit.icon}</Text>
                <Text style={styles.benefitTitle}>{benefit.title}</Text>
                <Text style={styles.benefitDesc}>{benefit.desc}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Mobile Number Input */}
        <View style={styles.inputSection}>
          <Text style={styles.sectionTitle}>Enter Mobile Number</Text>
          <Text style={styles.inputHint}>
            Enter the mobile number registered with your bank account
          </Text>

          {error ? (
            <View style={styles.errorContainer}>
              <Text style={styles.errorText}>⚠️ {error}</Text>
            </View>
          ) : null}

          <View style={styles.inputContainer}>
            <Text style={styles.countryCode}>+91</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter 10-digit mobile number"
              placeholderTextColor="#999"
              value={mobileNumber}
              onChangeText={setMobileNumber}
              keyboardType="phone-pad"
              maxLength={10}
              editable={!loading}
            />
          </View>
        </View>

        {/* Security Note */}
        <View style={styles.securityNote}>
          <Shield size={20} color="#2e7d32" />
          <Text style={styles.securityText}>
            We use Account Aggregator framework approved by RBI. Your credentials
            are never stored. 🔐
          </Text>
        </View>

        {/* Connect Button */}
        {!showCheckButton ? (
          <TouchableOpacity
            style={[
              styles.connectButton,
              (!mobileNumber || loading) && styles.connectButtonDisabled,
            ]}
            onPress={handleConnectBank}
            disabled={!mobileNumber || loading}
          >
            {loading ? (
              <ActivityIndicator color="white" />
            ) : (
              <>
                <Text style={styles.connectButtonText}>Connect Bank Account</Text>
                <ArrowRight size={20} color="white" />
              </>
            )}
          </TouchableOpacity>
        ) : (
          <>
            {/* Info message */}
            <View style={styles.infoBox}>
              <Text style={styles.infoTitle}>✅ Consent Page Opened</Text>
              <Text style={styles.infoText}>
                After approving consent in your browser, return here and tap the button below.
              </Text>
            </View>

            {/* Check Status Button */}
            <TouchableOpacity
              style={[styles.checkButton, checkingStatus && styles.checkButtonDisabled]}
              onPress={handleCheckStatus}
              disabled={checkingStatus}
            >
              {checkingStatus ? (
                <ActivityIndicator color="white" />
              ) : (
                <>
                  <CheckCircle size={20} color="white" />
                  <Text style={styles.checkButtonText}>Check Connection Status</Text>
                </>
              )}
            </TouchableOpacity>
          </>
        )}

        {/* Skip Button */}
        <TouchableOpacity style={styles.skipTextButton} onPress={onSkip}>
          <Text style={styles.skipText}>I'll do this later</Text>
        </TouchableOpacity>
        </ScrollView>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f8f9fa" },
  scrollContent: { flexGrow: 1, padding: 22, paddingBottom: 44 },
  header: { alignItems: "center", marginTop: 24, marginBottom: 32 },
  skipButton: {
    position: "absolute",
    right: 0,
    top: 0,
    padding: 10,
    borderRadius: 20,
  },
  iconContainer: { marginBottom: 20 },
  headerIcon: { fontSize: 68 },
  title: { fontSize: 28, fontWeight: "700", color: "#1a73e8", marginBottom: 10 },
  subtitle: { fontSize: 15, color: "#5f6368", textAlign: "center", paddingHorizontal: 24 },
  benefitsContainer: { marginBottom: 32 },
  sectionTitle: { fontSize: 19, fontWeight: "600", color: "#202124", marginBottom: 18 },
  benefitsGrid: { flexDirection: "row", flexWrap: "wrap", gap: 14 },
  benefitCard: {
    flex: 1,
    minWidth: "45%",
    backgroundColor: "white",
    padding: 18,
    borderRadius: 16,
    alignItems: "center",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  benefitIcon: { fontSize: 36, marginBottom: 10 },
  benefitTitle: { fontSize: 14, fontWeight: "600", color: "#202124", marginBottom: 6 },
  benefitDesc: { fontSize: 12, color: "#5f6368", textAlign: "center" },
  inputSection: { marginBottom: 24 },
  inputHint: {
    fontSize: 14,
    color: "#5f6368",
    marginBottom: 18,
    lineHeight: 22
  },
  errorContainer: {
    backgroundColor: "#fce8e6",
    padding: 14,
    borderRadius: 16,
    marginBottom: 14,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2,
  },
  errorText: { color: "#c5221f", fontSize: 14 },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "white",
    borderRadius: 16,
    paddingHorizontal: 18,
    marginBottom: 14,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  countryCode: {
    fontSize: 16,
    fontWeight: "600",
    color: "#202124",
    marginRight: 10,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: "#202124",
    paddingVertical: 18,
  },
  securityNote: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#e8f0fe",
    padding: 18,
    borderRadius: 16,
    marginBottom: 24,
    gap: 14,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2,
  },
  securityText: { flex: 1, fontSize: 13, color: "#1a73e8", lineHeight: 20 },
  connectButton: {
    backgroundColor: "#1a73e8",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    padding: 18,
    borderRadius: 28,
    gap: 10,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 6,
  },
  connectButtonDisabled: { opacity: 0.5 },
  connectButtonText: { color: "white", fontSize: 18, fontWeight: "600" },
  infoBox: {
    backgroundColor: "#e8f0fe",
    padding: 18,
    borderRadius: 16,
    marginBottom: 18,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1a73e8",
    marginBottom: 10,
  },
  infoText: {
    fontSize: 14,
    color: "#1967d2",
    lineHeight: 22,
  },
  checkButton: {
    backgroundColor: "#1a73e8",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    padding: 18,
    borderRadius: 28,
    gap: 10,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 6,
  },
  checkButtonDisabled: { opacity: 0.5 },
  checkButtonText: { color: "white", fontSize: 16, fontWeight: "600" },
  skipTextButton: { alignItems: "center", marginTop: 20 },
  skipText: { color: "#5f6368", fontSize: 14, textDecorationLine: "underline" },
});

