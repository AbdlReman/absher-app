import * as SecureStore from "expo-secure-store";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { API_URL } from "./config";

const TOKEN_KEY = "absher_user_token";
const SESSION_KEY = "absher_session_verified";

async function storageSet(key: string, value: string) {
  let secureOk = false;
  try {
    await SecureStore.setItemAsync(key, value);
    secureOk = true;
  } catch {
    // SecureStore can fail without a device lock screen
  }
  try {
    await AsyncStorage.setItem(key, value);
  } catch {
    if (!secureOk) throw new Error("Unable to save session");
  }
}

async function storageGet(key: string): Promise<string | null> {
  try {
    const fromSecure = await SecureStore.getItemAsync(key);
    if (fromSecure) return fromSecure;
  } catch {
    // fall through to AsyncStorage
  }
  try {
    return await AsyncStorage.getItem(key);
  } catch {
    return null;
  }
}

async function storageRemove(key: string) {
  try {
    await SecureStore.deleteItemAsync(key);
  } catch {
    // ignore
  }
  try {
    await AsyncStorage.removeItem(key);
  } catch {
    // ignore
  }
}

export async function saveToken(token: string) {
  await storageSet(TOKEN_KEY, token);
}

export async function getToken(): Promise<string | null> {
  return storageGet(TOKEN_KEY);
}

export async function clearToken() {
  await storageRemove(TOKEN_KEY);
  await storageRemove(SESSION_KEY);
}

/** Mark OTP verification complete — required for session restore */
export async function markSessionVerified() {
  await storageSet(SESSION_KEY, "1");
}

export async function isSessionVerified(): Promise<boolean> {
  const value = await storageGet(SESSION_KEY);
  return value === "1";
}

export type UserProfile = {
  id: string;
  fullName: string;
  username: string;
  phone: string;
  photo?: string;
  document?: string;
  document2?: string;
  notes?: string;
  dateOfBirth?: string;
  gender?: string;
  nationality?: string;
  religion?: string;
  maritalStatus?: string;
  bloodType?: string;
  occupation?: string;
  employerId?: string;
  employerName?: string;
  placeOfIssue?: string;
  placeOfWork?: string;
  city?: string;
  address?: string;
  passportNumber?: string;
  identityType?: string;
  issueDate?: string;
  expiryDate?: string;
  versionNumber?: string;
};

async function readJson(res: Response) {
  const text = await res.text();
  try {
    return text ? JSON.parse(text) : {};
  } catch {
    throw new Error(`Server error (${res.status}). Check API: ${API_URL}`);
  }
}

/** Login with Username / ID Number + password */
export async function login(
  username: string,
  password: string
): Promise<{ token: string; user: UserProfile }> {
  let res: Response;
  try {
    res = await fetch(`${API_URL}/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        username: username.trim().toLowerCase(),
        password,
      }),
    });
  } catch {
    throw new Error(
      `Cannot reach server. Check internet / API URL:\n${API_URL}`
    );
  }

  const data = await readJson(res);
  if (!res.ok) {
    throw new Error(data.error || `Login failed (${res.status})`);
  }

  if (data.role !== "user") {
    throw new Error("Use mobile user ID (not admin email)");
  }

  if (!data.token || !data.user) {
    throw new Error("Login response incomplete");
  }

  return { token: data.token, user: data.user };
}

/** Fetch current user profile */
export async function fetchMe(token: string): Promise<UserProfile> {
  let res: Response;
  try {
    res = await fetch(`${API_URL}/api/users/me`, {
      headers: { Authorization: `Bearer ${token}` },
    });
  } catch {
    throw new Error(`Cannot reach server:\n${API_URL}`);
  }

  const data = await readJson(res);
  if (!res.ok) {
    const err = new Error(data.error || "Failed to load profile") as Error & {
      status?: number;
    };
    err.status = res.status;
    throw err;
  }

  return data.user;
}

/** Build absolute photo URL from relative path */
export function photoUrl(path?: string): string | undefined {
  if (!path) return undefined;
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  return `${API_URL}${path.startsWith("/") ? "" : "/"}${path}`;
}

/** Mask phone for OTP screen, e.g. *******1234 */
export function maskPhone(phone?: string): string {
  const digits = String(phone || "").replace(/\D/g, "");
  if (digits.length < 4) return "*******";
  return `${"*".repeat(Math.max(7, digits.length - 4))}${digits.slice(-4)}`;
}
