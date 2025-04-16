import { RootProviders } from "@/components/root/RootProviders";
import { I18nProviderClient } from "@/locales/client";
// import { Toaster } from "react-hot-toast";

export default async function RootLayout({ params, children }) {
  const { locale } = await params;

  return (
    <I18nProviderClient locale={locale}>
      <RootProviders>{children}</RootProviders>
      {/* <Toaster
        toastOptions={{
          duration: 3000,
          className: "",
          style: {
            backgroundColor: "var(--surfaces-basic-intense)",
            padding: 0,
            margin: 0,
          },
        }}
      /> */}
    </I18nProviderClient>
  );
}
