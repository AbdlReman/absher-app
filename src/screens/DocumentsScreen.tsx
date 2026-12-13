import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import ResidentIdCard from "../components/ResidentIdCard";
import { photoUrl, UserProfile } from "../api";
import { colors } from "../theme";

type Props = {
  user: UserProfile;
  onBack: () => void;
};

export default function DocumentsScreen({ user, onBack }: Props) {
  const documentUri = photoUrl(user.document);
  const document2Uri = photoUrl(user.document2);
  const docs = [documentUri, document2Uri].filter(Boolean) as string[];
  const updated = new Date().toLocaleString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });

  return (
    <View style={styles.root}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} hitSlop={12}>
          <Text style={styles.back}>‹</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Digital Documents</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.updated}>
          Last updated: {updated}. Pull to update.
        </Text>

        <Text style={styles.section}>Resident ID</Text>
        {docs.length >= 2 ? (
          <View style={styles.docRow}>
            {docs.map((uri) => (
              <View key={uri} style={styles.docImageWrapHalf}>
                <Image
                  source={{ uri }}
                  style={styles.docImageHalf}
                  resizeMode="contain"
                />
              </View>
            ))}
          </View>
        ) : docs[0] ? (
          <View style={styles.docImageWrap}>
            <Image
              source={{ uri: docs[0] }}
              style={styles.docImage}
              resizeMode="contain"
            />
          </View>
        ) : null}
        <ResidentIdCard user={user} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  header: {
    paddingTop: 48,
    paddingHorizontal: 16,
    paddingBottom: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  back: {
    fontSize: 28,
    color: colors.green,
    fontWeight: "300",
    lineHeight: 28,
  },
  title: {
    fontSize: 17,
    fontWeight: "700",
    color: colors.text,
  },
  scroll: {
    padding: 16,
    paddingBottom: 40,
  },
  updated: {
    textAlign: "center",
    color: colors.textMuted,
    fontSize: 12,
    marginBottom: 18,
  },
  section: {
    fontSize: 15,
    fontWeight: "700",
    color: colors.text,
    marginBottom: 10,
  },
  docImageWrap: {
    backgroundColor: colors.white,
    borderRadius: 16,
    overflow: "hidden",
    marginBottom: 14,
    borderWidth: 1,
    borderColor: colors.border,
  },
  docRow: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 14,
  },
  docImageWrapHalf: {
    flex: 1,
    backgroundColor: colors.white,
    borderRadius: 16,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: colors.border,
  },
  docImage: {
    width: "100%",
    height: 220,
    backgroundColor: "#F8F8F8",
  },
  docImageHalf: {
    width: "100%",
    height: 180,
    backgroundColor: "#F8F8F8",
  },
});
