import apiFetch from "@service/apiFetch";
import { endpoints } from "@service/endpoints";

interface searchFlights {
  originSkyId: string;
  destinationSkyId: string;
  originEntityId: string;
  destinationEntityId: string;
  date: string;
  returnDate?: string;
  cabinClass: string;
  adults: number;
  sortBy?: string;
  currency?: string;
  market?: string;
  countryCode?: string;
}

export const getNearbyAirportsByCoords = async (lat: number, lng: number) => {
  const url = `${endpoints.GetNearByAirPorts}?lat=${lat}&lng=${lng}&locale=en-US`;

  const response = await apiFetch(url, {
    method: "GET",
  });

  return response.json();
};

export const searchAirports = async (query: string) => {
  const url = endpoints.searchAirports;

  const response = await apiFetch(url + `?query=${query}&locale=en-US`, {
    method: "GET",
  });

  const result = await response.json();
  return result?.data || [];
};

export const searchFlights = async ({
  originSkyId,
  destinationSkyId,
  originEntityId,
  destinationEntityId,
  date,
  returnDate,
  cabinClass,
  adults,
  sortBy = "best",
  currency = "USD",
  market = "en-US",
  countryCode = "US",
}: searchFlights) => {
  const queryParams = new URLSearchParams({
    originSkyId,
    destinationSkyId,
    originEntityId,
    destinationEntityId,
    date,
    cabinClass,
    adults: adults.toString(),
    sortBy,
    currency,
    market,
    countryCode,
  });

  if (returnDate) {
    queryParams.append("returnDate", returnDate);
  }

  const url = `${endpoints.searchFlights}?${queryParams.toString()}`;

  const response = await apiFetch(url, {
    method: "GET",
  });

  const result = await response.json();
  return result;
};
