import { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Switch,
  Image,
} from "react-native";
import { UserProfile } from "../api";
import { colors } from "../theme";
import { useLanguage } from "../i18n/LanguageContext";
import { Lang } from "../i18n/translations";

type Props = {
  user: UserProfile;
  onClose: () => void;
  onLogout: () => void;
};

type Calendar = "hijri" | "gregorian";

function Radio({ selected }: { selected: boolean }) {
  return (
    <View style={[styles.radio, selected && styles.radioOn]}>
      {selected ? <View style={styles.radioDot} /> : null}
    </View>
  );
}

export default function SettingsScreen({ user, onClose, onLogout }: Props) {
  const { t, lang, setLang, isRTL, flipLayout } = useLanguage();
  const [biometric, setBiometric] = useState(true);
  const [imageBlur, setImageBlur] = useState(false);
  const [calendar, setCalendar] = useState<Calendar>("hijri");

  async function selectLang(next: Lang) {
    await setLang(next);
  }

  return (
    <View style={styles.root}>
      <View style={[styles.header, flipLayout && styles.rowReverse]}>
        <TouchableOpacity onPress={onClose} hitSlop={12}>
          <Text style={styles.close}>{t("close")}</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{t("settings")}</Text>
        <View style={styles.headerSpacer} />
      </View>

      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        <Text style={[styles.sectionLabel, isRTL && styles.rtlText]}>
          {t("accountDetails")}
        </Text>
        <View style={styles.card}>
          <View style={[styles.accountRow, flipLayout && styles.rowReverse]}>
            <View style={styles.accountText}>
              <Text
                style={[styles.name, isRTL && styles.rtlText]}
                numberOfLines={2}
              >
                {(user.fullName || "").toUpperCase()}
              </Text>
              <Text style={[styles.idLine, isRTL && styles.rtlText]}>
                {t("idNo")} : {user.username}
              </Text>
            </View>
            <Image
              source={require("../../assets/brand/absher-logo.jpg")}
              style={styles.brandIcon}
              resizeMode="contain"
            />
          </View>
          <View style={styles.divider} />
          <Text style={[styles.verified, isRTL && styles.rtlText]}>
            {t("absherVerified")}
          </Text>
        </View>

        <Text style={[styles.sectionLabel, isRTL && styles.rtlText]}>
          {t("privacySecurity")}
        </Text>
        <View style={styles.card}>
          <Text style={[styles.cardHeading, isRTL && styles.rtlText]}>
            {t("trustedDevices")}
          </Text>

          <View style={[styles.toggleRow, flipLayout && styles.rowReverse]}>
            <View style={styles.toggleText}>
              <Text style={[styles.toggleTitle, isRTL && styles.rtlText]}>
                {t("useBiometric")}
              </Text>
              <Text style={[styles.toggleSub, isRTL && styles.rtlText]}>
                {t("useBiometricSub")}
              </Text>
            </View>
            <Switch
              value={biometric}
              onValueChange={setBiometric}
              trackColor={{ false: "#D1D5DB", true: colors.green }}
              thumbColor={colors.white}
            />
          </View>

          <View style={styles.divider} />

          <View style={[styles.toggleRow, flipLayout && styles.rowReverse]}>
            <View style={styles.toggleText}>
              <Text style={[styles.toggleTitle, isRTL && styles.rtlText]}>
                {t("imageBlur")}
              </Text>
              <Text style={[styles.toggleSub, isRTL && styles.rtlText]}>
                {t("imageBlurSub")}
              </Text>
            </View>
            <Switch
              value={imageBlur}
              onValueChange={setImageBlur}
              trackColor={{ false: "#D1D5DB", true: colors.green }}
              thumbColor={colors.white}
            />
          </View>
        </View>

        <Text style={[styles.sectionLabel, isRTL && styles.rtlText]}>
          {t("preferences")}
        </Text>

        <View style={styles.card}>
          <Text style={[styles.prefLabel, isRTL && styles.rtlText]}>
            {t("language")}
          </Text>
          <View style={styles.divider} />
          <TouchableOpacity
            style={[styles.optionRow, flipLayout && styles.rowReverse]}
            onPress={() => selectLang("ar")}
            activeOpacity={0.7}
          >
            <Text style={styles.optionText}>العربية</Text>
            <Radio selected={lang === "ar"} />
          </TouchableOpacity>
          <View style={styles.thinDivider} />
          <TouchableOpacity
            style={[styles.optionRow, flipLayout && styles.rowReverse]}
            onPress={() => selectLang("en")}
            activeOpacity={0.7}
          >
            <Text style={styles.optionText}>English</Text>
            <Radio selected={lang === "en"} />
          </TouchableOpacity>
        </View>

        <View style={[styles.card, styles.cardGap]}>
          <Text style={[styles.prefLabel, isRTL && styles.rtlText]}>
            {t("calendar")}
          </Text>
          <Text style={[styles.calendarSub, isRTL && styles.rtlText]}>
            {calendar === "hijri"
              ? t("calendarSubHijri")
              : t("calendarSubGregorian")}
          </Text>
          <View style={styles.divider} />
          <TouchableOpacity
            style={[styles.optionRow, flipLayout && styles.rowReverse]}
            onPress={() => setCalendar("hijri")}
            activeOpacity={0.7}
          >
            <Text style={styles.optionText}>{t("hijri")}</Text>
            <Radio selected={calendar === "hijri"} />
          </TouchableOpacity>
          <View style={styles.thinDivider} />
          <TouchableOpacity
            style={[styles.optionRow, flipLayout && styles.rowReverse]}
            onPress={() => setCalendar("gregorian")}
            activeOpacity={0.7}
          >
            <Text style={styles.optionText}>{t("gregorian")}</Text>
            <Radio selected={calendar === "gregorian"} />
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={[styles.card, styles.cardGap]}
          activeOpacity={0.7}
        >
          <Text style={[styles.actionRowText, isRTL && styles.rtlText]}>
            {t("deleteDigitalIdentity")}
          </Text>
        </TouchableOpacity>

        <Text style={[styles.sectionLabel, isRTL && styles.rtlText]}>
          {t("support")}
        </Text>
        <View style={styles.card}>
          <TouchableOpacity
            style={[styles.optionRow, flipLayout && styles.rowReverse]}
            activeOpacity={0.7}
          >
            <Text style={styles.optionText}>{t("contactUs")}</Text>
          </TouchableOpacity>
          <View style={styles.thinDivider} />
          <TouchableOpacity
            style={[styles.optionRow, flipLayout && styles.rowReverse]}
            activeOpacity={0.7}
          >
            <Text style={styles.optionText}>{t("liveChat")}</Text>
          </TouchableOpacity>
          <View style={styles.thinDivider} />
          <TouchableOpacity
            style={[styles.optionRow, flipLayout && styles.rowReverse]}
            activeOpacity={0.7}
          >
            <Text style={styles.optionText}>{t("privacyPolicy")}</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={styles.logoutBtn}
          onPress={onLogout}
          activeOpacity={0.85}
        >
          <Text style={styles.logoutText}>{t("logOut")}</Text>
        </TouchableOpacity>
      </ScrollView>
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
    justifyContent: "space-between",
    paddingTop: 48,
    paddingHorizontal: 18,
    paddingBottom: 14,
    backgroundColor: "#F5F5F7",
  },
  rowReverse: {
    flexDirection: "row-reverse",
  },
  rtlText: {
    textAlign: "right",
    writingDirection: "rtl",
  },
  close: {
    fontSize: 16,
    color: colors.green,
    fontWeight: "600",
    width: 60,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: colors.text,
  },
  headerSpacer: {
    width: 60,
  },
  scroll: {
    paddingHorizontal: 16,
    paddingBottom: 48,
  },
  sectionLabel: {
    fontSize: 13,
    color: colors.textMuted,
    marginBottom: 8,
    marginTop: 16,
    marginLeft: 4,
  },
  card: {
    backgroundColor: colors.white,
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 4,
  },
  cardGap: {
    marginTop: 12,
  },
  accountRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingVertical: 12,
  },
  accountText: {
    flex: 1,
  },
  name: {
    fontSize: 15,
    fontWeight: "800",
    color: colors.text,
  },
  idLine: {
    marginTop: 4,
    fontSize: 13,
    color: colors.textMuted,
  },
  brandIcon: {
    width: 36,
    height: 36,
  },
  divider: {
    height: 1,
    backgroundColor: "#EEEFF2",
  },
  thinDivider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: "#E8E9ED",
  },
  verified: {
    fontSize: 14,
    color: colors.text,
    fontWeight: "500",
    paddingVertical: 14,
  },
  cardHeading: {
    fontSize: 15,
    fontWeight: "800",
    color: colors.text,
    paddingTop: 14,
    marginBottom: 10,
  },
  toggleRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
    paddingVertical: 12,
  },
  toggleText: {
    flex: 1,
  },
  toggleTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: colors.text,
    marginBottom: 6,
  },
  toggleSub: {
    fontSize: 12,
    color: colors.textMuted,
    lineHeight: 17,
  },
  prefLabel: {
    fontSize: 15,
    fontWeight: "700",
    color: colors.text,
    paddingTop: 14,
    paddingBottom: 10,
  },
  calendarSub: {
    fontSize: 12,
    color: colors.textMuted,
    lineHeight: 17,
    marginBottom: 10,
  },
  optionRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 14,
  },
  optionText: {
    fontSize: 15,
    color: colors.text,
  },
  actionRowText: {
    fontSize: 15,
    color: colors.text,
    fontWeight: "500",
    paddingVertical: 14,
  },
  radio: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: "#C4C7CC",
    alignItems: "center",
    justifyContent: "center",
  },
  radioOn: {
    borderColor: colors.green,
  },
  radioDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: colors.green,
  },
  logoutBtn: {
    marginTop: 28,
    borderRadius: 12,
    paddingVertical: 15,
    alignItems: "center",
    backgroundColor: colors.white,
  },
  logoutText: {
    color: colors.green,
    fontSize: 16,
    fontWeight: "700",
  },
});
