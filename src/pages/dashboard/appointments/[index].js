import React, { useEffect, useState } from "react";
import Link from "next/link";
import axios from "axios";
import { useRouter } from "next/router";
import { FaArrowLeft, FaPen, FaTrashAlt } from "react-icons/fa";
import DashboardLayout from "../../../components/DashboardLayout";
import API_URL from "../../api/config";
import ConfirmModal from "../../../components/confirmModel";
import WhatsAppButton from "../../../components/WhatsAppButton";
import { fmtTime, dayStatus, STATUS_STYLE, STATUS_LABEL, VISIT_TYPES, OLD_VISIT_TYPES, PATIENT_STATUS, visitLabel, patientLabel, patientWarning } from "../../../utils/dashboard";

const domain = `${API_URL}`;
const singleReservstionUrl = `${domain}/api/reservation/appointments/`;

const FIELDS = [
  { key: "full_name", label: "Patient name", type: "text" },
  { key: "age", label: "Age", type: "number" },
  { key: "phone", label: "Phone", type: "text" },
  { key: "email", label: "Email", type: "email" },
  { key: "appointment_date", label: "Date", type: "date" },
  { key: "appointment_time", label: "Time", type: "time" },
];

const inputClass =
  "w-full rounded-xl border border-main-color/15 bg-cream px-4 py-2.5 text-sm outline-none focus:border-primary-color focus:ring-2 focus:ring-primary-color/30";

function Appointment() {
  const router = useRouter();
  // Works from the list link (?reservationId=) and from the address itself (/appointments/3)
  const reservationId = router.query.reservationId || router.query.index;
  const [reservationData, setReservationData] = useState(null);
  const [edit, setEdit] = useState(null);
  const [editMode, setEditMode] = useState(false);
  const [status, setStatus] = useState("loading"); // loading | ready | missing
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [confirmDelete, setConfirmDelete] = useState(false);

  useEffect(() => {
    if (!reservationId) return;
    axios
      .get(`${singleReservstionUrl}${reservationId}/`, {
        headers: { Authorization: localStorage.getItem("Token1") },
      })
      .then((res) => {
        setReservationData(res.data);
        setStatus("ready");
      })
      .catch(() => setStatus("missing"));
  }, [reservationId]);

  const startEdit = () => {
    setEdit({
      full_name: reservationData.full_name || "",
      phone: reservationData.phone || "",
      age: reservationData.age ?? "",
      appointment_date: reservationData.appointment_date || "",
      appointment_time: reservationData.appointment_time || "",
      email: reservationData.email || "",
      patient_status: reservationData.patient_status || "",
      visit_type: reservationData.visit_type || "",
      message: reservationData.message || "",
    });
    setError("");
    setEditMode(true);
  };

  const handleSave = async () => {
    setSaving(true);
    setError("");
    try {
      const payload = { ...edit, age: edit.age === "" ? null : edit.age, email: edit.email || null };
      const response = await axios.patch(`${singleReservstionUrl}${reservationId}/`, payload, {
        headers: { Authorization: localStorage.getItem("Token1") },
      });
      setReservationData(response.data);
      setEditMode(false);
    } catch (err) {
      const data = err.response?.data;
      setError(
        data && typeof data === "object"
          ? Object.values(data).flat().join(" ")
          : "Could not save the changes. Please try again."
      );
    } finally {
      setSaving(false);
    }
  };

  const [doctorName, setDoctorName] = useState("");
  const doctorId = reservationData?.doctor;
  useEffect(() => {
    if (!doctorId) return;
    axios
      .get(`${domain}/api/doctors/`, { headers: { Authorization: localStorage.getItem("Token1") } })
      .then((res) => setDoctorName(res.data.find((d) => d.id == doctorId)?.full_name || ""))
      .catch(() => {}); // the message just leaves the doctor out
  }, [doctorId]);

  const handleDelete = async () => {
    setConfirmDelete(false);
    setError("");
    try {
      await axios.delete(`${singleReservstionUrl}${reservationId}/`, {
        headers: { Authorization: localStorage.getItem("Token1") },
      });
      router.push("/dashboard/appointments");
    } catch (err) {
      setError("Could not delete the appointment. Please try again.");
    }
  };

  const shownStatus = reservationData ? dayStatus(reservationData.appointment_date) : null;
  const display = {
    appointment_time: fmtTime(reservationData?.appointment_time),
  };

  return (
    <DashboardLayout>
      <Link
        href="/dashboard/appointments"
        className="mb-6 inline-flex items-center gap-2 text-sm text-main-color/80 no-underline hover:text-primary-color"
      >
        <FaArrowLeft size={11} /> All appointments
      </Link>

      {status === "loading" && <p className="text-main-color/75">Loading…</p>}
      {status === "missing" && (
        <p className="rounded-2xl bg-white py-12 text-center text-main-color/75 shadow-sm">
          This appointment could not be found.
        </p>
      )}

      {status === "ready" && (
        <div className="max-w-3xl rounded-2xl bg-white p-6 shadow-sm sm:p-8">
          <div className="mb-6 flex flex-wrap items-start justify-between gap-4 border-b border-main-color/10 pb-6">
            <div>
              <p className="eyebrow mb-2">Appointment</p>
              <h1 className="mb-2 text-3xl text-main-color">{reservationData.full_name}</h1>
              <span className={`rounded-full px-3 py-0.5 text-xs font-medium ${STATUS_STYLE[shownStatus]}`}>
                {STATUS_LABEL[shownStatus]}
              </span>
            </div>
            {!editMode && (
              <div className="flex flex-wrap gap-2">
              <WhatsAppButton
                appointment={reservationData}
                doctorName={doctorName}
                label="WhatsApp reminder"
                className="inline-flex items-center gap-2 rounded-full border border-green-600/40 px-5 py-2 text-sm text-green-700 no-underline transition-colors hover:bg-green-50"
              />
              <button
                type="button"
                onClick={startEdit}
                className="inline-flex items-center gap-2 rounded-full border border-main-color/20 px-5 py-2 text-sm text-main-color transition-colors hover:border-primary-color hover:text-primary-color"
              >
                <FaPen size={11} /> Edit
              </button>
              <button
                type="button"
                onClick={() => setConfirmDelete(true)}
                aria-label="Delete appointment"
                title="Delete appointment"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-main-color/20 text-main-color transition-colors hover:border-red-300 hover:bg-red-50 hover:text-red-600"
              >
                <FaTrashAlt size={13} />
              </button>
              </div>
            )}
          </div>

          <dl className="mb-0 grid grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-2">
            {FIELDS.map(({ key, label, type }) => (
              <div key={key}>
                <dt className="mb-1 text-xs uppercase tracking-[0.2em] text-main-color/75">{label}</dt>
                <dd className="mb-0">
                  {editMode ? (
                    <input
                      type={type}
                      value={edit[key]}
                      onChange={(e) => setEdit({ ...edit, [key]: e.target.value })}
                      className={inputClass}
                    />
                  ) : (
                    <span className="text-main-color">
                      {(key === "appointment_time" ? display.appointment_time : reservationData[key]) || "—"}
                    </span>
                  )}
                </dd>
              </div>
            ))}
            {patientWarning(reservationData) && (
              <div className="sm:col-span-2 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-800">
                ⚠ {patientWarning(reservationData)}
              </div>
            )}
            <div className="sm:col-span-2">
              <dt className="mb-1 text-xs uppercase tracking-[0.2em] text-main-color/75">New or existing patient</dt>
              <dd className="mb-0">
                {editMode ? (
                  <select
                    value={edit.patient_status}
                    onChange={(e) => setEdit({ ...edit, patient_status: e.target.value })}
                    className={inputClass}
                  >
                    <option value="">Not set</option>
                    {PATIENT_STATUS.map((v) => (
                      <option key={v.key} value={v.key}>{v.label}</option>
                    ))}
                  </select>
                ) : (
                  <span className="text-main-color">{patientLabel(reservationData.patient_status) || "—"}</span>
                )}
              </dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="mb-1 text-xs uppercase tracking-[0.2em] text-main-color/75">Type of visit</dt>
              <dd className="mb-0">
                {editMode ? (
                  <select
                    value={edit.visit_type}
                    onChange={(e) => setEdit({ ...edit, visit_type: e.target.value })}
                    className={inputClass}
                  >
                    <option value="">Not set</option>
                    {OLD_VISIT_TYPES.filter((v) => v.key === edit.visit_type).map((v) => (
                      <option key={v.key} value={v.key}>{v.label} (old option)</option>
                    ))}
                    {VISIT_TYPES.map((v) => (
                      <option key={v.key} value={v.key}>{v.label}</option>
                    ))}
                  </select>
                ) : (
                  <span className="text-main-color">{visitLabel(reservationData.visit_type) || "—"}</span>
                )}
              </dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="mb-1 text-xs uppercase tracking-[0.2em] text-main-color/75">Message</dt>
              <dd className="mb-0">
                {editMode ? (
                  <textarea
                    rows={3}
                    value={edit.message}
                    onChange={(e) => setEdit({ ...edit, message: e.target.value })}
                    className={inputClass}
                  />
                ) : (
                  <span className="text-main-color">{reservationData.message || "—"}</span>
                )}
              </dd>
            </div>
          </dl>

          {error && (
            <p className="mb-0 mt-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {error}
            </p>
          )}

          {editMode && (
            <div className="mt-8 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setEditMode(false)}
                className="rounded-full border border-main-color/20 px-6 py-2.5 text-sm text-main-color hover:bg-cream"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={saving}
                onClick={handleSave}
                className="rounded-full bg-primary-color px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-dark-primary-color disabled:opacity-60"
              >
                {saving ? "Saving…" : "Save changes"}
              </button>
            </div>
          )}
        </div>
      )}

      <ConfirmModal
        show={confirmDelete}
        onHide={() => setConfirmDelete(false)}
        onConfirm={handleDelete}
        message={`Are you sure you want to delete ${reservationData?.full_name}?`}
      />
    </DashboardLayout>
  );
}

export default Appointment;
