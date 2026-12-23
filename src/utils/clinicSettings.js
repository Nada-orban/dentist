import { useEffect, useState } from "react";
import axios from "axios";
import API_URL from "../pages/api/config";

// What the server says about the clinic and its booking rules (public, no login needed).
export const DEFAULT_SETTINGS = {
  clinic_name: "",
  clinic_phone: "",
  clinic_email: "",
  clinic_address: "",
  opening_hours: "",
  booking_enabled: true,
  slot_minutes: 60,
  max_days_ahead: 60,
};

export function useClinicSettings() {
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    const load = () =>
      axios
        .get(`${API_URL}/api/reservation/settings/`)
        .then((res) => setSettings({ ...DEFAULT_SETTINGS, ...res.data }))
        .catch(() => {}) // old server or offline: keep the defaults
        .finally(() => setLoaded(true));
    load();
    // Staff edited the clinic details from the website: show the new values everywhere.
    window.addEventListener("clinic-settings-changed", load);
    return () => window.removeEventListener("clinic-settings-changed", load);
  }, []);
  return { settings, loaded };
}
