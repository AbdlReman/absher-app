import { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Image,
  ScrollView,
  Pressable,
  BackHandler,
} from "react-native";
import { login, UserProfile } from "../api";
import { colors } from "../theme";
import AbsherIcon, { IconName } from "../components/AbsherIcon";
import { useLanguage } from "../i18n/LanguageContext";
import AuthRequestScreen from "./AuthRequestScreen";

type Props = {
  onCredentialsOk: (payload: { token: string; user: UserProfile }) => void;
};

type ServiceKey =
  | "manageDigitalIdentity"
  | "authenticationServices"
  | "digitalResidentCard"
  | "viewDigitalDocuments"
  | "civilAffairs"
  | "visitorsDigital"
  | "passportAppointments"
  | "activationSites";

/** Same order/icons as Absher MainActivity2 public services grid */
const PUBLIC_SERVICE_KEYS: { key: ServiceKey; icon: IconName }[] = [
  { key: "manageDigitalIdentity", icon: "user" },
  { key: "authenticationServices", icon: "fingerprint" },
  { key: "digitalResidentCard", icon: "idcard" },
  { key: "viewDigitalDocuments", icon: "qr" },
  { key: "civilAffairs", icon: "history" },
  { key: "visitorsDigital", icon: "visitors" },
  { key: "passportAppointments", icon: "kiosk" },
  { key: "passportAppointments", icon: "clock" },
  { key: "activationSites", icon: "locker" },
];

function BrandLogos({ large }: { large?: boolean }) {
  return (
    <Image
      source={require("../../assets/icons/logohrader.png")}
      style={large ? styles.brandHeaderLarge : styles.brandHeader}
      resizeMode="contain"
    />
  );
}

export default function LoginScreen({ onCredentialsOk }: Props) {
  const { t, isRTL, flipLayout } = useLanguage();
  const [step, setStep] = useState<"welcome" | "form" | "auth">("welcome");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [keepLoggedIn, setKeepLoggedIn] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [userFocused, setUserFocused] = useState(false);
  const [passFocused, setPassFocused] = useState(false);

  useEffect(() => {
    const sub = BackHandler.addEventListener("hardwareBackPress", () => {
      if (step === "auth" || step === "form") {
        setStep("welcome");
        return true;
      }
      return true;
    });
    return () => sub.remove();
  }, [step]);

  async function handleLogin() {
    setError("");
    if (!username.trim() || !password) {
      setError("Enter Username / ID Number and password");
      return;
    }

    setLoading(true);
    try {
      const result = await login(username.trim(), password);
      // Token is saved only after OTP verification in App.tsx
      onCredentialsOk(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed");
    } finally {
      setLoading(false);
    }
  }

  function openService(key: string) {
    if (key === "authenticationServices" || key === "activationSites") {
      setStep("auth");
    }
  }

  function ServiceCard({
    titleKey,
    icon,
  }: {
    titleKey: ServiceKey;
    icon: IconName;
  }) {
    const clickable =
      titleKey === "authenticationServices" || titleKey === "activationSites";
    return (
      <TouchableOpacity
        style={styles.card}
        activeOpacity={clickable ? 0.75 : 1}
        onPress={() => openService(titleKey)}
        disabled={!clickable}
      >
        <AbsherIcon name={icon} size={40} style={styles.cardIconImg} />
        <Text style={[styles.cardTitle, isRTL && styles.rtlText]}>
          {t(titleKey)}
        </Text>
      </TouchableOpacity>
    );
  }

  if (step === "auth") {
    return <AuthRequestScreen onBack={() => setStep("welcome")} />;
  }

  if (step === "welcome") {
    return (
      <View style={styles.container}>
        <ScrollView contentContainerStyle={styles.scroll}>
          <View style={styles.heroCard}>
            <View style={styles.topIcons}>
              <AbsherIcon name="bell" size={24} />
              <AbsherIcon name="settings" size={24} />
            </View>

            <BrandLogos large />
            <Text style={[styles.brandTitle, isRTL && styles.rtlText]}>
              {t("brandTitle")}
            </Text>

            <TouchableOpacity
              style={styles.loginBtn}
              onPress={() => setStep("form")}
              activeOpacity={0.85}
            >
              <Text style={styles.loginBtnText}>{t("login")}</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.section}>
            <View
              style={[
                styles.sectionHeader,
                flipLayout && { flexDirection: "row-reverse" },
              ]}
            >
              <Text style={styles.sectionTitle}>{t("publicServices")}</Text>
              <Text style={styles.seeAll}>{t("seeAll")}</Text>
            </View>

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.servicesScroll}
              decelerationRate="fast"
            >
              <View style={styles.servicesColumns}>
                {Array.from(
                  { length: Math.ceil(PUBLIC_SERVICE_KEYS.length / 2) },
                  (_, col) => {
                    const top = PUBLIC_SERVICE_KEYS[col * 2];
                    const bottom = PUBLIC_SERVICE_KEYS[col * 2 + 1];
                    return (
                      <View key={`col-${col}`} style={styles.serviceCol}>
                        <ServiceCard titleKey={top.key} icon={top.icon} />
                        {bottom ? (
                          <ServiceCard
                            titleKey={bottom.key}
                            icon={bottom.icon}
                          />
                        ) : (
                          <View style={styles.cardSpacer} />
                        )}
                      </View>
                    );
                  }
                )}
              </View>
            </ScrollView>
          </View>

          <View style={styles.footer}>
            <Text style={[styles.footerText, isRTL && styles.rtlText]}>
              {t("poweredBy")}
            </Text>
            <Text style={[styles.footerSub, isRTL && styles.rtlText]}>
              All rights are reserved by the Ministry of Interior
            </Text>
          </View>
        </ScrollView>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      style={styles.formContainer}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.formScroll}
        keyboardShouldPersistTaps="handled"
      >
        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => {
            setStep("welcome");
            setError("");
          }}
          hitSlop={12}
        >
          <Text style={styles.backArrow}>‹</Text>
        </TouchableOpacity>

        <BrandLogos />
        <Text style={styles.formTitle}>Log In to Absher</Text>

        <Text style={styles.fieldLabel}>Username or ID Number</Text>
        <TextInput
          style={[styles.input, userFocused && styles.inputFocused]}
          value={username}
          onChangeText={setUsername}
          onFocus={() => setUserFocused(true)}
          onBlur={() => setUserFocused(false)}
          autoCapitalize="none"
          autoCorrect={false}
          placeholder="Enter Username or ID Number"
          placeholderTextColor="#9CA3AF"
        />

        <Text style={styles.fieldLabel}>Password</Text>
        <TextInput
          style={[styles.input, passFocused && styles.inputFocused]}
          value={password}
          onChangeText={setPassword}
          onFocus={() => setPassFocused(true)}
          onBlur={() => setPassFocused(false)}
          secureTextEntry
          placeholder="Enter Password"
          placeholderTextColor="#9CA3AF"
        />

        <Pressable
          style={styles.keepRow}
          onPress={() => setKeepLoggedIn((v) => !v)}
        >
          <View style={[styles.checkbox, keepLoggedIn && styles.checkboxOn]}>
            {keepLoggedIn ? <Text style={styles.checkMark}>✓</Text> : null}
          </View>
          <Text style={styles.keepText}>Keep me logged in</Text>
        </Pressable>

        <View style={styles.bioRow}>
          <Text style={styles.bioIcon}>ℹ</Text>
          <Text style={styles.bioText}>
            Enable Biometric use on your phone settings to be able to check the
            option to stay logged in.
          </Text>
        </View>

        {error ? <Text style={styles.error}>{error}</Text> : null}

        <TouchableOpacity
          style={[styles.loginBtn, loading && styles.btnDisabled]}
          onPress={handleLogin}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.loginBtnText}>LOGIN</Text>
          )}
        </TouchableOpacity>

        {/* Visible but intentionally not clickable */}
        <Text style={styles.forgotText} pointerEvents="none">
          Forgot password
        </Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F3F4F6",
  },
  scroll: {
    flexGrow: 1,
    paddingBottom: 28,
    paddingTop: 40,
    paddingHorizontal: 16,
  },
  heroCard: {
    backgroundColor: "#EEF1F3",
    borderRadius: 18,
    paddingHorizontal: 18,
    paddingTop: 14,
    paddingBottom: 20,
    overflow: "hidden",
  },
  topIcons: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 16,
    marginBottom: 8,
  },
  rtlText: {
    textAlign: "right",
    writingDirection: "rtl",
  },
  brandHeader: {
    width: 160,
    height: 100,
    alignSelf: "center",
    marginBottom: 8,
  },
  brandHeaderLarge: {
    width: 180,
    height: 120,
    alignSelf: "center",
    marginBottom: 8,
  },
  logoRow: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 16,
    marginBottom: 14,
  },
  logo: {
    width: 56,
    height: 56,
  },
  logoLarge: {
    width: 72,
    height: 72,
  },
  emblem: {
    width: 54,
    height: 54,
    borderRadius: 27,
    borderWidth: 2.5,
    borderColor: colors.green,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.white,
  },
  emblemLarge: {
    width: 68,
    height: 68,
    borderRadius: 34,
  },
  emblemText: {
    fontSize: 18,
  },
  emblemSub: {
    fontSize: 12,
    marginTop: -4,
  },
  brandTitle: {
    textAlign: "center",
    fontSize: 20,
    fontWeight: "800",
    color: colors.text,
    marginBottom: 18,
  },
  loginBtn: {
    backgroundColor: colors.green,
    borderRadius: 12,
    paddingVertical: 15,
    alignItems: "center",
  },
  loginBtnText: {
    color: colors.white,
    fontWeight: "800",
    fontSize: 16,
    letterSpacing: 0.6,
  },
  btnDisabled: {
    opacity: 0.65,
  },
  section: {
    paddingTop: 22,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: "800",
    color: colors.text,
  },
  seeAll: {
    color: colors.green,
    fontWeight: "600",
    fontSize: 14,
  },
  servicesScroll: {
    paddingRight: 16,
  },
  servicesColumns: {
    flexDirection: "row",
    gap: 12,
  },
  serviceCol: {
    width: 148,
    gap: 12,
  },
  card: {
    width: 148,
    backgroundColor: colors.white,
    borderRadius: 14,
    padding: 14,
    minHeight: 112,
    borderWidth: 1,
    borderColor: colors.border,
    justifyContent: "center",
  },
  cardSpacer: {
    width: 148,
    minHeight: 112,
  },
  cardIcon: {
    fontSize: 26,
    color: colors.green,
    marginBottom: 10,
  },
  cardIconImg: {
    marginBottom: 10,
  },
  cardTitle: {
    fontSize: 13,
    fontWeight: "600",
    color: colors.text,
    lineHeight: 18,
  },
  footer: {
    marginTop: 28,
    alignItems: "center",
    paddingHorizontal: 12,
  },
  footerText: {
    fontSize: 12,
    color: colors.textMuted,
  },
  footerSub: {
    marginTop: 4,
    fontSize: 11,
    color: "#9CA3AF",
    textAlign: "center",
  },
  formContainer: {
    flex: 1,
    backgroundColor: "#F5F5F7",
  },
  formScroll: {
    flexGrow: 1,
    paddingHorizontal: 22,
    paddingTop: 48,
    paddingBottom: 36,
  },
  backBtn: {
    alignSelf: "flex-start",
    marginBottom: 8,
  },
  backArrow: {
    fontSize: 34,
    color: colors.green,
    fontWeight: "300",
    lineHeight: 34,
  },
  formTitle: {
    textAlign: "center",
    fontSize: 22,
    fontWeight: "800",
    color: colors.text,
    marginBottom: 28,
  },
  fieldLabel: {
    fontSize: 13,
    color: "#6B7280",
    marginBottom: 8,
  },
  input: {
    borderWidth: 1.5,
    borderColor: "#D1D5DB",
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 13,
    marginBottom: 16,
    fontSize: 15,
    color: colors.text,
    backgroundColor: colors.white,
  },
  inputFocused: {
    borderColor: colors.green,
  },
  keepRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 12,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 4,
    borderWidth: 1.5,
    borderColor: colors.green,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.white,
  },
  checkboxOn: {
    backgroundColor: colors.green,
  },
  checkMark: {
    color: colors.white,
    fontWeight: "800",
    fontSize: 13,
  },
  keepText: {
    fontSize: 15,
    color: colors.text,
  },
  bioRow: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 20,
    paddingRight: 8,
  },
  bioIcon: {
    color: "#2563EB",
    fontWeight: "700",
    fontSize: 14,
    marginTop: 1,
  },
  bioText: {
    flex: 1,
    fontSize: 12,
    color: "#6B7280",
    lineHeight: 17,
  },
  error: {
    color: colors.danger,
    backgroundColor: "#fef2f2",
    padding: 10,
    borderRadius: 8,
    marginBottom: 12,
    fontSize: 13,
  },
  forgotText: {
    marginTop: 22,
    textAlign: "center",
    color: colors.green,
    fontWeight: "700",
    fontSize: 15,
  },
});
