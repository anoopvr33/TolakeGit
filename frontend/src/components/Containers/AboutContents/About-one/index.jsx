import "./style.css";
import Heading from "../../../Elements/Heading";

const AboutOne = () => {
  return (
    <div className="about-1">
      <div className="about-1-2">
        <Heading heading={"Discover Our Story"}></Heading>
        <p>
          Welcome to Tolake, your trusted partner in exploring the enchanting
          backwaters of Kerala. Founded with a deep love for the natural beauty,
          vibrant culture, and rich traditions of this magical region, we have
          made it our mission to offer a one-of-a-kind houseboat experience that
          brings you closer to the heart of Kerala. Whether you’re embarking on
          a romantic getaway, a family vacation, or a solo retreat, we
          specialize in providing luxurious, authentic, and customizable
          houseboat journeys that cater to every need. <br /> <br /> Our fleet
          of well-maintained, fully equipped houseboats combines modern comforts
          with the charm of traditional Kerala-style boats, offering a unique
          way to unwind while floating through the tranquil waters of the
          backwaters. From scenic landscapes to picturesque villages and lush
          coconut groves, every turn reveals breathtaking beauty, and our expert
          crew is dedicated to ensuring you experience it all in comfort and
          style. <br /> <br /> We pride ourselves on delivering impeccable
          service, safety, and hospitality, making sure that each journey is
          seamless and unforgettable. Our team is passionate about sharing the
          wonders of Kerala’s waterways with you, and we go the extra mile to
          ensure that your trip is filled with memories that will last a
          lifetime. Whether you seek a peaceful retreat to escape the hustle of
          daily life or an adventurous journey into the heart of nature, Tolake
          is here to make your Kerala houseboat experience truly special.
        </p>
      </div>
      <div className="about-1-3">
        <h2>Get In Touch</h2>
        <div>
          <span>
            <i className="fa fa-phone" aria-hidden="true"></i>
            <h3>
              Phone <p>+91 9895833141</p>
            </h3>
          </span>
          <span>
            <i className="fa fa-envelope" aria-hidden="true"></i>
            <h3>
              Email <p>mail@tolake.in</p>
            </h3>
          </span>
          <span>
            <i className="fa fa-map-marker" aria-hidden="true"></i>
            <h3>
              Address
              <p>
                Punnamada, Finishing Point Alappuzha, <br />
                Kerala 688013
              </p>
            </h3>
          </span>
        </div>
      </div>
    </div>
  );
};

export default AboutOne;
