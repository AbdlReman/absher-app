import { View, Text, TouchableOpacity, StyleSheet, Platform } from "react-native";
import AbsherIcon, { IconName } from "./AbsherIcon";
import { colors } from "../theme";
import { useLanguage } from "../i18n/LanguageContext";
import { TranslationKey } from "../i18n/translations";

export type TabKey = "home" | "services" | "family" | "workers" | "other";

type Props = {
  active: TabKey;
  onChange: (tab: TabKey) => void;
};

const TABS: { key: TabKey; labelKey: TranslationKey; icon: IconName }[] = [
  { key: "home", labelKey: "home", icon: "home" },
  { key: "services", labelKey: "services", icon: "services" },
  { key: "family", labelKey: "family", icon: "family" },
  { key: "workers", labelKey: "workers", icon: "workers" },
  { key: "other", labelKey: "other", icon: "other" },
];

export default function BottomNav({ active, onChange }: Props) {
  const { t, flipLayout } = useLanguage();
  // flipLayout keeps tab order correct whether native RTL is stuck or not
  const tabs = flipLayout ? [...TABS].reverse() : TABS;

  return (
    <View style={styles.bar}>
      {tabs.map((tab) => {
        const isActive = tab.key === active;
        return (
          <TouchableOpacity
            key={tab.key}
            style={styles.item}
            onPress={() => onChange(tab.key)}
            activeOpacity={0.7}
          >
            <AbsherIcon
              name={tab.icon}
              size={22}
              style={{ opacity: isActive ? 1 : 0.45 }}
            />
            <Text style={[styles.label, isActive && styles.labelActive]}>
              {t(tab.labelKey)}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: "row",
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: 10,
    // Clear Android 3-button / gesture nav so labels are fully visible
    paddingBottom: Platform.OS === "android" ? 52 : 16,
    minHeight: Platform.OS === "android" ? 88 : 64,
  },
  item: {
    flex: 1,
    alignItems: "center",
    justifyContent: "flex-start",
    gap: 4,
    paddingTop: 2,
  },
  label: {
    fontSize: 11,
    lineHeight: 14,
    color: colors.tabInactive,
    fontWeight: "500",
    marginBottom: 2,
  },
  labelActive: {
    color: colors.green,
    fontWeight: "700",
  },
});
