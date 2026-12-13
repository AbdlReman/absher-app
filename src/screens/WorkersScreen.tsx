import { View, Text, StyleSheet, TextInput, TouchableOpacity } from "react-native";
import AppHeader from "../components/AppHeader";
import AbsherIcon from "../components/AbsherIcon";
import { colors } from "../theme";

type Props = {
  onSettings: () => void;
};

export default function WorkersScreen({ onSettings }: Props) {
  return (
    <View style={styles.root}>
      <View style={styles.top}>
        <AppHeader onSettings={onSettings} />
        <Text style={styles.heading}>Workers</Text>
        <View style={styles.search}>
          <AbsherIcon name="search" size={18} style={styles.searchIcon} />
          <TextInput
            placeholder="Search by Name,ID"
            placeholderTextColor="#9CA3AF"
            style={styles.searchInput}
          />
        </View>
      </View>

      <View style={styles.body}>
        <AbsherIcon name="workers" size={64} style={styles.emptyIcon} />
        <Text style={styles.emptyTitle}>No Workers</Text>
        <Text style={styles.emptySub}>
          Once you have workers under your sponsorship they will display here.
        </Text>
      </View>

      <TouchableOpacity style={styles.fab} activeOpacity={0.85}>
        <AbsherIcon name="chat" size={26} style={styles.fabIcon} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.white,
  },
  top: {
    paddingTop: 44,
    paddingHorizontal: 16,
    backgroundColor: "#F7F7F9",
    borderBottomWidth: 1,
    borderBottomColor: "#EDEEF1",
    paddingBottom: 14,
  },
  heading: {
    fontSize: 28,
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
  body: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 40,
    marginTop: -40,
  },
  emptyIcon: {
    marginBottom: 18,
    opacity: 0.45,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: "800",
    color: colors.text,
    marginBottom: 8,
  },
  emptySub: {
    fontSize: 14,
    color: colors.textMuted,
    textAlign: "center",
    lineHeight: 20,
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
