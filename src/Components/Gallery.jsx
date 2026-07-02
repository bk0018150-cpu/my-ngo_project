import React from "react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import img1 from "../assets/a1.jpg";
import img2 from "../assets/a2.jpg";
import img3 from "../assets/a3.jpeg";
import img4 from "../assets/a4.jpeg";
import img5 from "../assets/a5.jpeg";
import img6 from "../assets/story1.jpg";
import img7 from "../assets/story2.jpeg";
import img8 from "../assets/story3.jpeg";

const Gallery = () => {
  const images = [
    img1,
    img2,
    img3,
    img4,
    img5,
    img6,
    img7,
    img8,
  ];

  return (
    <section className="ngo-gallery-section">

      <h2 className="sevWhyHeading sevEventsHeading">
        Our<span>Gallery</span>
      </h2>

      <p className="ngo-gallery-description">
        Explore moments from our community events, awareness campaigns,
        educational programs, and social initiatives.
      </p>

      <Swiper
        modules={[Autoplay, Navigation, Pagination]}
        slidesPerView={4}
        spaceBetween={25}
        navigation
        pagination={{ clickable: true }}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
        }}
        loop={true}
        breakpoints={{
          320: {
            slidesPerView: 1,
          },
          576: {
            slidesPerView: 2,
          },
          768: {
            slidesPerView: 3,
          },
          992: {
            slidesPerView: 4,
          },
        }}
      >
        {images.map((image, index) => (
          <SwiperSlide key={index}>
            <div className="ngo-gallery-card">
              <img
                src={image}
                alt={`Gallery ${index + 1}`}
                className="ngo-gallery-image"
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

    </section>
  );
};

export default Gallery;