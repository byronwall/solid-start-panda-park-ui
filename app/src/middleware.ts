import { createMiddleware } from "@solidjs/start/middleware";
import { SESSION_COOKIE, parseCookies } from "~/lib/account/session";
import { getUserBySessionId } from "~/lib/account/store";
import { logAnalyticsRequest, shouldTrackAnalyticsPath } from "~/lib/admin/analytics";

const parseByteLength = (value: string | null | undefined) => {
  const parsed = Number(value ?? 0);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
};

const getIp = (headers: Headers) =>
  headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
  headers.get("x-real-ip") ||
  undefined;

const getAnalyticsUser = async (cookieHeader: string | null) => {
  const sessionId = parseCookies(cookieHeader).get(SESSION_COOKIE);
  const user = await getUserBySessionId(sessionId);
  return user ? { userId: user.id, userEmail: user.email } : {};
};

export default createMiddleware([
  async (event, next) => {
    const startedAtMs = Date.now();
    const response = await next();

    const { headers, method, url } = event.req;
    const { pathname, search } = new URL(url);
    if (!shouldTrackAnalyticsPath(pathname)) return response;

    // Pages come back as a stream, so their status and headers are on the event.
    const sent = response instanceof Response ? response : event.res;
    const completedAtMs = Date.now();
    logAnalyticsRequest({
      startedAt: new Date(startedAtMs).toISOString(),
      completedAt: new Date(completedAtMs).toISOString(),
      method,
      path: pathname,
      query: search,
      status: sent.status ?? 200,
      durationMs: completedAtMs - startedAtMs,
      requestBytes: parseByteLength(headers.get("content-length")),
      responseBytes: parseByteLength(sent.headers.get("content-length")),
      ...(await getAnalyticsUser(headers.get("cookie"))),
      ip: getIp(headers),
      userAgent: headers.get("user-agent") ?? undefined,
      referer: headers.get("referer") ?? undefined,
      contentType: headers.get("content-type") ?? undefined,
      responseContentType: sent.headers.get("content-type") ?? undefined,
    });
    return response;
  },
]);
