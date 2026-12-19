import { isAxiosError } from "axios";

// Message sent by our API, or a general one when the server did not answer.
export const getErrorMessage = (err: unknown): string => {
  const message = isAxiosError<{ message?: string }>(err)
    ? err.response?.data?.message
    : undefined;
  return message || "Something went wrong. Please try again.";
};
