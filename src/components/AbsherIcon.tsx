import { Image, ImageStyle, StyleProp } from "react-native";

const ICONS = {
  car: require("../../assets/icons/car.png"),
  fingerprint: require("../../assets/icons/ic_finger.png"),
  map: require("../../assets/icons/map.png"),
  box: require("../../assets/icons/ic_delevery.png"),
  traffic: require("../../assets/icons/traffic.png"),
  weapons: require("../../assets/icons/weapons.png"),
  home: require("../../assets/icons/home.png"),
  services: require("../../assets/icons/services.png"),
  family: require("../../assets/icons/family.png"),
  workers: require("../../assets/icons/workers.png"),
  other: require("../../assets/icons/other.png"),
  search: require("../../assets/icons/s1.png"),
  settings: require("../../assets/icons/set2.png"),
  bell: require("../../assets/icons/not3.png"),
  chat: require("../../assets/icons/chat.png"),
  key: require("../../assets/icons/key.png"),
  passport: require("../../assets/icons/ic_dd.png"),
  idcard: require("../../assets/icons/ic_card.png"),
  visa: require("../../assets/icons/visa.png"),
  license: require("../../assets/icons/license.png"),
  user: require("../../assets/icons/ic_ppr.png"),
  qr: require("../../assets/icons/ic_qr.png"),
  history: require("../../assets/icons/ic_new.png"),
  kiosk: require("../../assets/icons/ic_usb.png"),
  locker: require("../../assets/icons/ic_locker.png"),
  visitors: require("../../assets/icons/ic_pass.png"),
  clock: require("../../assets/icons/ic_time.png"),
} as const;

export type IconName = keyof typeof ICONS;

type Props = {
  name: IconName;
  size?: number;
  style?: StyleProp<ImageStyle>;
};

export default function AbsherIcon({ name, size = 28, style }: Props) {
  return (
    <Image
      source={ICONS[name]}
      style={[{ width: size, height: size }, style]}
      resizeMode="contain"
    />
  );
}
