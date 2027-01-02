import React, { useState } from "react";
import Modal from "react-bootstrap/Modal";
import { FaPhoneAlt, FaWhatsapp } from "react-icons/fa";
import { useT } from "../i18n";
import { whatsappNumber } from "./WhatsAppButton";

const TEXT = {
  en: { title: "How would you like to reach us?", call: "Call", whatsapp: "Message on WhatsApp", close: "Close" },
  ar: { title: "كيف تود التواصل معنا؟", call: "اتصال هاتفي", whatsapp: "رسالة على واتساب", close: "إغلاق" },
};

const option =
  "flex items-center justify-center gap-3 rounded-full border-[1px] border-solid px-6 py-3 text-sm font-medium no-underline transition-colors";

// The clinic's number: tapping it asks whether to call or to write on WhatsApp.
function PhoneChoice({ phone, className, children }) {
  const [open, setOpen] = useState(false);
  const { locale, dir } = useT();
  const text = TEXT[locale] || TEXT.en;
  const number = whatsappNumber(phone);
  const close = () => setOpen(false);

  return (
    <>
      <a
        href={`tel:${phone}`}
        className={className}
        aria-haspopup={number ? "dialog" : undefined}
        onClick={(e) => {
          if (!number) return;
          e.preventDefault();
          setOpen(true);
        }}
      >
        {children}
      </a>
      <Modal show={open} onHide={close} centered size="sm" aria-label={text.title} contentClassName="overflow-hidden !rounded-[24px] border-0">
        <div dir={dir} className="text-center">
          <div className="flex flex-col gap-3 bg-cream px-6 pb-[12px] pt-[24px]">
            <div className="mb-2">
              <p className="mb-0 font-display text-xl text-main-color">{text.title}</p>
            </div>
            <a
              href={`tel:${phone}`}
              onClick={close}
              className={`${option} border-primary-color bg-primary-color text-white hover:border-dark-primary-color hover:bg-dark-primary-color hover:text-white`}
            >
              <FaPhoneAlt /> {text.call}
            </a>
            <a
              href={`https://wa.me/${number}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={close}
              className={`${option} border-primary-color bg-[#fff] text-main-color hover:bg-primary-color hover:text-white`}
            >
              <FaWhatsapp size={18} /> {text.whatsapp}
            </a>
            <button type="button" onClick={close} className="border-0 bg-transparent py-1 text-sm text-main-color/70 hover:text-main-color">
              {text.close}
            </button>
          </div>
        </div>
      </Modal>
    </>
  );
}

export default PhoneChoice;
