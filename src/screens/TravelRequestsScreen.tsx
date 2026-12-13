import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { colors } from "../theme";

type Props = {
  onBack: () => void;
};

export default function TravelRequestsScreen({ onBack }: Props) {
  return (
    <View style={styles.root}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} hitSlop={12} style={styles.backBtn}>
          <Text style={styles.backArrow}>‹</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Travel requests</Text>
      </View>

      <View style={styles.body}>
        <View style={styles.iconBox}>
          <Text style={styles.icon}>🚚</Text>
        </View>
        <Text style={styles.title}>No travel requests</Text>
        <Text style={styles.sub}>
          Once a travel request is created Or you join a request to cross GCC
          borders, it will be shown here
        </Text>
      </View>

      <View style={styles.footer}>
        <TouchableOpacity style={styles.createBtn} activeOpacity={0.85}>
          <Text style={styles.createText}>Create travel request</Text>
        </TouchableOpacity>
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
    paddingBottom: 14,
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
    fontSize: 20,
    fontWeight: "800",
    color: colors.text,
    marginBottom: 10,
  },
  sub: {
    fontSize: 14,
    color: colors.textMuted,
    textAlign: "center",
    lineHeight: 21,
  },
  footer: {
    paddingHorizontal: 20,
    paddingBottom: 28,
  },
  createBtn: {
    borderWidth: 1.5,
    borderColor: colors.green,
    borderRadius: 12,
    paddingVertical: 15,
    alignItems: "center",
    backgroundColor: colors.white,
  },
  createText: {
    color: colors.green,
    fontSize: 16,
    fontWeight: "700",
  },
});
