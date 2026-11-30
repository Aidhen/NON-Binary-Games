/**
 * Where the backend is: the socket, the wake-up request and the feedback form all talk to this address.
 * In production the variable is required: the same value feeds the CSP, so a silent localhost default would
 * ship a broken site that looks fine. Development and tests keep the localhost default.
 */
export const backendUrl = (): string => {
  const url = process.env.NEXT_PUBLIC_SOCKET_URL;
  if (url) return url;
  if (process.env.NODE_ENV === "production") throw new Error("NEXT_PUBLIC_SOCKET_URL is missing: set it to the address of the backend before building.");
  return "http://localhost:4000";
};
