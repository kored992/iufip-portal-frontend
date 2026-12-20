export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? "/api/v1";
const mockApiRequested = process.env.NEXT_PUBLIC_API_MOCKS === "1";
const isProduction = process.env.NODE_ENV === "production";

// Fail closed: mock handlers must never be active in a production build, even if
// the public flag is accidentally set at build time.
export const USE_API_MOCKS = mockApiRequested && !isProduction;
