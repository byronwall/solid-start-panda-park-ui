// @refresh reload
import { createHandler, StartServer } from "@solidjs/start/server";
import { THEME_BOOT_SCRIPT } from "~/lib/app/theme-mode";

export default createHandler(() => (
  <StartServer
    document={({ assets, children, scripts }) => (
      <html lang="en">
        <head>
          <meta charset="utf-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1" />
          <link rel="icon" href={`${import.meta.env.BASE_URL}favicon.ico`} />
          {/* Before the styles, so dark mode never flashes light. */}
          <script innerHTML={THEME_BOOT_SCRIPT} />
          {assets}
        </head>
        <body>
          <div id="app">{children}</div>
          {scripts}
        </body>
      </html>
    )}
  />
));
