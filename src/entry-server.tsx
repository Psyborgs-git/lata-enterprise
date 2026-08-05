import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";

import ServerApp from "./App.server";

/** Renders one route at build time; the client hydrates it after load. */
export function render(url: string) {
  const html = renderToString(
    <StrictMode>
      <HelmetProvider>
        <StaticRouter location={url}>
          <ServerApp />
        </StaticRouter>
      </HelmetProvider>
    </StrictMode>,
  );

  return { html };
}
