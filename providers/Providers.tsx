import React from "react";
import ReduxProvider from "@/redux/ReduxProvider";
import { RefetchProvider } from "@/context/RefetchContext";
import ToastProvider from "./ToastProvider";
import ThemeProviders from "./ThemeProvider";

const Providers = ({ children }: { children: React.ReactNode }) => {
  return (
    <ThemeProviders>
      <ReduxProvider>
        <RefetchProvider>
          {children}
          <ToastProvider />
        </RefetchProvider>
      </ReduxProvider>
    </ThemeProviders>
  );
};

export default Providers;
