import { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
} from "react-native";
import { colors } from "../theme";

type Props = {
  onBack: () => void;
};

export default function MyVehiclesScreen({ onBack }: Props) {
  const [query, setQuery] = useState("");

  return (
    <View style={styles.root}>
      <View style={styles.top}>
        <View style={styles.header}>
          <TouchableOpacity onPress={onBack} hitSlop={12} style={styles.backBtn}>
            <Text style={styles.backArrow}>‹</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>My vehicles</Text>
        </View>

        <View style={styles.searchBox}>
          <Text style={styles.searchIcon}>⌕</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Search by service name, vehicle..."
            placeholderTextColor="#9CA3AF"
            value={query}
            onChangeText={setQuery}
          />
        </View>

        <Text style={styles.sectionLabel}>Vehicles</Text>
        <View style={styles.emptyVehicles} />
      </View>

      <ScrollView
        style={styles.servicesArea}
        contentContainerStyle={styles.servicesContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.sectionLabel}>Cars services</Text>
        <View style={styles.serviceRow}>
          <TouchableOpacity style={styles.serviceCard} activeOpacity={0.85}>
            <Text style={styles.serviceIcon}>🚗➤</Text>
            <Text style={styles.serviceTitle}>
              Vehicle Ownership Management
            </Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.serviceCard} activeOpacity={0.85}>
            <Text style={styles.serviceIcon}>🚗⚖</Text>
            <Text style={styles.serviceTitle}>
              Dispute or Objection to Accidents
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.white,
  },
  top: {
    backgroundColor: colors.white,
    paddingBottom: 8,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingTop: 48,
    paddingHorizontal: 12,
    paddingBottom: 10,
  },
  backBtn: {
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
  },
  backArrow: {
    fontSize: 36,
    color: colors.green,
    marginTop: -4,
    fontWeight: "300",
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: colors.text,
    marginLeft: 4,
  },
  searchBox: {
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: 16,
    backgroundColor: "#F0F1F3",
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    gap: 8,
  },
  searchIcon: {
    fontSize: 18,
    color: "#9CA3AF",
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: colors.text,
    padding: 0,
  },
  sectionLabel: {
    marginTop: 20,
    marginHorizontal: 16,
    fontSize: 16,
    fontWeight: "700",
    color: "#374151",
  },
  emptyVehicles: {
    minHeight: 80,
  },
  servicesArea: {
    flex: 1,
    backgroundColor: "#EEF0F4",
  },
  servicesContent: {
    paddingBottom: 40,
  },
  serviceRow: {
    flexDirection: "row",
    gap: 12,
    paddingHorizontal: 16,
    marginTop: 14,
  },
  serviceCard: {
    flex: 1,
    backgroundColor: colors.white,
    borderRadius: 16,
    paddingVertical: 22,
    paddingHorizontal: 12,
    alignItems: "center",
    minHeight: 150,
    justifyContent: "center",
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 1,
  },
  serviceIcon: {
    fontSize: 34,
    color: colors.green,
    marginBottom: 14,
  },
  serviceTitle: {
    fontSize: 13,
    fontWeight: "700",
    color: colors.text,
    textAlign: "center",
    lineHeight: 18,
  },
});
