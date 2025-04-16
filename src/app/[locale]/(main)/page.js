import { IncrementComponent } from "@/components/IncrementComponent";
import { InfoProject, TestClientAPI } from "@/components/InfoProject";
import { LanguageToggler } from "@/components/LanguageToggler";
import { TestApiSus } from "@/components/rscSuspenseComponents/TestApi";
import ThemeSwitcher from "@/components/ThemeSwitcher";
import { Suspense } from "react";
import { Container, Stack } from "react-bootstrap";

export default async function FirstPage() {
  return (
    <Container>
      <Stack gap={5}>
        <InfoProject />
        <IncrementComponent />
        <Suspense fallback={<div>Loading</div>}>
          <TestApiSus />
        </Suspense>
        <TestClientAPI />
        <ThemeSwitcher />
        <LanguageToggler />
      </Stack>
    </Container>
  );
}
//EXAMPLE
//EXAMPLE
//EXAMPLE
//EXAMPLE
