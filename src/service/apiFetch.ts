/* eslint-disable no-constant-binary-expression */

const baseurl = "https://sky-scrapper.p.rapidapi.com" as string;

export const API_BASE_URL = baseurl;

// Define the types for options and configuration
type FetchOptions = RequestInit;

// Custom error class
export class FetchApiError extends Error {
  status: number;
  data: unknown;

  constructor(status: number, data: unknown) {
    super(`FetchApiError: ${status}`);
    this.status = status;
    this.data = data;
  }
}

// Global headers config
export const globalHeaders: Record<string, string> = {};

// Add new headers globally
export const setGlobalHeaders = (newHeaders: Record<string, string>) => {
  Object.assign(globalHeaders, newHeaders);
};

// Remove selected headers
export const removeGlobalHeaders = (headerKeys: string[]) => {
  headerKeys.forEach((key) => {
    delete globalHeaders[key];
  });
};

// Main apiFetch function
const apiFetch = async (
  endpoint: string,
  options: FetchOptions & { multipart?: boolean } = {}
) => {
  const { headers, multipart, ...restOptions } = options;
  const method = restOptions.method || "GET";

  const newHeaders = {
    Authorization: `Bearer ${localStorage.getItem("flight_app_token")}` || "",
  };
  Object.assign(globalHeaders, newHeaders);

  const config: FetchOptions = {
    headers: {
      ...(method !== "GET" &&
        !multipart && { "Content-Type": "application/json" }),
      ...globalHeaders,
      ...headers,
    },
    ...restOptions,
  };

  const url = `${API_BASE_URL}${endpoint}`;

  try {
    const response = await fetch(url, config);

    if (!response.ok) {
      const errorData = await response.json();
      throw new FetchApiError(response.status, errorData);
    }

    return response;
  } catch (error) {
    console.error("Error in apiFetch:", error);
    if (error instanceof FetchApiError) {
      console.log(error);
    }
    throw error;
  }
};

export default apiFetch;
