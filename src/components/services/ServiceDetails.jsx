import React, { useEffect, useRef, useState } from "react";
import { useParams } from "react-router";
import useServiceHook from "../../Hooks/useServiceHook";
import toast from "react-hot-toast";
import { ClimbingBoxLoader } from "react-spinners";
import ServiceError from "../../Error/ServiceErrorPage/ServiceError";
const list1 = (
  <>
    <ul class="list-disc list-inside">
      <li>
        Complete paw inspection for cuts, debris, and early frostbite signs
      </li>
      <li>Warm, gentle deep-clean soak to remove salt and toxins</li>
      <li>Precision trimming of hair between pads to prevent ice balls</li>
      <li>Protective wax-based barrier application (Musher’s Secret–style)</li>
      <li>Hydrating emollient treatment for cracks & abrasions</li>
      <li>Low-stress handling & calming aids for anxious pets</li>
      <li>
        Take-home care guide with daily check tips and product recommendations
      </li>
      <li>Quick healing protocol for minor paw injuries</li>
    </ul>
  </>
);
const list2 = (
  <>
    <ul class="list-disc list-inside">
      <li>Private climate-controlled suite with thermostatic heating</li>
      <li>Extra fleece/memory-foam bedding for insulation and comfort</li>
      <li>Custom daily schedule (meals, meds, play, rest)</li>
      <li>Daily photo updates and staff notes for owner peace-of-mind</li>
      <li>Indoor enrichment sessions and supervised play</li>
      <li>Staffed cleaning & sanitation to reduce drafts and dampness</li>
      <li>
        Senior/pet-friendly suite options (non-slip flooring, close monitoring)
      </li>
      <li>Intake health checks and emergency veterinary protocol</li>
    </ul>
  </>
);
const list3 = (
  <>
    <ul class="list-disc list-inside">
      <li>Hands-on sizing of chest, neck, length, and leg clearance</li>
      <li>Movement/gait assessment to ensure unrestricted mobility</li>
      <li>
        Sample range: waterproof shells, insulated liners, harness-compatible
        designs
      </li>
      <li>Advice on insulation level, breathability, and materials</li>
      <li>
        Feature checks: reflective trim, vents, quick-release closures,
        water-resistant zippers
      </li>
      <li>
        Fitting advice for special body types (dachshunds, greyhounds, etc.)
      </li>
      <li>
        Care & safety briefing: fitting introduction, chafe prevention, cleaning
        tips
      </li>
      <li>Recommendations for layering or booties when appropriate</li>
    </ul>
  </>
);
const list4 = (
  <>
    <ul class="list-disc list-inside">
      <li>Skin assessment and product selection for sensitivities</li>
      <li>Oatmeal or CBD-infused low-pH shampoo to soothe and cleanse</li>
      <li>Deep conditioning wrap for long-lasting hydration</li>
      <li>Targeted emollients for rough or cracked areas</li>
      <li>Detangling/matting removal and light trimming of brittle ends</li>
      <li>Nail filing to prevent winter cracking</li>
      <li>Hydrating finishing spray to reduce dander and shedding</li>
      <li>Take-home sample and humidifier/bathing frequency care guide</li>
    </ul>
  </>
);
const list5 = (
  <>
    <ul class="list-disc list-inside">
      <li>60-minute seminar led by veterinary clinicians/toxicologists</li>
      <li>How to identify common winter toxins (ethylene glycol, rock salt)</li>
      <li>Recognizing early signs of poisoning and urgent response steps</li>
      <li>Safe storage & label-reading tips to prevent exposure</li>
      <li>Interactive demos: decontamination of paws/fur and wound care</li>
      <li>When to seek emergency veterinary care and sample collection tips</li>
      <li>Local emergency vet contact list and poison hotline information</li>
      <li>Printable quick-action checklists and prevention resources</li>
    </ul>
  </>
);

const list6 = (
  <>
    <ul class="list-disc list-inside">
      <li>
        Structured indoor activity rotations (agility, scent-work, puzzles)
      </li>
      <li>Temperament-matched supervised group play</li>
      <li>Short training bursts using positive reinforcement</li>
      <li>Quiet enrichment areas for shy or senior dogs</li>
      <li>Climate-controlled, allergy-aware facility</li>
      <li>Daily activity reports with food, behavior, and rest notes</li>
      <li>Senior-friendly and low-impact options available</li>
      <li>Staff-designed programs to meet energy and mental needs</li>
    </ul>
  </>
);
const listDes = [list1, list2, list3, list4, list5, list6];
const ServiceDetails = () => {
  const { id } = useParams();

  const { service } = useServiceHook();
  //console.log(service)
  const [loading, setLoading] = useState(true);
  const [serviceDetails, setServiceDetails] = useState(null);
  const [loadingSpin, setLoadingSpin] = useState(true);

  setInterval(() => {
    setLoadingSpin(false);
  }, 2000);
  useEffect(() => {
    const fetchService = () => {
      try {
        setLoading(true);
        const requiredService = service.filter((ser) => ser.serviceId == id);
        setServiceDetails(requiredService[0]);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };
    fetchService();
  }, [id, service]);
  console.log(serviceDetails);
  const form = useRef(null);
  const [selectedService, setSelectedService] = useState("");

  const handleChange = (e) => {
    setSelectedService(e.target.value);
  };
  const handleBooking = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const name = e.target.name.value;
    const service = selectedService;
    console.log(email, name);
    toast.success(`You have selected ${service} service
        Your name: ${name}
        Your email: ${email}
        
        We will contact you soon.
        Thank you for choosing us.`);
    setSelectedService("");
    form.current.reset();
  };

  return loadingSpin ? (
    <div className="h-[97vh] flex items-center justify-center">
      <ClimbingBoxLoader color="#e74c3c" />
    </div>
  ) : (
    <>
      {!loading && !loadingSpin ? (
        !serviceDetails ? (
          <ServiceError />
        ) : (
          <>
            <div className="flex bg-[rgb(129, 125, 125)] flex-col md:flex-row gap-8 mt-10 justify-center items-center-safe md:justify-start w-11/12 mx-auto">
              <figure className="flex-1">
                <img
                  src={serviceDetails.image}
                  alt=""
                  className=" object-contain"
                />
              </figure>
              <div className="flex-1 space-y-5">
                <h1 className="text-2xl md:text-4xl font-bold">
                  {serviceDetails.serviceName}
                </h1>
                <p className="text-[14px] ">
                  Category: {serviceDetails.category}
                </p>
                <p className="text-[14px] md:text-lg">
                  {serviceDetails.description}
                </p>
                <div>
                  <span className="font-semibold text-[#627382]">
                    Service Provider:{" "}
                  </span>{" "}
                  <span className="bg-gradient-to-br from-[#e38c2e] to-[#f2d862] bg-clip-text text-transparent font-semibold">
                    {serviceDetails.providerName}
                  </span>
                </div>
                <div>
                  <span className="font-semibold text-[#627382]">Email: </span>{" "}
                  <span className="bg-gradient-to-br from-[#e38c2e] to-[#f2d862] bg-clip-text text-transparent font-semibold">
                    {serviceDetails.providerEmail}
                  </span>
                </div>
                <hr className="my-4 border-t border-gray-300" />
                <section className="flex flex-wrap gap-3">
                  <div className="btn bg-[#d9d4d2] rounded-3xl">
                    <p>Slots Available: </p>{" "}
                    <p>{serviceDetails.slotsAvailable}</p>
                  </div>
                  <div className="btn bg-[#d9d4d2] rounded-3xl">
                    <img src="../icon-ratings.png" className="w-[13%]" />
                    <p>Rating: </p>

                    <p>{serviceDetails.rating}</p>
                  </div>
                  <div className="btn bg-[#d9d4d2] rounded-3xl">
                    <img src="https://cdn.prod.website-files.com/611a94f7245a41cb2c0ce4d2/611afd91b62c25936eac2f2b_icon-1-service-veterinary-x-template.svg"></img>
                    <p>Price: {serviceDetails.price}</p>
                  </div>
                </section>
              </div>
            </div>
            <div className="w-11/12 mx-auto flex justify-evenly">
              <h2 className="text-2xl md:text-5xl font-extrabold ">
                {" "}
                About this service
              </h2>
              <h2 className="text-2xl md:text-5xl font-extrabold max-sm:hidden">
                Book your appointment
              </h2>
            </div>

            <hr className="my-4 border-t border-gray-300" />
            <section className="w-11/12 mx-auto flex md:flex-row flex-col gap-6">
              <div className="flex-1 text-justify space-y-5">
                <p>{serviceDetails.largeDes}</p>
                <h2 className="text-2xl md:text-5xl font-extrabold">
                  {" "}
                  Best Features
                </h2>
                <hr className="my-4 border-t border-gray-300" />
                <>{listDes[id - 1]}</>
              </div>
              <div className="flex-1 space-y-7">
                <div className="flex flex-col-reverse md:flex-col space-y-3.5 gap-3.5  place-items-center-safe">
                  {" "}
                  <form
                    onSubmit={handleBooking}
                    ref={form}
                    className="space-y-4 w-full bg-[#fff6c8] "
                  >
                    <fieldset className="fieldset  rounded-box w-full border p-7">
                      <label className="label">Name</label>
                      <input
                        type="text"
                        className="input rounded-2xl p-6 w-full"
                        placeholder="Your name"
                        name="name"
                        required
                        aria-required
                      />

                      <label className="label">Email</label>
                      <input
                        type="email"
                        className="input rounded-2xl p-6 w-full"
                        name="email"
                        placeholder="Email"
                        required
                        aria-required
                      />
                      <label className="label">
                        <span className="label-text">Select a Service</span>
                      </label>

                      <select
                        className="select select-bordered w-full rounded-2xl"
                        name="serviceName"
                        value={selectedService}
                        onChange={handleChange}
                        required
                        aria-required
                      >
                        <option value="" disabled>
                          Choose a service
                        </option>
                        <option value="Deluxe Winter Paw & Pad Treatment">
                          Deluxe Winter Paw & Pad Treatment
                        </option>
                        <option value="Heated Luxury Boarding (Cozy Suite)">
                          Heated Luxury Boarding (Cozy Suite)
                        </option>
                        <option value="Cold-Weather Coat Consultation & Fitting">
                          Cold-Weather Coat Consultation & Fitting
                        </option>
                        <option value="Deep Moisturizing Winter Groom Package">
                          Deep Moisturizing Winter Groom Package
                        </option>
                        <option value="Antifreeze & De-Icer Safety Seminar">
                          Antifreeze & De-Icer Safety Seminar
                        </option>
                        <option value="Indoor Winter Enrichment Daycare Pass">
                          Indoor Winter Enrichment Daycare Pass
                        </option>
                      </select>
                      <button className="btn btn-neutral rounded-2xl mt-4 px-6">
                        Book Now
                      </button>
                    </fieldset>
                  </form>
                  <img
                    src="../service_details_img.png"
                    className="rounded-2xl w-[70%] "
                  />
                  <h2 className="text-2xl md:text-5xl font-extrabold max-sm:inline-block hidden">
                    Book your appointment
                  </h2>
                </div>
              </div>
            </section>
          </>
        )
      ) : (
        " "
      )}
    </>
  );
};

export default ServiceDetails;
