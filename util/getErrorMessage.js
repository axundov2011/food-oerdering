// Message sent by our API, or a general one when the server did not answer.
export const getErrorMessage = (err) =>
  err?.response?.data?.message || "Something went wrong. Please try again.";
