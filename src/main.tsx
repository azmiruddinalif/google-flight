import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { HelmetProvider } from "react-helmet-async";
import App from "./App.tsx";
import "./index.css";

import { GlobalHeaderProvider } from "@service/context/GlobalHeaderProvider.tsx";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter } from "react-router";

const queryClient = new QueryClient();

createRoot(document.getElementById("root")!).render(
  <HelmetProvider>
    <StrictMode>
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          <GlobalHeaderProvider>
            <App />
          </GlobalHeaderProvider>
        </BrowserRouter>
      </QueryClientProvider>
    </StrictMode>
  </HelmetProvider>
);
