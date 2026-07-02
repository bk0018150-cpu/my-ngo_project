import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";

const boardMembers = [
  {
    id: 1,
    name: "Smt. Savita Sharma",
    role: "Chairperson",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400",
  },
  {
    id: 2,
    name: "Shri. Rajesh Verma",
    role: "President",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400",
  },
  {
    id: 3,
    name: "Mrs. Nisha Singh",
    role: "Secretary",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400",
  },
  {
    id: 4,
    name: "Shri. Anil Kumar",
    role: "Treasurer",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400",
  },
  {
    id: 5,
    name: "Dr. Kavita Verma",
    role: "Member",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400",
  },
  {
    id: 6,
    name: "Adv. Priya Kapoor",
    role: "Member",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400",
  },
];

function OurTeam() {
  return (
    <section className="sev-board-section">
      <div className="sev-board-container">
        <h2 className="sev-board-heading sevEventsHeading">
          Our Board <span>Members</span>
        </h2>

        <Swiper
          modules={[Autoplay]}
          spaceBetween={25}
          slidesPerView={4}
          loop={true}
          speed={2500}
          autoplay={{
            delay: 0,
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
          {boardMembers.map((member) => (
            <SwiperSlide key={member.id}>
              <div className="sev-member-card">
                <div className="sev-member-image-box">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="sev-member-image"
                  />
                </div>

                <h3 className="sev-member-name">{member.name}</h3>
                <p className="sev-member-role">{member.role}</p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}

export default OurTeam;