import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { colors } from "../theme";

type Props = {
  onBack: () => void;
};

export default function CannotProceedScreen({ onBack }: Props) {
  return (
    <View style={styles.root}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} hitSlop={12} style={styles.backBtn}>
          <Text style={styles.backArrow}>‹</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.body}>
        <View style={styles.iconBox}>
          <View style={styles.xCircle}>
            <Text style={styles.xMark}>✕</Text>
          </View>
        </View>
        <Text style={styles.title}>Cannot Proceed</Text>
        <Text style={styles.sub}>
          Sorry, you are not authorized to use this service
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
    paddingTop: 48,
    paddingHorizontal: 12,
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
  body: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 40,
    marginTop: -60,
  },
  iconBox: {
    width: 96,
    height: 96,
    borderRadius: 20,
    backgroundColor: "#F8D7DA",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 24,
  },
  xCircle: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: "#E53935",
    alignItems: "center",
    justifyContent: "center",
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  xMark: {
    color: colors.white,
    fontSize: 24,
    fontWeight: "700",
  },
  title: {
    fontSize: 22,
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
});
