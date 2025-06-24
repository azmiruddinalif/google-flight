import ClearIcon from "@mui/icons-material/Clear";
import PersonOutlineOutlinedIcon from "@mui/icons-material/PersonOutlineOutlined";
import SearchOutlinedIcon from "@mui/icons-material/SearchOutlined";
import SwapHorizIcon from "@mui/icons-material/SwapHoriz";
import { Button, type SelectChangeEvent } from "@mui/material";
import dayjs, { Dayjs } from "dayjs";
import { useEffect, useState } from "react";

import DateRangeSelectBox from "@globalComponents/dateRangeSelectBox";
import VariantSelectBox from "@globalComponents/variantSelectBox";
import PassengerDropdown from "@globalComponents/variantSelectBox/PassengerDropdown";
import LocationPairSelector from "./LocationPairSelector";

import type { GroupedLocationOption } from "@globalComponents/groupedLocationSelectBox";
import { useAirportSearch } from "@hooks/useGetFlights";
import {
  transformSearchResponseToGroupedOptions,
  transformToGroupedLocationOptions,
} from "@pages/home/utils/transFormLocation";
import { getNearbyAirportsByCoords } from "@queries/flightsDataApi";
import { getUserLocation } from "@utils/location";

const tripOptions = ["Round trip", "One way", "Multi-city"];
const passengerVariant = ["Economy", "Premium economy", "Business", "First"];

interface FlightScheduleProps {
  fromLocation: string;
  setFromLocation: React.Dispatch<React.SetStateAction<string>>;
}

const FlightScheduleBox = ({
  fromLocation,
  setFromLocation,
}: FlightScheduleProps) => {
  const [tripType, setTripType] = useState("Round trip");
  const [passengerType, setPassengerType] = useState("Economy");
  const [passengerDropdownOpen, setPassengerDropdownOpen] = useState(false);
  const [passengers, setPassengers] = useState({
    adults: 1,
    children: 0,
    infantsSeat: 0,
    infantsLap: 0,
  });

  const [toLocation, setToLocation] = useState("Where to");
  const [departureDate, setDepartureDate] = useState<Dayjs | null>(
    dayjs("2025-07-06")
  );
  const [returnDate, setReturnDate] = useState<Dayjs | null>(
    dayjs("2025-07-12")
  );

  const [multiCityRows, setMultiCityRows] = useState<
    { from: string; to: string; date: Dayjs | null }[]
  >([{ from: "Dhaka", to: "Where to?", date: dayjs("2025-07-09") }]);

  const [groupedOptions, setGroupedOptions] = useState<GroupedLocationOption[]>(
    []
  );
  const [toSearch, setToSearch] = useState("");
  const [fromSearch, setFromSearch] = useState("");

  const { data: searchedFromOptions } = useAirportSearch(fromSearch);
  const { data: searchedToOptions } = useAirportSearch(toSearch);
  console.log(searchedFromOptions);

  const optionsFromToDisplay =
    fromSearch.length >= 3 && searchedFromOptions
      ? transformSearchResponseToGroupedOptions(searchedFromOptions)
      : groupedOptions;

  const optionsToToDisplay =
    toSearch.length >= 3 && searchedToOptions
      ? transformSearchResponseToGroupedOptions(searchedToOptions)
      : groupedOptions;

  const isOneWay = tripType === "One way";
  const isMultiCity = tripType === "Multi-city";

  // Load airport data based on geolocation
  useEffect(() => {
    const loadNearbyAirports = async () => {
      try {
        const { lat, lng } = await getUserLocation();
        const airports = await getNearbyAirportsByCoords(lat, lng);
        const transformed = transformToGroupedLocationOptions(airports);
        setGroupedOptions(transformed);
        const firstCity = transformed?.[0]?.label;
        if (firstCity) {
          setFromLocation(firstCity);
        }
      } catch (error) {
        console.error("Failed to load location or airports:", error);
      }
    };

    loadNearbyAirports();
  }, []);

  const handleTripChange = (event: SelectChangeEvent) => {
    setTripType(event.target.value);
  };

  const handlePassengerTypeChange = (event: SelectChangeEvent) => {
    setPassengerType(event.target.value);
  };

  const passengerSummary = `${
    passengers.adults +
    passengers.children +
    passengers.infantsSeat +
    passengers.infantsLap
  }`;

  return (
    <div className="mt-5 bg-white shadow-lg rounded-lg p-5 pb-10 relative">
      {/* Trip options */}
      <div className="flex items-center gap-x-5">
        <VariantSelectBox
          value={tripType}
          options={tripOptions}
          onChange={handleTripChange}
          icon={<SwapHorizIcon fontSize="small" />}
        />

        <VariantSelectBox
          value={passengerSummary}
          onChange={() => {}}
          icon={<PersonOutlineOutlinedIcon fontSize="small" />}
          width={300}
          open={passengerDropdownOpen}
          setOpen={setPassengerDropdownOpen}
          customMenu={
            <PassengerDropdown
              initialPassengers={passengers}
              onDone={(newP) => {
                setPassengers(newP);
                setPassengerDropdownOpen(false);
              }}
              onClose={() => setPassengerDropdownOpen(false)}
            />
          }
        />

        <VariantSelectBox
          value={passengerType}
          options={passengerVariant}
          onChange={handlePassengerTypeChange}
          icon={<SwapHorizIcon fontSize="small" />}
        />
      </div>

      {!isMultiCity && (
        <div className="grid md:grid-cols-[1.5fr_1fr] gap-2 md:gap-x-2 mt-3">
          <LocationPairSelector
            from={fromLocation}
            to={toLocation}
            onChangeFrom={setFromLocation}
            onChangeTo={setToLocation}
            optionsFrom={optionsFromToDisplay}
            optionsTo={optionsToToDisplay}
            onSearchFrom={setFromSearch}
            onSearchTo={setToSearch}
          />
          <DateRangeSelectBox
            departureDate={departureDate}
            returnDate={isOneWay ? null : returnDate}
            onChangeDeparture={setDepartureDate}
            onChangeReturn={isOneWay ? () => {} : setReturnDate}
          />
        </div>
      )}

      {/* Multi-city rows */}
      {isMultiCity && (
        <div className="mt-3">
          {multiCityRows.map((row, index) => (
            <div
              className="grid md:grid-cols-[1.5fr_1fr_0.1fr] gap-2 md:gap-x-2 mt-2"
              key={index}
            >
              <LocationPairSelector
                from={row.from}
                to={row.to}
                onChangeFrom={(val) =>
                  setMultiCityRows((prev) =>
                    prev.map((r, i) => (i === index ? { ...r, from: val } : r))
                  )
                }
                onChangeTo={(val) =>
                  setMultiCityRows((prev) =>
                    prev.map((r, i) => (i === index ? { ...r, to: val } : r))
                  )
                }
                optionsFrom={optionsFromToDisplay}
                optionsTo={optionsToToDisplay}
                onSearchFrom={setFromSearch}
                onSearchTo={setToSearch}
              />
              <DateRangeSelectBox
                departureDate={row.date}
                returnDate={null}
                onChangeDeparture={(date) =>
                  setMultiCityRows((prev) =>
                    prev.map((r, i) => (i === index ? { ...r, date } : r))
                  )
                }
                onChangeReturn={() => {}}
              />
              <button
                onClick={() =>
                  setMultiCityRows((prev) => prev.filter((_, i) => i !== index))
                }
                className="text-black font-semibold text-sm cursor-pointer"
              >
                <ClearIcon fontSize="small" />
              </button>
            </div>
          ))}
          <Button
            variant="contained"
            className="!mt-3 !px-4 !py-2 !text-white !rounded-full !text-sm !capitalize !font-manrope"
            onClick={() =>
              setMultiCityRows((prev) => [
                ...prev,
                {
                  from: "Where from?",
                  to: "Where to?",
                  date: dayjs().add(1, "day"),
                },
              ])
            }
          >
            Add flight
          </Button>
        </div>
      )}

      {/* Search Button */}
      <Button
        variant="contained"
        startIcon={<SearchOutlinedIcon />}
        className="!absolute !-bottom-4 !left-[50%] !rounded-full !-translate-x-[50%] !font-manrope !capitalize"
      >
        Search
      </Button>
    </div>
  );
};

export default FlightScheduleBox;
