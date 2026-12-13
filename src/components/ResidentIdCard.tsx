import { View, Text, Image, StyleSheet } from "react-native";
import { photoUrl, UserProfile } from "../api";
import { colors } from "../theme";

type Props = {
  user: UserProfile;
  compact?: boolean;
};

function Field({ label, value }: { label: string; value?: string }) {
  if (!value) return null;
  return (
    <View style={styles.field}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <Text style={styles.fieldValue}>{value}</Text>
    </View>
  );
}

export default function ResidentIdCard({ user, compact }: Props) {
  const imageUri = photoUrl(user.photo);

  return (
    <View style={[styles.card, compact && styles.cardCompact]}>
      <View style={styles.topRow}>
        <Text style={styles.version}>
          {user.versionNumber || "Version 1"}
        </Text>
        <Text style={styles.cardTitle}>
          {user.identityType || "Resident ID"}
        </Text>
      </View>

      <View style={styles.body}>
        <View style={styles.leftCol}>
          {imageUri ? (
            <Image source={{ uri: imageUri }} style={styles.photo} />
          ) : (
            <View style={[styles.photo, styles.photoPlaceholder]}>
              <Image
                source={require("../../assets/brand/absher-logo.jpg")}
                style={styles.photoLogo}
                resizeMode="contain"
              />
            </View>
          )}
          <View style={styles.qrBox}>
            <Text style={styles.qrText}>QR</Text>
          </View>
          <View style={styles.barcode}>
            {Array.from({ length: 18 }).map((_, i) => (
              <View
                key={i}
                style={[
                  styles.bar,
                  { width: i % 3 === 0 ? 2 : 1, height: 18 + (i % 4) },
                ]}
              />
            ))}
          </View>
        </View>

        <View style={styles.rightCol}>
          <Text style={styles.nameEn}>{user.fullName}</Text>
          <Text style={styles.idNumber}>{user.username}</Text>

          <Field label="Date of Birth" value={user.dateOfBirth} />
          <Field label="Gender" value={user.gender} />
          <Field label="Nationality" value={user.nationality} />
          {!compact ? (
            <>
              <Field label="Religion" value={user.religion} />
              <Field label="Marital Status" value={user.maritalStatus} />
              <Field label="Blood Type" value={user.bloodType} />
              <Field label="Occupation" value={user.occupation} />
              <Field label="Employer ID" value={user.employerId} />
              <Field label="Employer" value={user.employerName} />
              <Field label="Place of Issue" value={user.placeOfIssue} />
              <Field label="Place of Work" value={user.placeOfWork} />
              <Field label="City" value={user.city} />
              <Field label="Address" value={user.address} />
              <Field label="Passport No." value={user.passportNumber} />
              <Field label="Issue Date" value={user.issueDate} />
            </>
          ) : null}
          <Field label="Expiry Date" value={user.expiryDate} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: "#E8E4D9",
    overflow: "hidden",
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 3 },
    elevation: 2,
  },
  cardCompact: {
    minHeight: 160,
  },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  version: {
    fontSize: 11,
    color: colors.textMuted,
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: colors.gold,
  },
  body: {
    flexDirection: "row",
    gap: 12,
  },
  leftCol: {
    width: 88,
    alignItems: "center",
  },
  photo: {
    width: 78,
    height: 92,
    borderRadius: 6,
    backgroundColor: "#F3F4F6",
  },
  photoPlaceholder: {
    alignItems: "center",
    justifyContent: "center",
  },
  photoLogo: {
    width: 40,
    height: 40,
  },
  qrBox: {
    marginTop: 8,
    width: 56,
    height: 56,
    borderWidth: 1,
    borderColor: "#111",
    alignItems: "center",
    justifyContent: "center",
  },
  qrText: {
    fontSize: 11,
    fontWeight: "700",
  },
  barcode: {
    marginTop: 6,
    flexDirection: "row",
    alignItems: "flex-end",
    gap: 1,
    height: 22,
  },
  bar: {
    backgroundColor: "#111",
  },
  rightCol: {
    flex: 1,
  },
  nameEn: {
    textAlign: "right",
    fontSize: 13,
    fontWeight: "700",
    color: colors.text,
  },
  idNumber: {
    textAlign: "right",
    fontSize: 13,
    fontWeight: "700",
    color: colors.green,
    marginVertical: 6,
  },
  field: {
    marginBottom: 4,
    alignItems: "flex-end",
  },
  fieldLabel: {
    fontSize: 10,
    color: colors.textMuted,
  },
  fieldValue: {
    fontSize: 12,
    fontWeight: "600",
    color: colors.text,
  },
});
