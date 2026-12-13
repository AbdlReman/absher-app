import { View, Image, TouchableOpacity, StyleSheet } from "react-native";
import AbsherIcon from "./AbsherIcon";
import { useLanguage } from "../i18n/LanguageContext";
import { colors } from "../theme";

type Props = {
  showSearch?: boolean;
  onSettings?: () => void;
  onLogout?: () => void;
  /** Pin header outside ScrollView — adds status-bar padding + solid bg */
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
      <View style={[styles.row, flipLayout && styles.rowReverse, !sticky && styles.rowSpaced]}>
        <Image
          source={require("../../assets/brand/header_logo.png")}
          style={styles.headerLogo}
          resizeMode="contain"
        />
        <View style={styles.actions}>
          {showSearch ? <AbsherIcon name="search" size={26} /> : null}
          <TouchableOpacity
            onPress={onSettings || onLogout}
            hitSlop={10}
            activeOpacity={0.7}
          >
            <AbsherIcon name="settings" size={26} />
          </TouchableOpacity>
          <AbsherIcon name="bell" size={26} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  stickyWrap: {
    paddingTop: 44,
    paddingHorizontal: 16,
    paddingBottom: 10,
    backgroundColor: "#F5F6F7",
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
    zIndex: 10,
    elevation: 3,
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
    width: 150,
    height: 48,
  },
  actions: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
  },
});
