import {
  FaFemale,
  FaBookOpen,
  FaHeart,
  FaLeaf,
  FaTractor,
  FaRunning,
  FaBriefcase,
  FaBalanceScale,
} from "react-icons/fa";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";

function FocusArea() {
  const focusAreas = [
    { icon: <FaFemale />, title: "Women Empowerment" },
    { icon: <FaBookOpen />, title: "Education" },
    { icon: <FaHeart />, title: "Health" },
    { icon: <FaLeaf />, title: "Environment" },
    { icon: <FaTractor />, title: "Agriculture" },
    { icon: <FaRunning />, title: "Sports Development" },
    { icon: <FaBriefcase />, title: "Skill Development" },
    { icon: <FaBalanceScale />, title: "Legal Support" },
  ];

  return (
    <section className="ngo-focus-section">
      <button className="ngo-focus-badge">
        NGO'S MAJOR FOCUS ON
      </button>

      <h2 className="sev-board-heading sevEventsHeading">
        Our Focus<span>Area</span>
      </h2>

      <Swiper
        modules={[Autoplay]}
        slidesPerView={4}
        spaceBetween={30}
        loop={true}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
        }}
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
        {focusAreas.map((item, index) => (
          <SwiperSlide key={index}>
            <div className="ngo-focus-card">
              <div className="ngo-focus-icon">
                {item.icon}
              </div>

              <p className="ngo-focus-title">
                {item.title}
              </p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}

export default FocusArea;