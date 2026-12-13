import { useEffect, useMemo, useRef, useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Image,
  TouchableOpacity,
  Animated,
  Pressable,
} from "react-native";
import { maskPhone, UserProfile } from "../api";
import { colors } from "../theme";

/** Fixed OTP records — one is randomly shown in the top notification after login */
export const OTP_CODES = ["3344", "9876", "3551", "6419"] as const;

type Props = {
  user: UserProfile;
  onVerified: () => void;
  onBack: () => void;
};

export default function VerifyScreen({ user, onVerified, onBack }: Props) {
  const expectedCode = useMemo(
    () => OTP_CODES[Math.floor(Math.random() * OTP_CODES.length)],
    []
  );

  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [bannerVisible, setBannerVisible] = useState(true);
  const slideY = useRef(new Animated.Value(-140)).current;

  useEffect(() => {
    Animated.spring(slideY, {
      toValue: 0,
      useNativeDriver: true,
      tension: 55,
      friction: 9,
    }).start();

    const hideTimer = setTimeout(() => {
      Animated.timing(slideY, {
        toValue: -140,
        duration: 280,
        useNativeDriver: true,
      }).start(() => setBannerVisible(false));
    }, 8000);

    return () => clearTimeout(hideTimer);
  }, [slideY]);

  function tryVerify(value: string) {
    if (value.length < 4) return;
    if (value === expectedCode) {
      setError("");
      onVerified();
      return;
    }
    setError("Invalid code. Check the Absher notification.");
  }

  function onChangeCode(value: string) {
    const cleaned = value.replace(/\D/g, "").slice(0, 4);
    setCode(cleaned);
    setError("");
    tryVerify(cleaned);
  }

  function submit() {
    if (code.length < 4) {
      setError("Enter the 4-digit code");
      return;
    }
    tryVerify(code);
  }

  function dismissBanner() {
    Animated.timing(slideY, {
      toValue: -140,
      duration: 220,
      useNativeDriver: true,
    }).start(() => setBannerVisible(false));
  }

  const digits = [0, 1, 2, 3].map((i) => code[i] || "");

  return (
    <View style={styles.container}>
      {bannerVisible ? (
        <Animated.View
          style={[styles.bannerWrap, { transform: [{ translateY: slideY }] }]}
        >
          <Pressable style={styles.banner} onPress={dismissBanner}>
            <View style={styles.bannerTop}>
              <Image
                source={require("../../assets/brand/absher-logo.jpg")}
                style={styles.bannerLogo}
                resizeMode="contain"
              />
              <Text style={styles.bannerApp}>Absher</Text>
              <Text style={styles.bannerNow}>now</Text>
            </View>
            <Text style={styles.bannerBody}>
              Confirmation code{" "}
              <Text style={styles.bannerCode}>{expectedCode}</Text> to access
              Absher platform
            </Text>
            <Text style={styles.bannerWarn}>
              Sharing the code exposes you to fraud
            </Text>
          </Pressable>
        </Animated.View>
      ) : null}

      <TouchableOpacity onPress={onBack} style={styles.backBtn}>
        <Text style={styles.backText}>‹ Back</Text>
      </TouchableOpacity>

      <Image
        source={require("../../assets/brand/absher-logo.jpg")}
        style={styles.logo}
        resizeMode="contain"
      />

      <Text style={styles.title}>Your Verification</Text>
      <Text style={styles.subtitle}>
        Please enter the code received on your mobile
      </Text>
      <Text style={styles.phone}>{maskPhone(user.phone)} Via SMS</Text>

      <View style={styles.otpRow}>
        {digits.map((digit, index) => (
          <View
            key={index}
            style={[
              styles.otpBox,
              index === code.length && code.length < 4
                ? styles.otpActive
                : null,
              digit ? styles.otpFilled : null,
            ]}
          >
            <Text style={styles.otpDigit}>{digit}</Text>
          </View>
        ))}
      </View>

      <TextInput
        style={styles.hiddenInput}
        value={code}
        onChangeText={onChangeCode}
        keyboardType="number-pad"
        maxLength={4}
        autoFocus
        caretHidden
      />

      {error ? <Text style={styles.error}>{error}</Text> : null}

      <TouchableOpacity style={styles.confirmBtn} onPress={submit}>
        <Text style={styles.confirmText}>Confirm</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F5",
    paddingHorizontal: 24,
    paddingTop: 56,
    alignItems: "center",
  },
  bannerWrap: {
    position: "absolute",
    top: 12,
    left: 12,
    right: 12,
    zIndex: 20,
  },
  banner: {
    backgroundColor: "#1C1C1E",
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 12,
    shadowColor: "#000",
    shadowOpacity: 0.35,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 8,
  },
  bannerTop: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 6,
  },
  bannerLogo: {
    width: 18,
    height: 18,
    borderRadius: 4,
    marginRight: 8,
  },
  bannerApp: {
    flex: 1,
    color: "#F3F4F6",
    fontWeight: "700",
    fontSize: 13,
  },
  bannerNow: {
    color: "#9CA3AF",
    fontSize: 12,
  },
  bannerBody: {
    color: "#F9FAFB",
    fontSize: 14,
    lineHeight: 20,
  },
  bannerCode: {
    fontWeight: "800",
    color: "#FFFFFF",
  },
  bannerWarn: {
    marginTop: 4,
    color: "#A1A1AA",
    fontSize: 12,
  },
  backBtn: {
    alignSelf: "flex-start",
    marginBottom: 12,
    marginTop: 56,
  },
  backText: {
    color: colors.green,
    fontSize: 16,
    fontWeight: "600",
  },
  logo: {
    width: 64,
    height: 64,
    marginBottom: 28,
  },
  title: {
    fontSize: 24,
    fontWeight: "800",
    color: colors.text,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: colors.textMuted,
    textAlign: "center",
  },
  phone: {
    marginTop: 8,
    fontSize: 14,
    fontWeight: "600",
    color: colors.text,
    marginBottom: 28,
  },
  otpRow: {
    flexDirection: "row",
    gap: 12,
  },
  otpBox: {
    width: 56,
    height: 56,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: "#D1D5DB",
    backgroundColor: colors.white,
    alignItems: "center",
    justifyContent: "center",
  },
  otpActive: {
    borderColor: colors.green,
  },
  otpFilled: {
    borderColor: colors.green,
  },
  otpDigit: {
    fontSize: 22,
    fontWeight: "700",
    color: colors.text,
  },
  hiddenInput: {
    position: "absolute",
    opacity: 0.02,
    height: 56,
    width: "80%",
    top: 320,
  },
  error: {
    marginTop: 14,
    color: colors.danger,
    fontSize: 13,
    textAlign: "center",
  },
  confirmBtn: {
    marginTop: 28,
    backgroundColor: colors.green,
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 48,
    alignSelf: "stretch",
    alignItems: "center",
  },
  confirmText: {
    color: colors.white,
    fontWeight: "700",
    fontSize: 16,
  },
});
