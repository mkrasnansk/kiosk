"use client";
import { useI18n } from "@/locales/client";
import { useTheme } from "next-themes";
import { useState } from "react";
import { Form } from "react-bootstrap";

const ThemeSwitcher = () => {
  const t = useI18n();
  const { setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(
    resolvedTheme === "light" ? true : false
  );

  const handleToggleTheme = () => {
    console.log(resolvedTheme);

    setMounted(!mounted);
    setTheme(mounted ? "dark" : "light");
  };
  return (
    <label className="group flex p-3 leading-6 items-center md:justify-between hover:bg-surfaces-brand-subdued cursor-pointer w-4/5 rounded-xl">
      <div className="w-full flex items-center justify-between">
        <span className="text-sm text-texts-on-brand-subdued-dim"></span>
        <Form.Check
          onChange={handleToggleTheme} // prettier-ignore
          type="switch"
          id="custom-switch"
          checked={!mounted}
          label={mounted ? t("lightTheme") : t("darkTheme")}
        />
      </div>
    </label>
  );
};

export default ThemeSwitcher;
