"use client";
import React, { useRef } from "react";
import toast from "react-hot-toast";
import {
  CheckCircleIcon,
  InformationCircleIcon,
  ExclamationTriangleIcon,
} from "@heroicons/react/24/outline";
import { XMarkIcon } from "@heroicons/react/20/solid";
import { cn } from "@/utils/methods";

export const showToast = (t, message, type) => {
  toast((tt) => (
    <ToastNotificiation
      title={type === "error" ? t("toast.error") : t("toast.success")}
      message={message}
      t={tt}
      state={type}
    />
  ));
};

export const ToastNotificiation = ({ t, title, message, icon, state }) => {
  const possibleStates = ["ok", "info", "error", "warning"];

  const toastTitle = useRef(title !== undefined ? title : "Title");
  const toastMessage = useRef(
    message !== undefined ? message : "Example message"
  );
  const toastState = useRef(possibleStates.includes(state) ? state : "error");
  const toastIcon = useRef(
    <CheckCircleIcon className="w-50 text-success" aria-hidden="true" />
  );

  return (
    <div className={`${t.visible ? "fade show" : "fade"}  d-flex  w-100 `}>
      <div className="w-25">{toastIcon.current}</div>
      <div className=" w-50" >
        <p
          className={cn("overflow-hidden fs-6 fw-semibold text-truncate", {
            "text-success": toastState.current === "ok",
            "text-danger": toastState.current === "error",
          })}
        >
          {toastTitle.current}
        </p>
        <p className="mt-1 overflow-hidden small   dark:text-white">
          {toastMessage.current}
        </p>
      </div>
      <div className="w-25 text-end">
        <button
          aria-label="Close"
          type="button"
          className="btn-close"
          onClick={() => toast.dismiss(t.id)}
        ></button>
      </div>
    </div>
  );
};

export default ToastNotificiation;
