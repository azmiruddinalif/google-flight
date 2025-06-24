import { transformToGroupedLocationOptions } from "@pages/home/utils/transFormLocation";
import {
  getNearbyAirportsByCoords,
  searchAirports,
  searchFlights,
} from "@queries/flightsDataApi";
import { useMutation, useQuery } from "@tanstack/react-query";
import { getUserLocation } from "@utils/location";

interface SearchFlightsParams {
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

export const useGetFlights = () => {
  return useQuery({
    queryKey: ["nearby-flights"],
    queryFn: async () => {
      const { lat, lng } = await getUserLocation();
      const response = await getNearbyAirportsByCoords(lat, lng);
      return transformToGroupedLocationOptions(response);
    },
    enabled: typeof window !== "undefined" && "geolocation" in navigator,
    staleTime: 5 * 60 * 1000,
  });
};

export const useAirportSearch = (query: string) => {
  return useQuery({
    queryKey: ["airport-search", query],
    queryFn: async () => searchAirports(query),
    enabled: query.length >= 3,
    staleTime: 5 * 60 * 1000,
  });
};

export const useSearchFlights = (
  params: SearchFlightsParams | null,
  enabled = true
) => {
  return useQuery({
    queryKey: ["search-flights", params],
    queryFn: () => {
      if (!params) throw new Error("No search params provided");
      return searchFlights(params);
    },
    enabled: enabled && !!params,
    staleTime: 5 * 60 * 1000,
  });
};

export const useSearchFlightsMutation = () => {
  return useMutation({
    mutationFn: (params: SearchFlightsParams) => searchFlights(params),
  });
};
