import axios from "axios";

/**
 * Masks Plex tokens in text that is about to be logged.
 * Proxied Plex URLs carry the token as a query parameter (X-Plex-Token=...),
 * so request URLs must not be logged as-is.
 */
export function RedactPlexToken(text: string): string {
    return text.replace(/(x-plex-token=)[^&\s]+/gi, "$1REDACTED");
}

/**
 * Returns a value that is safe to pass to console.log/console.error for a caught error.
 * Axios errors include the full request config, headers included, so logging them
 * directly prints the user's X-Plex-Token. Those are reduced to a one-line summary;
 * any other error is returned unchanged.
 */
export function LoggableError(error: unknown): unknown {
    if (!axios.isAxiosError(error)) return error;

    const method = error.config?.method?.toUpperCase() ?? "";
    const url = error.config?.url ? RedactPlexToken(error.config.url) : "";
    const status = error.response?.status ? ` -> HTTP ${error.response.status}` : "";

    return `AxiosError: ${error.message} (${method} ${url}${status})`;
}
