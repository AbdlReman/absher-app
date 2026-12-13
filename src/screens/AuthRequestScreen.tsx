import { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { colors } from "../theme";

type Props = {
  onBack: () => void;
};

const ID_OPTIONS = [
  {
    id: "sa",
    label:
      "هوية وطنية / هوية مقيم / رقم حدود صادرة من المملكة العربية السعودية (تبدأ بـ 1 أو 2 أو 3 أو 4 أو 5 أو 6)",
  },
  {
    id: "gcc",
    label:
      "مواطنو دول مجلس التعاون الخليجي (البحرين، الكويت، عمان، قطر، الإمارات)",
  },
  {
    id: "other",
    label: "غير مواطني دول مجلس التعاون الخليجي",
  },
] as const;

export default function AuthRequestScreen({ onBack }: Props) {
  const [selected, setSelected] = useState<string>("sa");

  return (
    <View style={styles.root}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} hitSlop={12} style={styles.backBtn}>
          <Text style={styles.backArrow}>‹</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Authentication request</Text>
      </View>

      <ScrollView contentContainerStyle={styles.body}>
        <View style={styles.stepsRow}>
          <View style={styles.dots}>
            {[1, 2, 3, 4, 5].map((n) => (
              <View
                key={n}
                style={[styles.dot, n === 1 ? styles.dotActive : null]}
              />
            ))}
          </View>
          <Text style={styles.stepLabel}>الخطوة 1/5</Text>
        </View>

        <Text style={styles.prompt}>اختر نوع الهوية</Text>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>نوع الهوية</Text>

          {ID_OPTIONS.map((opt) => {
            const active = selected === opt.id;
            return (
              <TouchableOpacity
                key={opt.id}
                style={styles.optionRow}
                onPress={() => setSelected(opt.id)}
                activeOpacity={0.7}
              >
                <View style={[styles.radio, active && styles.radioOn]}>
                  {active ? <View style={styles.radioInner} /> : null}
                </View>
                <Text style={styles.optionText}>{opt.label}</Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity style={styles.continueBtn} activeOpacity={0.85}>
          <Text style={styles.continueText}>متابعة</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: "#F2F4F5",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingTop: 48,
    paddingHorizontal: 12,
    paddingBottom: 12,
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    gap: 4,
  },
  backBtn: {
    paddingHorizontal: 4,
  },
  backArrow: {
    fontSize: 32,
    color: "#5B8F7A",
    fontWeight: "300",
    lineHeight: 32,
  },
  headerTitle: {
    fontSize: 17,
    fontWeight: "600",
    color: colors.text,
  },
  body: {
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 24,
  },
  stepsRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    marginBottom: 22,
  },
  dots: {
    flexDirection: "row",
    gap: 8,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#D1D5DB",
  },
  dotActive: {
    backgroundColor: "#5B8F7A",
  },
  stepLabel: {
    fontSize: 13,
    color: colors.textMuted,
    writingDirection: "rtl",
  },
  prompt: {
    textAlign: "right",
    fontSize: 13,
    color: colors.textMuted,
    marginBottom: 10,
    writingDirection: "rtl",
  },
  card: {
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: colors.border,
  },
  cardTitle: {
    textAlign: "right",
    fontSize: 16,
    fontWeight: "700",
    color: colors.text,
    marginBottom: 14,
    writingDirection: "rtl",
  },
  optionRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: "#F3F4F6",
  },
  radio: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: "#9CA3AF",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 2,
  },
  radioOn: {
    borderColor: "#5B8F7A",
  },
  radioInner: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: "#5B8F7A",
  },
  optionText: {
    flex: 1,
    textAlign: "right",
    fontSize: 14,
    color: colors.text,
    lineHeight: 22,
    writingDirection: "rtl",
  },
  footer: {
    padding: 16,
    paddingBottom: 28,
    backgroundColor: "#F2F4F5",
  },
  continueBtn: {
    backgroundColor: "#76A08F",
    borderRadius: 12,
    paddingVertical: 15,
    alignItems: "center",
  },
  continueText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: "700",
  },
});
