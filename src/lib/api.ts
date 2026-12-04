import type { ContactFormData, ContactSubmissionResult } from "@/types";

const API_BASE_URL = (
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000"
).replace(/\/+$/, "");

const REQUEST_TIMEOUT_MS = 10_000;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function readErrorMessage(payload: unknown): string {
  if (!isRecord(payload) || !isRecord(payload.error)) {
    return "Unable to send your message. Please try again later.";
  }

  const { code, message, details } = payload.error;

  if (code === "RATE_LIMITED") {
    return "Too many requests. Please wait a moment before trying again.";
  }

  if (code === "VALIDATION_ERROR") {
    if (
      Array.isArray(details) &&
      details.length > 0 &&
      isRecord(details[0]) &&
      typeof details[0].message === "string"
    ) {
      return details[0].message;
    }
    return "Please check the form details and try again.";
  }

  if (typeof message === "string" && message.length > 0) {
    return message;
  }

  return "Unable to send your message. Please try again later.";
}

/** POST the validated contact form to the portfolio API.
 * Only a confirmed 201 response with a saved message id counts as success. */
export async function submitContact(
  data: ContactFormData,
): Promise<ContactSubmissionResult> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  let response: Response;
  try {
    response = await fetch(`${API_BASE_URL}/api/contact`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
      signal: controller.signal,
    });
  } catch (error) {
    if (error instanceof DOMException && error.name === "AbortError") {
      throw new Error(
        "The request timed out. Please check your connection and try again.",
      );
    }
    throw new Error(
      "Could not reach the server. Please check your connection and try again.",
    );
  } finally {
    clearTimeout(timeout);
  }

  let payload: unknown = null;
  try {
    payload = await response.json();
  } catch {
    payload = null;
  }

  if (!response.ok) {
    throw new Error(readErrorMessage(payload));
  }

  if (
    !isRecord(payload) ||
    payload.success !== true ||
    !isRecord(payload.data)
  ) {
    throw new Error(
      "The server returned an unexpected response. Please try again later.",
    );
  }

  const { id, createdAt, notificationDelivered } = payload.data;
  if (
    typeof id !== "string" ||
    typeof createdAt !== "string" ||
    typeof notificationDelivered !== "boolean"
  ) {
    throw new Error(
      "The server returned an incomplete response. Please try again later.",
    );
  }

  return { id, createdAt, notificationDelivered };
}
