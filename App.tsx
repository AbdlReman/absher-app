import { useEffect, useState } from "react";
import { ActivityIndicator, BackHandler, StyleSheet, View } from "react-native";
import { StatusBar } from "expo-status-bar";
import LoginScreen from "./src/screens/LoginScreen";
import VerifyScreen from "./src/screens/VerifyScreen";
import MainShell from "./src/screens/MainShell";
import {
  clearToken,
  markSessionVerified,
  saveToken,
  UserProfile,
} from "./src/api";
import { LanguageProvider } from "./src/i18n/LanguageContext";
import { colors } from "./src/theme";

type AuthPhase = "boot" | "login" | "verify" | "app";

function AppInner() {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [pendingUser, setPendingUser] = useState<UserProfile | null>(null);
  const [pendingToken, setPendingToken] = useState<string | null>(null);
  const [phase, setPhase] = useState<AuthPhase>("boot");

  // App close / reopen = logout; every login must go through OTP again
  useEffect(() => {
    async function bootFresh() {
      await clearToken();
      setUser(null);
      setPendingUser(null);
      setPendingToken(null);
      setPhase("login");
    }
    bootFresh();
  }, []);

  // Android hardware back: leave OTP → login; from login/app root do nothing special here
  useEffect(() => {
    const sub = BackHandler.addEventListener("hardwareBackPress", () => {
      if (phase === "verify") {
        clearToken();
        setPendingUser(null);
        setPendingToken(null);
        setPhase("login");
        return true;
      }
      return false;
    });
    return () => sub.remove();
  }, [phase]);

  if (phase === "boot") {
    return (
      <View style={styles.boot}>
        <ActivityIndicator size="large" color={colors.green} />
        <StatusBar style="dark" />
      </View>
    );
  }

  return (
    <View style={styles.root}>
      {phase === "login" ? (
        <LoginScreen
          onCredentialsOk={({ token, user: profile }) => {
            setPendingToken(token);
            setPendingUser(profile);
            setPhase("verify");
          }}
        />
      ) : null}

      {phase === "verify" && pendingUser ? (
        <VerifyScreen
          user={pendingUser}
          onVerified={async () => {
            if (pendingToken) {
              await saveToken(pendingToken);
            }
            await markSessionVerified();
            setUser(pendingUser);
            setPendingUser(null);
            setPendingToken(null);
            setPhase("app");
          }}
          onBack={async () => {
            await clearToken();
            setPendingUser(null);
            setPendingToken(null);
            setPhase("login");
          }}
        />
      ) : null}

      {phase === "app" && user ? (
        <MainShell
          user={user}
          onLogout={async () => {
            await clearToken();
            setUser(null);
            setPhase("login");
          }}
        />
      ) : null}

      <StatusBar style="dark" />
    </View>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AppInner />
    </LanguageProvider>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  boot: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFFFFF",
  },
});
