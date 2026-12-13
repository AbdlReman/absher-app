import { useEffect, useState } from "react";
import { BackHandler, View, StyleSheet } from "react-native";
import BottomNav, { TabKey } from "../components/BottomNav";
import HomeScreen, { QuickRoute } from "./HomeScreen";
import ServicesScreen from "./ServicesScreen";
import OtherScreen from "./OtherScreen";
import FamilyScreen from "./FamilyScreen";
import WorkersScreen from "./WorkersScreen";
import DocumentsScreen from "./DocumentsScreen";
import MyVehiclesScreen from "./MyVehiclesScreen";
import TravelRequestsScreen from "./TravelRequestsScreen";
import TrafficViolationsScreen from "./TrafficViolationsScreen";
import MyWeaponsScreen from "./MyWeaponsScreen";
import SettingsScreen from "./SettingsScreen";
import ProfileScreen from "./ProfileScreen";
import CannotProceedScreen from "./CannotProceedScreen";
import { clearToken, UserProfile } from "../api";
import { colors } from "../theme";

type Props = {
  user: UserProfile;
  onLogout: () => void;
};

type Overlay =
  | "documents"
  | "vehicles"
  | "travel"
  | "traffic"
  | "weapons"
  | "settings"
  | "profile"
  | "unauthorized"
  | null;

export default function MainShell({ user, onLogout }: Props) {
  const [tab, setTab] = useState<TabKey>("home");
  const [overlay, setOverlay] = useState<Overlay>(null);

  async function handleLogout() {
    await clearToken();
    onLogout();
  }

  function openRoute(route: QuickRoute) {
    setOverlay(route);
  }

  function closeOverlay() {
    setOverlay(null);
  }

  // Android back: close overlay → switch to home → only then allow exit
  useEffect(() => {
    const sub = BackHandler.addEventListener("hardwareBackPress", () => {
      if (overlay) {
        if (overlay === "unauthorized") {
          setOverlay("profile");
          return true;
        }
        setOverlay(null);
        return true;
      }
      if (tab !== "home") {
        setTab("home");
        return true;
      }
      // On home with no overlay: consume once so app does not instantly close
      return true;
    });
    return () => sub.remove();
  }, [overlay, tab]);

  if (overlay === "documents") {
    return <DocumentsScreen user={user} onBack={closeOverlay} />;
  }
  if (overlay === "vehicles") {
    return <MyVehiclesScreen onBack={closeOverlay} />;
  }
  if (overlay === "travel") {
    return <TravelRequestsScreen onBack={closeOverlay} />;
  }
  if (overlay === "traffic") {
    return <TrafficViolationsScreen onBack={closeOverlay} />;
  }
  if (overlay === "weapons") {
    return <MyWeaponsScreen onBack={closeOverlay} />;
  }
  if (overlay === "settings") {
    return (
      <SettingsScreen
        user={user}
        onClose={closeOverlay}
        onLogout={handleLogout}
      />
    );
  }
  if (overlay === "profile") {
    return (
      <ProfileScreen
        user={user}
        onBack={closeOverlay}
        onOpenDocuments={() => setOverlay("documents")}
        onUnauthorized={() => setOverlay("unauthorized")}
      />
    );
  }
  if (overlay === "unauthorized") {
    return <CannotProceedScreen onBack={closeOverlay} />;
  }

  let content = null;
  if (tab === "home") {
    content = (
      <HomeScreen
        user={user}
        onOpenDocuments={() => setOverlay("documents")}
        onOpenProfile={() => setOverlay("profile")}
        onOpenRoute={openRoute}
        onLogout={handleLogout}
      />
    );
  } else if (tab === "services") {
    content = (
      <ServicesScreen
        onSettings={() => setOverlay("settings")}
        onUnauthorized={() => setOverlay("unauthorized")}
      />
    );
  } else if (tab === "family") {
    content = <FamilyScreen onSettings={() => setOverlay("settings")} />;
  } else if (tab === "workers") {
    content = <WorkersScreen onSettings={() => setOverlay("settings")} />;
  } else {
    content = (
      <OtherScreen
        onSettings={() => setOverlay("settings")}
        onOpenTravel={() => setOverlay("travel")}
        onUnauthorized={() => setOverlay("unauthorized")}
      />
    );
  }

  return (
    <View style={styles.root}>
      <View style={styles.content}>{content}</View>
      <BottomNav active={tab} onChange={setTab} />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  content: {
    flex: 1,
  },
});
