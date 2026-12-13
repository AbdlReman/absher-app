import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  ActivityIndicator,
  I18nManager,
  StyleSheet,
  View,
} from "react-native";
import * as SecureStore from "expo-secure-store";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Lang, TranslationKey, translations } from "./translations";
import { colors } from "../theme";

const LANG_KEY = "absher_lang";

type LanguageContextValue = {
  lang: Lang;
  /** Desired reading direction from language (Arabic = true) */
  isRTL: boolean;
  /**
   * Apply flexDirection:'row-reverse' when this is true.
   * XOR of desired RTL vs native I18nManager — avoids double-flip when
   * forceRTL left native stuck in the wrong direction.
   */
  flipLayout: boolean;
  setLang: (lang: Lang) => Promise<void>;
  t: (key: TranslationKey) => string;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

async function loadLang(): Promise<Lang> {
  try {
    const fromSecure = await SecureStore.getItemAsync(LANG_KEY);
    if (fromSecure === "ar" || fromSecure === "en") return fromSecure;
  } catch {
    /* fall through */
  }
  try {
    const fromAsync = await AsyncStorage.getItem(LANG_KEY);
    if (fromAsync === "ar" || fromAsync === "en") return fromAsync;
  } catch {
    /* keep default */
  }
  return "en";
}

async function persistLang(lang: Lang) {
  try {
    await SecureStore.setItemAsync(LANG_KEY, lang);
  } catch {
    /* ignore */
  }
  try {
    await AsyncStorage.setItem(LANG_KEY, lang);
  } catch {
    /* ignore */
  }
}

/** Keep native layout LTR; we mirror UI ourselves for Arabic */
function lockNativeLTR() {
  try {
    I18nManager.allowRTL(false);
    I18nManager.forceRTL(false);
  } catch {
    /* ignore */
  }
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");
  const [ready, setReady] = useState(false);
  // Re-read after lock so flipLayout stays accurate
  const [nativeRTL, setNativeRTL] = useState(I18nManager.isRTL);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      lockNativeLTR();
      if (!cancelled) setNativeRTL(I18nManager.isRTL);
      const saved = await loadLang();
      if (!cancelled) {
        setLangState(saved);
        setReady(true);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const setLang = useCallback(async (next: Lang) => {
    setLangState(next);
    await persistLang(next);
    // Do NOT call forceRTL — it sticks until process restart and breaks LTR
    lockNativeLTR();
    setNativeRTL(I18nManager.isRTL);
  }, []);

  const t = useCallback(
    (key: TranslationKey) =>
      translations[lang][key] ?? translations.en[key] ?? key,
    [lang]
  );

  const isRTL = lang === "ar";
  const flipLayout = isRTL !== nativeRTL;

  const value = useMemo(
    () => ({
      lang,
      isRTL,
      flipLayout,
      setLang,
      t,
    }),
    [lang, isRTL, flipLayout, setLang, t]
  );

  if (!ready) {
    return (
      <View style={bootStyles.boot}>
        <ActivityIndicator size="large" color={colors.green} />
      </View>
    );
  }

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  );
}

const bootStyles = StyleSheet.create({
  boot: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFFFFF",
  },
});

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return ctx;
}
