export const TOKEN_KEY = "coddle_token";
export const USER_KEY = "coddle_user";
export const SESSION_EVENT = "coddle-session-change";

export function subscribeToSession(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(SESSION_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(SESSION_EVENT, callback);
  };
}
