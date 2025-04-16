import { RootProviders } from "@/components/root/RootProviders";
import { I18nProviderClient } from "@/locales/client";
import { Toaster } from "react-hot-toast";

export default async function RootLayout({ params, children }) {
  const { locale } = await params;

  return (
    <I18nProviderClient locale={locale}>
      <RootProviders>{children}</RootProviders>
      <Toaster
        toastOptions={{
          position: "top-right",
          duration: 3000,
          className: "",
          style: {
            backgroundColor: "var(--toast)",
            color: "var(--toast-text)",
            padding: 0,
            margin: 0,
          },
        }}
      />
    </I18nProviderClient>
  );
}
