import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import AppHeader from "../components/AppHeader";
import AbsherIcon, { IconName } from "../components/AbsherIcon";
import { photoUrl, UserProfile } from "../api";
import { colors } from "../theme";
import { useLanguage } from "../i18n/LanguageContext";
import { TranslationKey } from "../i18n/translations";

export type QuickRoute =
  | "vehicles"
  | "travel"
  | "traffic"
  | "weapons"
  | "settings";

type Props = {
  user: UserProfile;
  onOpenDocuments: () => void;
  onOpenProfile: () => void;
  onOpenRoute: (route: QuickRoute) => void;
  onLogout: () => void;
};

const QUICK_GRID: {
  key: string;
  titleKey: TranslationKey;
  icon: IconName;
  route?: QuickRoute;
}[] = [
  { key: "docs", titleKey: "documentationServices", icon: "fingerprint" },
  { key: "travel", titleKey: "absherTravel", icon: "map", route: "travel" },
  { key: "delivery", titleKey: "documentDelivery", icon: "box" },
  {
    key: "traffic",
    titleKey: "trafficViolations",
    icon: "traffic",
    route: "traffic",
  },
];

export default function HomeScreen({
  user,
  onOpenDocuments,
  onOpenProfile,
  onOpenRoute,
  onLogout,
}: Props) {
  const { t, isRTL, flipLayout } = useLanguage();
  const imageUri = photoUrl(user.photo);
  const documentUri = photoUrl(user.document);
  const document2Uri = photoUrl(user.document2);
  const docs = [documentUri, document2Uri].filter(Boolean) as string[];

  return (
    <View style={styles.root}>
      <AppHeader
        sticky
        onSettings={() => onOpenRoute("settings")}
        onLogout={onLogout}
      />
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        <TouchableOpacity
          style={[styles.profileCard, flipLayout && styles.rowReverse]}
          activeOpacity={0.85}
          onPress={onOpenProfile}
        >
          {imageUri ? (
            <Image source={{ uri: imageUri }} style={styles.avatar} />
          ) : (
            <View style={[styles.avatar, styles.avatarPlaceholder]}>
              <Image
                source={require("../../assets/brand/absher-logo.jpg")}
                style={styles.avatarLogo}
                resizeMode="contain"
              />
            </View>
          )}
          <View style={styles.profileText}>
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
        </TouchableOpacity>

        <View style={[styles.sectionHeader, flipLayout && styles.rowReverse]}>
          <Text style={styles.sectionTitle}>{t("myDigitalDocuments")}</Text>
          <TouchableOpacity onPress={onOpenDocuments}>
            <Text style={styles.seeAll}>{t("seeAll")}</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity activeOpacity={0.9} onPress={onOpenDocuments}>
          {docs.length >= 2 ? (
            <View style={styles.docRow}>
              {docs.map((uri) => (
                <View key={uri} style={styles.docImageWrapHalf}>
                  <Image
                    source={{ uri }}
                    style={styles.docImageHalf}
                    resizeMode="cover"
                  />
                </View>
              ))}
            </View>
          ) : (
            <View style={styles.docImageWrap}>
              {docs[0] ? (
                <Image
                  source={{ uri: docs[0] }}
                  style={styles.docImage}
                  resizeMode="cover"
                />
              ) : (
                <Image
                  source={require("../../assets/brand/card_person.jpg")}
                  style={styles.docImage}
                  resizeMode="contain"
                />
              )}
            </View>
          )}
        </TouchableOpacity>

        <Text
          style={[
            styles.sectionTitle,
            styles.quickHeading,
            isRTL && styles.rtlText,
          ]}
        >
          {t("quickAccess")}
        </Text>

        <TouchableOpacity
          style={[styles.wideCard, flipLayout && styles.rowReverse]}
          activeOpacity={0.85}
          onPress={() => onOpenRoute("vehicles")}
        >
          <View style={styles.wideText}>
            <Text style={[styles.wideTitle, isRTL && styles.rtlText]}>
              {t("myVehicles")}
            </Text>
            <Text style={[styles.wideSub, isRTL && styles.rtlText]}>
              {t("myVehiclesSub")}
            </Text>
          </View>
          <AbsherIcon name="car" size={36} />
        </TouchableOpacity>

        <View style={styles.grid}>
          {QUICK_GRID.map((item) => {
            if (!item.route) {
              return (
                <View key={item.key} style={styles.gridCard}>
                  <AbsherIcon
                    name={item.icon}
                    size={34}
                    style={styles.gridIcon}
                  />
                  <Text style={[styles.gridTitle, isRTL && styles.rtlText]}>
                    {t(item.titleKey)}
                  </Text>
                </View>
              );
            }
            return (
              <TouchableOpacity
                key={item.key}
                activeOpacity={0.85}
                onPress={() => onOpenRoute(item.route!)}
                style={styles.gridCard}
              >
                <AbsherIcon
                  name={item.icon}
                  size={34}
                  style={styles.gridIcon}
                />
                <Text style={[styles.gridTitle, isRTL && styles.rtlText]}>
                  {t(item.titleKey)}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <TouchableOpacity
          style={[styles.wideCard, styles.weaponsCard, flipLayout && styles.rowReverse]}
          activeOpacity={0.85}
          onPress={() => onOpenRoute("weapons")}
        >
          <AbsherIcon name="weapons" size={34} style={styles.weaponsIcon} />
          <View style={styles.wideText}>
            <Text style={[styles.wideTitle, isRTL && styles.rtlText]}>
              {t("myWeapons")}
            </Text>
            <Text style={[styles.wideSub, isRTL && styles.rtlText]}>
              {t("myWeaponsSub")}
            </Text>
          </View>
        </TouchableOpacity>
      </ScrollView>

      <TouchableOpacity style={styles.fab} activeOpacity={0.85}>
        <AbsherIcon name="chat" size={26} style={styles.fabIcon} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: "#F5F6F7",
  },
  rowReverse: {
    flexDirection: "row-reverse",
  },
  rtlText: {
    textAlign: "right",
    writingDirection: "rtl",
  },
  scroll: {
    paddingBottom: 120,
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  profileCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: 14,
    gap: 12,
    marginBottom: 18,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  avatar: {
    width: 58,
    height: 58,
    borderRadius: 10,
    backgroundColor: "#F3F4F6",
  },
  avatarPlaceholder: {
    alignItems: "center",
    justifyContent: "center",
  },
  avatarLogo: {
    width: 32,
    height: 32,
  },
  profileText: {
    flex: 1,
  },
  name: {
    fontSize: 15,
    fontWeight: "800",
    color: colors.text,
    letterSpacing: 0.2,
  },
  idLine: {
    marginTop: 5,
    fontSize: 13,
    color: colors.textMuted,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: "800",
    color: colors.text,
  },
  seeAll: {
    color: colors.green,
    fontWeight: "600",
    fontSize: 14,
  },
  docImageWrap: {
    borderRadius: 14,
    overflow: "hidden",
    backgroundColor: colors.white,
    shadowColor: "#000",
    shadowOpacity: 0.12,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 3 },
    elevation: 5,
  },
  docRow: {
    flexDirection: "row",
    gap: 10,
  },
  docImageWrapHalf: {
    flex: 1,
    borderRadius: 14,
    overflow: "hidden",
    backgroundColor: colors.white,
    shadowColor: "#000",
    shadowOpacity: 0.12,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 3 },
    elevation: 5,
  },
  docImage: {
    width: "100%",
    height: 200,
  },
  docImageHalf: {
    width: "100%",
    height: 180,
  },
  quickHeading: {
    marginTop: 20,
    marginBottom: 12,
  },
  wideCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 1,
    gap: 10,
  },
  weaponsCard: {
    marginTop: 0,
  },
  wideText: {
    flex: 1,
  },
  wideTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: colors.text,
  },
  wideSub: {
    marginTop: 4,
    fontSize: 12,
    color: colors.textMuted,
    lineHeight: 17,
  },
  weaponsIcon: {
    marginRight: 4,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
    marginBottom: 12,
  },
  gridCard: {
    width: "47.5%",
    backgroundColor: colors.white,
    borderRadius: 16,
    paddingVertical: 18,
    paddingHorizontal: 14,
    minHeight: 108,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 1,
  },
  gridIcon: {
    marginBottom: 10,
  },
  gridTitle: {
    fontSize: 13,
    fontWeight: "700",
    color: colors.text,
    textAlign: "center",
  },
  fab: {
    position: "absolute",
    right: 18,
    bottom: 18,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.green,
    alignItems: "center",
    justifyContent: "center",
    elevation: 5,
    shadowColor: "#000",
    shadowOpacity: 0.22,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
  },
  fabIcon: {
    tintColor: "#FFFFFF",
  },
});
