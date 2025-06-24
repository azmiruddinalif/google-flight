import { getNearbyAirportsByCoords } from "@queries/flightsDataApi";
import { getUserLocation } from "@utils/location";
import { useEffect, useState } from "react";
import MapLocation from "./MapLocation";

interface UserLocationDetailsProps {
  userCity: string;
  fromLocation: string;
  setUserCity: React.Dispatch<React.SetStateAction<string>>;
}
const UserLocationDetails = ({
  userCity,
  fromLocation,
  setUserCity,
}: UserLocationDetailsProps) => {
  const [coords, setCoords] = useState<{ lat: number; lng: number } | null>(
    null
  );

  useEffect(() => {
    const loadNearbyAirports = async () => {
      try {
        const { lat, lng } = await getUserLocation();
        setCoords({ lat, lng });
        const airports = await getNearbyAirportsByCoords(lat, lng);

        const firstAirportCity =
          airports?.data?.current?.navigation?.relevantHotelParams
            ?.localizedName ||
          airports?.data?.current?.navigation?.localizedName;

        if (firstAirportCity) {
          setUserCity(firstAirportCity);
        }
      } catch (error) {
        console.error("Failed to load location or airports:", error);
      }
    };

    loadNearbyAirports();
  }, [fromLocation]);

  return (
    <>
      <div className="mt-10">
        <h3 className="font-roboto text-black text-xl">
          Find cheap flights from {userCity || "your city"} to anywhere
        </h3>
        <div>
          {coords ? (
            <MapLocation lat={coords.lat} lng={coords.lng} />
          ) : (
            <p className="text-gray-500 mt-4">
              Loading your location on map...
            </p>
          )}
        </div>
      </div>
    </>
  );
};

export default UserLocationDetails;
