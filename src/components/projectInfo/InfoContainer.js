import { IncrementComponent } from "@/components/projectInfo/IncrementComponent";
import {
    InfoProject,
    TestClientAPI,
} from "@/components/projectInfo/InfoProject";
import { LanguageToggler } from "@/components/projectInfo/LanguageToggler";
import { TestApiSus } from "@/components/projectInfo/rscSuspenseComponents/TestApi";
import ThemeSwitcher from "@/components/projectInfo/ThemeSwitcher";
import { ToastExample } from "@/components/projectInfo/ToastExample";
import { Suspense } from "react";
import { Stack } from "react-bootstrap";

export const InfoContainer = () => {
  return (
    <Stack gap={5}>
      <InfoProject />
      <IncrementComponent />
      <Suspense fallback={<div>Loading</div>}>
        <TestApiSus />
      </Suspense>
      <div className="border-bottom"></div>
      <TestClientAPI />
      <div className="border-bottom"></div>
      <ThemeSwitcher />
      <div className="border-bottom"></div>
      <LanguageToggler />
      <div className="border-bottom"></div>
      <ToastExample />
    </Stack>
  );
};
