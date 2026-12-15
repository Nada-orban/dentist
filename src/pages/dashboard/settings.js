import React from "react";
import { FaCog } from "react-icons/fa";
import DashboardLayout, { PageHeader } from "../../components/DashboardLayout";

// The full settings page is ready in components/SettingsPanel.js and will be switched on later.
function Settings() {
  return (
    <DashboardLayout>
      <PageHeader eyebrow="Clinic" title="Settings" />
      <div className="mx-auto flex max-w-xl flex-col items-center rounded-3xl bg-white px-6 py-16 text-center shadow-sm">
        <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-primary-color/15 text-primary-color">
          <FaCog size={26} />
        </div>
        <h2 className="mb-2 font-display text-3xl text-main-color">Coming soon</h2>
        <p className="mb-0 text-main-color/60">We're still working on this page. It will be available soon.</p>
      </div>
    </DashboardLayout>
  );
}

export default Settings;
