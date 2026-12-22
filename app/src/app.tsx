import { Router } from "@solidjs/router";
import { MetaProvider, Title } from "@solidjs/meta";
import { FileRoutes } from "@solidjs/start/router";
import {
  ErrorBoundary,
  Suspense,
  createSignal,
  onCleanup,
  onMount,
} from "solid-js";
import { ConsoleLogCaptureProvider } from "./components/ui";
import { GlobalErrorOverlay } from "./components/errors/GlobalErrorOverlay";
import { whenHydrationSettles } from "./lib/app/hydration-settled";

import "./index.css";

type ClientExceptionState = {
  source: "error" | "unhandledrejection";
  error: unknown;
};

// Chrome, Firefox and Safari wordings, and Vite's CSS preload.
const CHUNK_LOAD_ERROR =
  /dynamically imported module|module script failed|Unable to preload CSS/i;

export default function App() {
  const [clientException, setClientException] =
    createSignal<ClientExceptionState | null>(null);
  const serverBase = import.meta.env.SERVER_BASE_URL || "/";
  const routerBase =
    serverBase === "/" ? "/" : serverBase.replace(/\/+$/, "");

  onMount(() => {
    // Browser tests wait for this. A click before it can land on server markup
    // that has no handlers yet.
    onCleanup(
      whenHydrationSettles(document.getElementById("app") ?? document, () => {
        document.documentElement.dataset.appHydrated = "true";
      }),
    );
    const handleError = (event: ErrorEvent) => {
      // The browser delivers some resize notices one frame late. Nothing broke.
      if (event.message.includes("ResizeObserver loop")) return;
      setClientException({
        source: "error",
        error: event.error || event.message || "Unknown client error",
      });
    };
    const handleUnhandledRejection = (event: PromiseRejectionEvent) => {
      // A link preload failed, as it does offline. Opening that route still
      // reaches the ErrorBoundary.
      if (CHUNK_LOAD_ERROR.test(String(event.reason))) return;
      setClientException({
        source: "unhandledrejection",
        error: event.reason || "Unhandled promise rejection",
      });
    };

    window.addEventListener("error", handleError);
    window.addEventListener("unhandledrejection", handleUnhandledRejection);

    onCleanup(() => {
      window.removeEventListener("error", handleError);
      window.removeEventListener("unhandledrejection", handleUnhandledRejection);
    });
  });

  return (
    <MetaProvider>
      {/* The default. A route can set its own <Title>. */}
      <Title>Starter</Title>
      <Router
        base={routerBase}
        root={(props) => (
          <ErrorBoundary
            fallback={(error, reset) => (
              <GlobalErrorOverlay
                title="Something went wrong"
                message="An unexpected error interrupted the app. You can retry or reload the page."
                error={error}
                secondaryActionLabel="Reload page"
                onSecondaryAction={() => {
                  window.location.reload();
                }}
                primaryActionLabel="Try again"
                onPrimaryAction={() => {
                  setClientException(null);
                  reset();
                }}
              />
            )}
          >
            <Suspense>{props.children}</Suspense>
            <GlobalErrorOverlay
              title="Client exception"
              message="The page resumed with a stale connection and hit an uncaught client error."
              error={clientException()?.error}
              open={() => clientException() !== null}
              secondaryActionLabel="Dismiss"
              onSecondaryAction={() => {
                setClientException(null);
              }}
              primaryActionLabel="Reload page"
              onPrimaryAction={() => {
                window.location.reload();
              }}
            />
          </ErrorBoundary>
        )}
      >
        <FileRoutes />
        <ConsoleLogCaptureProvider />
      </Router>
    </MetaProvider>
  );
}
