"use client";
import { useChangeLocale, useCurrentLocale } from "@/locales/client";
import { Dropdown } from "react-bootstrap";

export const LanguageToggler = () => {
  const changeLocale = useChangeLocale({ preserveSearchParams: true });
    const locale = useCurrentLocale();

  return (
    <Dropdown>
      <Dropdown.Toggle variant="success" id="dropdown-basic">
        {locale}
      </Dropdown.Toggle>

      <Dropdown.Menu>
        <Dropdown.Item onClick={() => changeLocale("sk")}>
          sk
        </Dropdown.Item>
        <Dropdown.Item onClick={() => changeLocale("cz")}>
          cz
        </Dropdown.Item>
        <Dropdown.Item onClick={() => changeLocale("en")}>
          en
        </Dropdown.Item>
      </Dropdown.Menu>
    </Dropdown>
  );
};
