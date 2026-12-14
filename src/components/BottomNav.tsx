import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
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
              style={{ opacity: isActive ? 1 : 0.5 }}
            />
            <Text
              style={[styles.label, isActive && styles.labelActive]}
              numberOfLines={1}
            >
              {t(tab.labelKey)}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  // Absher footer: white bar, thin top divider, tight to system nav
  bar: {
    flexDirection: "row",
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderTopColor: "#E6E8EB",
    paddingTop: 8,
    paddingBottom: 8,
  },
  item: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 3,
    paddingVertical: 2,
  },
  label: {
    fontSize: 11,
    lineHeight: 14,
    color: colors.tabInactive,
    fontWeight: "500",
  },
  labelActive: {
    color: colors.green,
    fontWeight: "700",
  },
});
