// import "./style.css";
import { HomeFourData } from "../../Data";
import Button from "../../Elements/Button";
import Heading from "../../Elements/Heading";

const HotelServiceTwo = () => {
  return (
    <div className="hotel-service-main">
      <Heading heading={"Shikkara Cruise"}></Heading>
      <span>
        Here’s a glimpse of the beautiful <strong>Shikkara</strong> boat cruises
        awaiting you in Alleppey—an evocative experience blending Kerala’s
        tranquil backwaters with local charm.
      </span>
      <span>
        <h3>
          <strong>What Is a Shikkara Cruise?</strong>
        </h3>{" "}
        <br />A Shikkara is a traditional wooden boat with open sides and a
        canopy, seating 4–15 people comfortably with cushioned chairs—perfect
        for enjoying panoramic views, narrow canals, and village life. <br />{" "}
        <br /> Smaller and more intimate than larger houseboats, they are
        budget-friendly, ideal for 1–4 hour daytime voyages, and can access
        waterways that larger boats cannot.
      </span>
      <span>
        <h3>
          {" "}
          <strong>Timing & Packages</strong>
        </h3>{" "}
        <br />
        You’ll find a variety of cruise options tailored to different
        preferences: <br />
        <br />
        <strong>Sunrise Cruises</strong> (6:00 AM–9:00 AM): Glide through misty
        canals as dawn breaks. Packages often include a guide and sometimes
        coconut water or breakfast.
        <br />
        <br />
        <strong>Morning Tours</strong> (9:00 AM–12:00 PM): Ideal for serene
        village scenes, bird‑watching, and that peaceful backwaters vibe.
        <br />
        <br />
        <strong>Lunch Cruises</strong> (12:00 PM–2:00 PM / 3:30 PM–6:30 PM):
        Combine sightseeing with traditional Kerala meals or snacks.
        <br />
        <br />
        <strong>Sunset Cruises</strong> (4:00 PM–7:00 PM or similar): Romance
        meets tranquility as the sky transforms. Often includes light
        refreshments.
        <br />
        <br />
        <strong>Full-Day Cruises</strong> (up to 8 hours): Deeper exploration
        with customizable routes and immersive experiences. Alleppey Shikkara
        <br />
        <br />
        Typical pricing starts around <strong>₹500/hour</strong> for a basic
        cruise Experience.
        <br />
        <br />
        Though many operators offer package rates in the
        <strong>₹2,500–₹3,000</strong> range for 3-hour trips or specials like
        honeymoon-themed cruises.
      </span>
      <span>
        <h3>
          <strong>Why Choose a Shikkara Over a Houseboat?</strong>
        </h3>
        <br />
        <strong>Access & intimacy :</strong> Navigate narrow canals and feel
        closer to village life. <br />
        <br />
        <strong>Time-efficient & affordable :</strong> Perfect for short visits
        and lightweight budgets. <br />
        <br />
        <strong>Personalized touches :</strong> Many cruises include onboard
        guides, thoughtful amenities, and scenic highlights.
      </span>
    </div>
  );
};

export default HotelServiceTwo;
