import { useEffect, useState } from "react";
import { enableAnalytics, preferenceKey, readPreference, type Preference } from "../analytics";

export default function AnalyticsConsent() {
  const [choice, setChoice] = useState(readPreference);
  const [editing, setEditing] = useState(false);

  useEffect(() => {
    if (choice === "accepted") return enableAnalytics();
  }, [choice]);

  useEffect(() => {
    function sync(event: StorageEvent) {
      if (!event.key || event.key === preferenceKey) setChoice(readPreference());
    }
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);

  function choose(next: Preference) {
    try {
      localStorage.setItem(preferenceKey, next);
    } catch {
      // Keep the choice in React state when storage is unavailable.
    }
    setChoice(next);
    setEditing(false);
  }

  return (
    <>
      <button className="analytics-settings" onClick={() => setEditing(true)}>
        Analytics preferences
      </button>
      {(!choice || editing) && (
        <aside className="analytics-notice" aria-label="Analytics preferences">
          <p>May I use Google Analytics cookies to understand visits and interactions?
            You can change your choice in the footer.</p>
          <button onClick={() => choose("accepted")}>Accept</button>
          <button onClick={() => choose("rejected")}>Reject</button>
        </aside>
      )}
    </>
  );
}
