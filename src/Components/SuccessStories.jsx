
// import story1 from "../assets/story1.jpg";
// import story2 from "../assets/story2.jpeg";
// import story3 from "../assets/story3.jpeg";

// const successStories = [
//   {
//     year: "2022",
//     title: "A New Beginning Through Education",
//     name: "Riya Sharma",
//     image: story1,
//     description:
//       "With the support of Seva Foundation, Riya received books, school supplies, and a scholarship. Today she is pursuing higher education and inspiring other girls in her village.",
//   },
//   {
//     year: "2023",
//     title: "Healthcare That Reached Everyone",
//     name: "Rampur Village",
//     image: story2,
//     description:
//       "Medical camps organized by our volunteers provided free check-ups, medicines, and awareness sessions to more than 2,000 rural families.",
//   },
//   {
//     year: "2024",
//     title: "From Training to Entrepreneurship",
//     name: "Sunita Devi",
//     image: story3,
//     description:
//       "After completing our tailoring and entrepreneurship program, Sunita started her own business and now provides employment to other women.",
//   },
// ];

// export default function SuccessStories() {
//   return (
//     <section className="sfstory-root">
//       <div className="sfstory-container">

//         <div className="sfstory-header">
//           <h2 className="sev-board-heading sevEventsHeading" >
//           Success<span>Stories</span>
//         </h2>

//           <h2>
//             Real People. <span>Real Change.</span>
//           </h2>

//           <p>
//             Every success story represents hope, determination, and the
//             incredible impact made possible through your support.
//           </p>
//         </div>

//         <div className="sfstory-timeline">

//           {successStories.map((story, index) => (
//             <div
//               key={index}
//               className={`sfstory-item ${
//                 index % 2 === 0
//                   ? "sfstory-normal"
//                   : "sfstory-reverse"
//               }`}
//             >

//               <div className="sfstory-photo">

//                 <img
//                   src={story.image}
//                   alt={story.title}
//                 />

//               </div>

//               <div className="sfstory-info">

//                 <span className="sfstory-year">
//                   {story.year}
//                 </span>

//                 <h3>{story.title}</h3>

//                 <h5>{story.name}</h5>

//                 <p>{story.description}</p>

//               </div>

//             </div>
//           ))}

//         </div>

//       </div>
//     </section>
//   );
// }
import story1 from "../assets/story1.jpg";
import story2 from "../assets/story2.jpeg";
import story3 from "../assets/story3.jpeg";

const successStories = [
  {
    year: "2022",
    title: "A New Beginning Through Education",
    name: "Riya Sharma",
    image: story1,
    description:
      "With the support of Seva Foundation, Riya received books, school supplies, and a scholarship. Today she is pursuing higher education and inspiring other girls in her village.",
  },
  {
    year: "2023",
    title: "Healthcare That Reached Everyone",
    name: "Rampur Village",
    image: story2,
    description:
      "Medical camps organized by our volunteers provided free check-ups, medicines, and awareness sessions to more than 2,000 rural families.",
  },
  {
    year: "2024",
    title: "From Training to Entrepreneurship",
    name: "Sunita Devi",
    image: story3,
    description:
      "After completing our tailoring and entrepreneurship program, Sunita started her own business and now provides employment to other women.",
  },
];

export default function SuccessStories() {
  return (
    <section className="sfstory-root">
      <div className="sfstory-container">

        <div className="sfstory-header">
          <h2 className="sev-board-heading sevEventsHeading">
            Success<span>Stories</span>
          </h2>

          <h2>
            Real People. <span>Real Change.</span>
          </h2>

          <p>
            Every success story represents hope, determination, and the
            incredible impact made possible through your support.
          </p>
        </div>

        <div className="sfstory-grid">
          {successStories.map((story, index) => (
            <div className="sfstory-card" key={index}>
              <img
                src={story.image}
                alt={story.title}
                className="sfstory-image"
              />

              <div className="sfstory-content">
                <span className="sfstory-year">{story.year}</span>

                <h3>{story.title}</h3>

                <h5>{story.name}</h5>

                <p>{story.description}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}