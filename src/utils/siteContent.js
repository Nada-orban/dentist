// Text that staff edit from the website. The server keeps only what was edited;
// everything else keeps the text that ships with the site (i18n files and data/services.js).
//   const { content, isStaff, editMode } = useSiteContent();
import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/router";
import axios from "axios";
import API_URL from "../pages/api/config";
import { services as allServices, localizeService } from "../data/services";

const contentUrl = `${API_URL}/api/content/`;
const manageUrl = `${API_URL}/api/content/manage/`;
const meUrl = `${API_URL}/api/register/me/`;

const SiteContentContext = createContext({
  content: {},
  isStaff: false,
  editMode: false,
  setEditMode: () => {},
  saveKey: async () => {},
  resetKey: async () => {},
});

const authHeader = () => ({ Authorization: localStorage.getItem("Token1") || "" });

export function SiteContentProvider({ children }) {
  const router = useRouter();
  const [content, setContent] = useState({});
  const [isStaff, setIsStaff] = useState(false);
  const [editMode, setEditModeState] = useState(false);
  const checkedToken = useRef(null);

  // What staff edited earlier (public: anyone can read it).
  useEffect(() => {
    axios
      .get(contentUrl)
      .then((res) => setContent(res.data && typeof res.data === "object" ? res.data : {}))
      .catch(() => {}); // old server or offline: the built-in text stays
  }, []);

  // Is this visitor clinic staff? The server decides (it also checks on every save).
  useEffect(() => {
    const token = localStorage.getItem("Token1");
    if (!token) {
      checkedToken.current = null;
      setIsStaff(false);
      setEditModeState(false);
      return;
    }
    if (checkedToken.current === token) return;
    checkedToken.current = token;
    axios
      .get(meUrl, { headers: { Authorization: token } })
      .then((res) => {
        setIsStaff(Boolean(res.data.is_staff));
        setEditModeState(Boolean(res.data.is_staff) && localStorage.getItem("EditMode") === "1");
      })
      .catch(() => setIsStaff(false));
  }, [router.asPath]);

  const setEditMode = useCallback((on) => {
    setEditModeState(on);
    localStorage.setItem("EditMode", on ? "1" : "0");
  }, []);

  const saveKey = useCallback(async (key, value) => {
    await axios.put(manageUrl, { key, value }, { headers: authHeader() });
    setContent((c) => ({ ...c, [key]: value }));
  }, []);

  const resetKey = useCallback(async (key) => {
    await axios.delete(manageUrl, { headers: authHeader(), data: { key } });
    setContent((c) => {
      const next = { ...c };
      delete next[key];
      return next;
    });
  }, []);

  const value = useMemo(
    () => ({ content, isStaff, editMode: isStaff && editMode, setEditMode, saveKey, resetKey }),
    [content, isStaff, editMode, setEditMode, saveKey, resetKey]
  );
  return <SiteContentContext.Provider value={value}>{children}</SiteContentContext.Provider>;
}

export const useSiteContent = () => useContext(SiteContentContext);

export const serviceKey = (slug, locale) => `service:${slug}:${locale}`;
export const textKey = (locale, key) => `t:${locale}:${key}`;

// One service in the chosen language, with staff edits applied on top.
export const applyServiceEdits = (service, locale, content) => {
  const base = localizeService(service, locale);
  const edit = content?.[serviceKey(service.slug, locale)];
  return edit && typeof edit === "object" ? { ...base, ...edit } : base;
};

// Every service, ready to show.
export function useServices() {
  const { content } = useSiteContent();
  const { locale = "en" } = useRouter();
  return useMemo(() => allServices.map((s) => applyServiceEdits(s, locale, content)), [content, locale]);
}
