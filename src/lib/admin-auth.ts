import { PROTOTYPE_DEMO_CREDENTIALS } from "@/lib/constants";

const ADMIN_STORAGE_KEY = "nigrani_admin_authenticated";

export function checkIsAdminAuthenticated(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return sessionStorage.getItem(ADMIN_STORAGE_KEY) === "true" || localStorage.getItem(ADMIN_STORAGE_KEY) === "true";
  } catch {
    return false;
  }
}

export function loginAdmin(id: string, pass: string, remember: boolean = false): { success: boolean; error?: string } {
  const cleanId = id.trim().toLowerCase();
  const cleanPass = pass.trim();

  const validIds = [
    PROTOTYPE_DEMO_CREDENTIALS.username.toLowerCase(),
    "admin",
    "evaluator",
  ];

  if (validIds.includes(cleanId) && cleanPass === PROTOTYPE_DEMO_CREDENTIALS.password) {
    if (typeof window !== "undefined") {
      sessionStorage.setItem(ADMIN_STORAGE_KEY, "true");
      if (remember) {
        localStorage.setItem(ADMIN_STORAGE_KEY, "true");
      }
      window.dispatchEvent(new Event("nigrani_admin_auth_change"));
    }
    return { success: true };
  }
  return { success: false, error: "Invalid Prototype ID or Password. Please check provided demo credentials." };
}


export function logoutAdmin(): void {
  if (typeof window !== "undefined") {
    sessionStorage.removeItem(ADMIN_STORAGE_KEY);
    localStorage.removeItem(ADMIN_STORAGE_KEY);
    window.dispatchEvent(new Event("nigrani_admin_auth_change"));
  }
}
