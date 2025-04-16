import { ReduxProvider } from "./ReduxProvider";
import { ThemeProviderTw } from "./ThemeProviderTw";

export const RootProviders = async ({ children }) => {
  return (
    <ReduxProvider>
      <ThemeProviderTw>{children}</ThemeProviderTw>
    </ReduxProvider>
  );
};
