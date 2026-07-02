import React from "react";

const eventsData = [
  {
    id: 1,
    day: "25",
    month: "May",
    title: "Free Health Checkup Camp",
    time: "10:00 AM - 04:00 PM",
    location: "Community Center, New Delhi",
    image:
      "https://images.unsplash.com/photo-1584515933487-779824d29309?w=1200",
  },
  {
    id: 2,
    day: "05",
    month: "Jun",
    title: "Tree Plantation Drive",
    time: "10:00 AM - 12:00 PM",
    location: "Village Green Area",
    image:
      "https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=1200",
  },
  {
    id: 3,
    day: "15",
    month: "Jun",
    title: "Women Awareness Workshop",
    time: "11:00 AM - 05:00 PM",
    location: "Community Hall",
    image:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1200",
  },
];

function UpcomingEvents() {
  return (
    <section className="sevEventsSection">
      <div className="sevEventsContainer">
        <h2 className="sevWhyHeading sevEventsHeading">
          Upcoming<span>Events</span>
        </h2>

        <div className="sevEventsGrid">
          {eventsData.map((event) => (
            <div className="sevEventCard" key={event.id}>
              <div className="sevEventImageBox">
                <img src={event.image} alt={event.title} />

                <div className="sevDateBadge">
                  <h3>{event.day}</h3>
                  <span>{event.month}</span>
                </div>
              </div>

              <div className="sevEventContent">
                <h3>{event.title}</h3>

                <p>
                  <i className="bi bi-clock"></i>
                  {event.time}
                </p>

                <p>
                  <i className="bi bi-geo-alt"></i>
                  {event.location}
                </p>

                <button className="sevEventBtn">
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default UpcomingEvents;