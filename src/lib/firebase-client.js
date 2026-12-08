// Browser-only (used by /admin). No popup/redirect resolver => no extra iframe/gapi scripts, nothing loads on the public site.
import { initializeApp, getApps } from "firebase/app";
import { initializeAuth, getAuth, indexedDBLocalPersistence, browserLocalPersistence } from "firebase/auth";

const cfg = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};
export const fbReady = !!(cfg.apiKey && cfg.projectId);

export function fbAuth() {
  const app = getApps()[0] || initializeApp(cfg);
  try { return initializeAuth(app, { persistence: [indexedDBLocalPersistence, browserLocalPersistence] }); } catch { return getAuth(app); }
}
