import Container from "@globalComponents/Container";
import BannerImage from "@images/flights_banner.svg";
import { useState } from "react";
import { Helmet } from "react-helmet-async";
import FlightScheduleBox from "./components/flightSelectBox";
import UserLocationDetails from "./components/userLocationDetails";

const Home = () => {
  const [fromLocation, setFromLocation] = useState<string>("");
  const [userCity, setUserCity] = useState(fromLocation);

  return (
    <>
      <Helmet>
        <title>Google Flight</title>
      </Helmet>

      <Container>
        <section className="mt-10">
          <div className="h-[298px]">
            <img
              src={BannerImage}
              alt="bannerImage"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="max-w-[1024px] mx-auto">
            <h1 className="font-roboto text-black text-5xl text-center">
              Flights
            </h1>
            <FlightScheduleBox
              fromLocation={fromLocation}
              setFromLocation={setFromLocation}
            />
          </div>
          <div className="max-w-[1024px] mx-auto">
            <UserLocationDetails
              userCity={userCity}
              setUserCity={setUserCity}
              fromLocation={fromLocation}
            />
          </div>
        </section>
      </Container>
    </>
  );
};

export default Home;
