import { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { colors } from "../theme";

type Props = {
  onBack: () => void;
};

type Tab = "unpaid" | "paid";

export default function TrafficViolationsScreen({ onBack }: Props) {
  const [tab, setTab] = useState<Tab>("unpaid");

  return (
    <View style={styles.root}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} hitSlop={12} style={styles.backBtn}>
          <Text style={styles.backArrow}>‹</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Traffic Violations</Text>
      </View>

      <View style={styles.tabs}>
        <TouchableOpacity
          style={styles.tab}
          onPress={() => setTab("unpaid")}
          activeOpacity={0.7}
        >
          <Text style={[styles.tabText, tab === "unpaid" && styles.tabActive]}>
            UNPAID
          </Text>
          {tab === "unpaid" ? <View style={styles.tabUnderline} /> : null}
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.tab}
          onPress={() => setTab("paid")}
          activeOpacity={0.7}
        >
          <Text style={[styles.tabText, tab === "paid" && styles.tabActive]}>
            PAID
          </Text>
          {tab === "paid" ? <View style={styles.tabUnderline} /> : null}
        </TouchableOpacity>
      </View>

      <View style={styles.body}>
        <View style={styles.iconBox}>
          <Text style={styles.icon}>📄</Text>
        </View>
        <Text style={styles.title}>You have no traffic violations</Text>
        <Text style={styles.sub}>
          {tab === "unpaid"
            ? "Unpaid traffic violations will be displayed here"
            : "Paid traffic violations will be displayed here"}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: "#F5F5F7",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingTop: 48,
    paddingHorizontal: 12,
    paddingBottom: 8,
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
  tabs: {
    flexDirection: "row",
    borderBottomWidth: 1,
    borderBottomColor: "#E5E7EB",
    marginTop: 4,
  },
  tab: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 14,
    position: "relative",
  },
  tabText: {
    fontSize: 14,
    fontWeight: "700",
    color: colors.tabInactive,
    letterSpacing: 0.4,
  },
  tabActive: {
    color: colors.green,
  },
  tabUnderline: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 3,
    backgroundColor: colors.green,
  },
  body: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 36,
    marginTop: -40,
  },
  iconBox: {
    width: 88,
    height: 88,
    borderRadius: 18,
    backgroundColor: "#E8E9ED",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 22,
  },
  icon: {
    fontSize: 40,
  },
  title: {
    fontSize: 18,
    fontWeight: "800",
    color: colors.text,
    marginBottom: 10,
    textAlign: "center",
  },
  sub: {
    fontSize: 14,
    color: colors.textMuted,
    textAlign: "center",
    lineHeight: 21,
  },
});
