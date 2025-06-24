/* eslint-disable @typescript-eslint/no-explicit-any */
import type { GroupedLocationOption } from "@globalComponents/groupedLocationSelectBox";

export const transformToGroupedLocationOptions = (
  response: any
): GroupedLocationOption[] => {
  if (!response?.data) {
    console.error("Missing 'data' field in response:", response);
    return [];
  }

  const result: GroupedLocationOption[] = [];

  // Include current location airport
  const current = response.data.current;
  if (current) {
    result.push({
      label:
        current.navigation.relevantHotelParams?.localizedName ||
        current.navigation.localizedName ||
        "Current City",
      subtitle: current.presentation.subtitle || "Your Location",
      children: [
        {
          label: current.presentation.title?.trim() || "Current Airport",
          subtitle: "Main airport",
          code: current.navigation.relevantFlightParams?.skyId || "",
          distance: "0 km to destination",
        },
      ],
    });
  }

  // Group nearby airports
  const grouped: Record<string, GroupedLocationOption> = {};
  const nearby = response.data.nearby ?? [];

  nearby.forEach((item: any) => {
    const cityName =
      item.navigation.relevantHotelParams?.localizedName ||
      item.navigation.localizedName ||
      "Unknown City";
    const country = item.presentation.subtitle || "Unknown Country";

    const airport = {
      label: item.presentation.title?.trim() || cityName,
      subtitle: "Main airport",
      code: item.navigation.relevantFlightParams?.skyId || "",
      distance: "",
    };

    if (!grouped[cityName]) {
      grouped[cityName] = {
        label: cityName,
        subtitle: country,
        children: [airport],
      };
    } else {
      grouped[cityName].children?.push(airport);
    }
  });

  result.push(...Object.values(grouped));

  return result;
};

export const transformSearchResponseToGroupedOptions = (
  searchData: any[]
): GroupedLocationOption[] => {
  if (!Array.isArray(searchData)) return [];

  const grouped: Record<string, GroupedLocationOption> = {};

  for (const item of searchData) {
    const cityName =
      item.navigation?.relevantHotelParams?.localizedName ||
      item.navigation?.localizedName ||
      item.presentation?.title ||
      "Unknown City";

    const country = item.presentation?.subtitle || "";

    const airportOption = {
      label: item.presentation?.title || "Unknown",
      subtitle:
        item.navigation?.entityType === "AIRPORT"
          ? `Airport code: ${
              item.navigation?.relevantFlightParams?.skyId || ""
            }`
          : item.presentation?.subtitle || "",
      code: item.navigation?.relevantFlightParams?.skyId || "",
      distance: "",
    };

    if (!grouped[cityName]) {
      grouped[cityName] = {
        label: cityName,
        subtitle: country,
        children: [airportOption],
      };
    } else {
      grouped[cityName].children?.push(airportOption);
    }
  }

  return Object.values(grouped);
};
