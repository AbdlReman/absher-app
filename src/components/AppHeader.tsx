import { View, Image, TouchableOpacity, StyleSheet } from "react-native";
import AbsherIcon from "./AbsherIcon";
import { useLanguage } from "../i18n/LanguageContext";
import { colors } from "../theme";

type Props = {
  showSearch?: boolean;
  onSettings?: () => void;
  onLogout?: () => void;
  /** Pin header outside ScrollView — blends with home mint bg (no border) */
  sticky?: boolean;
};

export default function AppHeader({
  showSearch = true,
  onSettings,
  onLogout,
  sticky = false,
}: Props) {
  const { flipLayout } = useLanguage();
  return (
    <View style={[sticky ? styles.stickyWrap : null]}>
      <View
        style={[
          styles.row,
          flipLayout && styles.rowReverse,
          !sticky && styles.rowSpaced,
        ]}
      >
        <Image
          source={require("../../assets/brand/header_logo.png")}
          style={styles.headerLogo}
          resizeMode="contain"
        />
        <View style={styles.actions}>
          {showSearch ? <AbsherIcon name="search" size={24} /> : null}
          <TouchableOpacity
            onPress={onSettings || onLogout}
            hitSlop={10}
            activeOpacity={0.7}
          >
            <AbsherIcon name="settings" size={24} />
          </TouchableOpacity>
          <AbsherIcon name="bell" size={24} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  stickyWrap: {
    // Same as screen bg — Absher home: no border, no shadow under header
    backgroundColor: colors.bg,
    paddingHorizontal: 16,
    paddingTop: 6,
    paddingBottom: 8,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  rowSpaced: {
    marginBottom: 14,
  },
  rowReverse: {
    flexDirection: "row-reverse",
  },
  headerLogo: {
    width: 148,
    height: 42,
  },
  actions: {
    flexDirection: "row",
    alignItems: "center",
    gap: 18,
  },
});
