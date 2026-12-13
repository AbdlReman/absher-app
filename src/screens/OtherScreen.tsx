import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
} from "react-native";
import AppHeader from "../components/AppHeader";
import AbsherIcon, { IconName } from "../components/AbsherIcon";
import { colors } from "../theme";

type Props = {
  onSettings: () => void;
  onOpenTravel?: () => void;
  onUnauthorized?: () => void;
};

const SERVICES: {
  title: string;
  icon: IconName;
  action: "travel" | "deny";
}[] = [
  { title: "Manage Appointments", icon: "key", action: "deny" },
  { title: "Document Delivery", icon: "box", action: "deny" },
  { title: "Absher Travel", icon: "map", action: "travel" },
  { title: "Govt Payment", icon: "home", action: "deny" },
  { title: "Donate with Ehsan", icon: "family", action: "deny" },
  { title: "Donate with Farrajat", icon: "workers", action: "deny" },
  { title: "Visit Visa Management", icon: "passport", action: "deny" },
  { title: "Activation Sites", icon: "fingerprint", action: "deny" },
];

export default function OtherScreen({
  onSettings,
  onOpenTravel,
  onUnauthorized,
}: Props) {
  function handlePress(action: "travel" | "deny") {
    if (action === "travel") onOpenTravel?.();
    else onUnauthorized?.();
  }

  return (
    <View style={styles.root}>
      <AppHeader sticky onSettings={onSettings} />
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.heading}>Other Services</Text>

        <View style={styles.search}>
          <AbsherIcon name="search" size={18} style={styles.searchIcon} />
          <TextInput
            placeholder="Search by service name"
            placeholderTextColor="#9CA3AF"
            style={styles.searchInput}
          />
        </View>

        <View style={styles.grid}>
          {SERVICES.map((s) => (
            <TouchableOpacity
              key={s.title}
              style={styles.card}
              activeOpacity={0.85}
              onPress={() => handlePress(s.action)}
            >
              <AbsherIcon name={s.icon} size={32} style={styles.icon} />
              <Text style={styles.cardTitle}>{s.title}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      <TouchableOpacity style={styles.fab} activeOpacity={0.85}>
        <AbsherIcon name="chat" size={26} style={styles.fabIcon} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#F5F6F7" },
  scroll: {
    paddingTop: 12,
    paddingHorizontal: 16,
    paddingBottom: 100,
  },
  heading: {
    fontSize: 26,
    fontWeight: "800",
    color: colors.text,
    marginBottom: 14,
  },
  search: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#EEF0F3",
    borderRadius: 12,
    paddingHorizontal: 14,
    marginBottom: 16,
  },
  searchIcon: {
    marginRight: 8,
    opacity: 0.55,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 12,
    fontSize: 14,
    color: colors.text,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  card: {
    width: "47.5%",
    backgroundColor: colors.white,
    borderRadius: 14,
    minHeight: 120,
    padding: 16,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOpacity: 0.04,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 1,
  },
  icon: {
    marginBottom: 10,
  },
  cardTitle: {
    textAlign: "center",
    fontSize: 13,
    fontWeight: "700",
    color: colors.text,
  },
  fab: {
    position: "absolute",
    right: 18,
    bottom: 18,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.green,
    alignItems: "center",
    justifyContent: "center",
    elevation: 5,
  },
  fabIcon: {
    tintColor: "#FFFFFF",
  },
});
