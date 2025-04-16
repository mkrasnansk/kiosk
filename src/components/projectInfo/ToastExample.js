"use client";
import React from "react";
import toast from "react-hot-toast";
import ToastNotificiation from "../ToastNotification";
import { useI18n } from "@/locales/client";
import { Button } from "react-bootstrap";

export const ToastExample = () => {
  const t = useI18n();

  const handleOpenToast = () => {
    toast((x) => (
      <ToastNotificiation
        title={t("toast.showTitle")}
        message={t(`toast.showMsg`)}
        t={x}
        icon={true}
        state={"ok"}
      />
    ));
  };

  return (
    <div>
      <Button type="button" onClick={handleOpenToast}>
        Show toast
      </Button>
    </div>
  );
};
