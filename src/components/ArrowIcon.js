// An arrow that points forward: right in English, left in Arabic (right to left reading).
// It slides a little in the reading direction when the parent has the class "group" and is hovered.
import React from "react";
import { FaArrowRight } from "react-icons/fa";

export default function ArrowIcon({ size = 16, className = "", slide = "group-hover:translate-x-1 rtl:group-hover:-translate-x-1" }) {
  return (
    <FaArrowRight
      size={size}
      aria-hidden="true"
      className={`shrink-0 rtl:-scale-x-100 transition-transform ${slide} ${className}`}
    />
  );
}
