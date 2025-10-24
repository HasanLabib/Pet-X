import React from "react";
import Hero from "../components/Hero/Hero";
import ScrollAnimation from "../components/Scroll/ScrollAnimation";
import Services from "../components/services/Services";
import useServiceHook from "../Hooks/useServiceHook";
import MeetOurExpert from "../components/MeetOurExpert/MeetOurExpert";
import { ClimbingBoxLoader } from "react-spinners";
import WinterTps from "../components/WinterTips/WinterTps";
import ClientReview from "../components/ClientReview/ClientReview";

const Home = () => {
  const { service, loading } = useServiceHook();
  let newService = service.filter(
    (service) => service.serviceId != 4 && service.serviceId != 5
  );
  return loading ? (
    <div className="h-[97vh] flex items-center justify-center">
      <ClimbingBoxLoader color="#e74c3c" />
    </div>
  ) : (
    !loading && (
      <>
        <div className="mb-3">
          <ScrollAnimation delay={0.4}>
            <Hero />
          </ScrollAnimation>
          <ScrollAnimation delay={0.8}>
            <Services service={newService} />
          </ScrollAnimation>
          <ScrollAnimation delay={1.0}>
            <WinterTps />
          </ScrollAnimation>
          <ScrollAnimation delay={1.2}>
            <MeetOurExpert />
          </ScrollAnimation>
          <ScrollAnimation delay={1.5}>
            <ClientReview />
          </ScrollAnimation>
        </div>
      </>
    )
  );
};

export default Home;
