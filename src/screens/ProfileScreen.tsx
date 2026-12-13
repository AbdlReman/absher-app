import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";
import AbsherIcon from "../components/AbsherIcon";
import { photoUrl, UserProfile } from "../api";
import { colors } from "../theme";

type Props = {
  user: UserProfile;
  onBack: () => void;
  onOpenDocuments?: () => void;
  onUnauthorized?: () => void;
};

export default function ProfileScreen({
  user,
  onBack,
  onOpenDocuments,
  onUnauthorized,
}: Props) {
  const imageUri = photoUrl(user.photo);

  return (
    <View style={styles.root}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} hitSlop={12} style={styles.backBtn}>
          <Text style={styles.backArrow}>‹</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>My Profile</Text>
        <View style={styles.headerSpacer} />
      </View>

      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.profileCard}>
          <View style={styles.avatarWrap}>
            {imageUri ? (
              <Image source={{ uri: imageUri }} style={styles.avatar} />
            ) : (
              <View style={[styles.avatar, styles.avatarPlaceholder]}>
                <Text style={styles.avatarInitial}>
                  {user.fullName?.charAt(0)?.toUpperCase() || "?"}
                </Text>
              </View>
            )}
          </View>
          <Text style={styles.name} numberOfLines={2}>
            {(user.fullName || "").toUpperCase()}
          </Text>
          <View style={styles.idRow}>
            <Text style={styles.idText}>{user.username}</Text>
            <Text style={styles.copyIcon}>⧉</Text>
          </View>
          <TouchableOpacity
            onPress={onOpenDocuments}
            activeOpacity={0.7}
            style={styles.detailsLink}
          >
            <Text style={styles.detailsText}>My Personal Details ›</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.grid}>
          <TouchableOpacity
            style={styles.gridCard}
            activeOpacity={0.85}
            onPress={onUnauthorized}
          >
            <AbsherIcon name="passport" size={32} style={styles.gridIcon} />
            <Text style={styles.gridTitle}>My Passport</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.gridCard}
            activeOpacity={0.85}
            onPress={onOpenDocuments}
          >
            <AbsherIcon name="idcard" size={32} style={styles.gridIcon} />
            <Text style={styles.gridTitle}>My Resident ID</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.listCard}>
          <TouchableOpacity
            style={styles.listRow}
            activeOpacity={0.7}
            onPress={onUnauthorized}
          >
            <AbsherIcon name="visa" size={24} />
            <Text style={styles.listTitle}>My Visa</Text>
          </TouchableOpacity>
          <View style={styles.listDivider} />
          <TouchableOpacity
            style={styles.listRow}
            activeOpacity={0.7}
            onPress={onUnauthorized}
          >
            <AbsherIcon name="license" size={24} />
            <Text style={styles.listTitle}>My Driving License</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.banner}>
          <Text style={styles.bannerLabel}>Location</Text>
          <View style={styles.bannerPill}>
            <Text style={styles.bannerPillText}>Inside Kingdom</Text>
          </View>
        </View>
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
    paddingTop: 48,
    paddingHorizontal: 12,
    paddingBottom: 10,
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
    flex: 1,
    textAlign: "center",
    fontSize: 18,
    fontWeight: "800",
    color: colors.text,
  },
  headerSpacer: {
    width: 40,
  },
  scroll: {
    paddingHorizontal: 16,
    paddingBottom: 40,
    paddingTop: 28,
  },
  profileCard: {
    backgroundColor: colors.white,
    borderRadius: 16,
    alignItems: "center",
    paddingTop: 48,
    paddingBottom: 16,
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  avatarWrap: {
    position: "absolute",
    top: -28,
  },
  avatar: {
    width: 72,
    height: 72,
    borderRadius: 12,
    backgroundColor: "#E5E7EB",
    borderWidth: 3,
    borderColor: colors.white,
  },
  avatarPlaceholder: {
    alignItems: "center",
    justifyContent: "center",
  },
  avatarInitial: {
    fontSize: 28,
    fontWeight: "700",
    color: colors.textMuted,
  },
  name: {
    fontSize: 16,
    fontWeight: "800",
    color: colors.text,
    textAlign: "center",
  },
  idRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginTop: 8,
  },
  idText: {
    fontSize: 15,
    color: colors.textMuted,
    fontWeight: "600",
  },
  copyIcon: {
    color: colors.green,
    fontSize: 16,
  },
  detailsLink: {
    marginTop: 14,
  },
  detailsText: {
    color: colors.green,
    fontSize: 14,
    fontWeight: "700",
  },
  grid: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 12,
  },
  gridCard: {
    flex: 1,
    backgroundColor: colors.white,
    borderRadius: 14,
    paddingVertical: 22,
    alignItems: "center",
    justifyContent: "center",
  },
  gridIcon: {
    marginBottom: 10,
  },
  gridTitle: {
    fontSize: 13,
    fontWeight: "700",
    color: colors.text,
  },
  listCard: {
    backgroundColor: colors.white,
    borderRadius: 14,
    marginBottom: 16,
  },
  listRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 16,
    paddingHorizontal: 16,
    gap: 12,
  },
  listTitle: {
    fontSize: 15,
    fontWeight: "600",
    color: colors.text,
  },
  listDivider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: "#E8E9ED",
    marginLeft: 50,
  },
  banner: {
    backgroundColor: colors.green,
    borderRadius: 14,
    padding: 18,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  bannerLabel: {
    color: colors.white,
    fontWeight: "700",
    fontSize: 15,
  },
  bannerPill: {
    backgroundColor: colors.white,
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  bannerPillText: {
    color: colors.green,
    fontWeight: "700",
    fontSize: 13,
  },
});
