import React, { useEffect, useState } from "react";
import axios from "axios";
import { FaPhoneAlt } from "react-icons/fa";
import { IoMail } from "react-icons/io5";
import DashboardLayout, { PageHeader } from "../../components/DashboardLayout";
import API_URL from "../api/config";

// Messages visitors sent from the contact page. Clinic staff only (the server checks).
function Messages() {
  const [messages, setMessages] = useState([]);
  const [state, setState] = useState("loading"); // loading | ready | denied | failed

  useEffect(() => {
    axios
      .get(`${API_URL}/api/contact/`, { headers: { Authorization: localStorage.getItem("Token1") } })
      .then((res) => {
        setMessages(res.data);
        setState("ready");
      })
      .catch((err) => setState(err.response?.status === 403 ? "denied" : "failed"));
  }, []);

  const notice = {
    loading: "Loading messages…",
    denied: "Only clinic staff can read messages.",
    failed: "We couldn't load the messages. Please refresh the page.",
    ready: messages.length === 0 ? "No messages yet." : "",
  }[state];

  return (
    <DashboardLayout>
      <PageHeader eyebrow="Website" title="Messages" subtitle="Sent from the contact page, newest first" />
      {notice ? (
        <p className="rounded-2xl bg-white py-12 text-center text-main-color/75 shadow-sm">{notice}</p>
      ) : (
        <div className="flex max-w-3xl flex-col gap-4">
          {messages.map((m) => (
            <article key={m.id} className="rounded-2xl bg-white p-5 shadow-sm">
              <header className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="mb-0 font-display text-xl text-main-color" dir="auto">{m.full_name}</h3>
                <time className="text-xs text-main-color/75">{new Date(m.created_at).toLocaleString("en-US")}</time>
              </header>
              <p className="mb-3 whitespace-pre-wrap text-sm text-main-color" dir="auto">{m.message}</p>
              <div className="flex flex-wrap gap-x-6 gap-y-1 border-t border-main-color/10 pt-3 text-sm">
                {m.phone && (
                  <a href={`tel:${m.phone}`} className="inline-flex items-center gap-2 text-main-color no-underline hover:text-primary-color">
                    <FaPhoneAlt size={11} className="text-primary-color" /> {m.phone}
                  </a>
                )}
                {m.email && (
                  <a href={`mailto:${m.email}`} className="inline-flex items-center gap-2 text-main-color no-underline hover:text-primary-color">
                    <IoMail className="text-primary-color" /> {m.email}
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </DashboardLayout>
  );
}

export default Messages;
