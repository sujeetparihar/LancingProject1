import React from "react";

const EventCards = () => {
  const events = [
    {
      event: "Garwa Event",
      eventNum: "1",
      title: "NICE Interactions",
      date: "June 16 – 18, 2025",
      location: "Las Vegas, NV",
      description: `Deloitte Digital is proud to be a Diamond Sponsor at NICE Interactions 2025, a premier event for customer experience professionals. The Interactions comprehensive agenda includes insightful keynote sessions, dynamic panel discussions, and cutting-edge product demonstrations. Visit us at our booth on the show floor to discover more about our strategic alliance with NICE and how we can empower your contact center with CXone Mpower solutions.`,
      tag: "in-person",
      imageUrl: "laptop.webp", // Adjust path as needed
    },
    {
      event: "Garwa Event",
      eventNum: "1",
      event: "Tech Summit",
      title: "AI Transformation 2025",
      date: "July 22 – 24, 2025",
      location: "Bangalore, India",
      description: `Join us at AI Transformation 2025 to explore the future of generative AI and its applications in the enterprise. Experience insightful workshops, expert panels, and cutting-edge demos from Deloitte and partners.`,
      tag: "hybrid",
      imageUrl: "/laptop.webp", // Adjust path as needed
    },
  ];

  return (
    <section className="px-4 py-10 md:py-16 lg:px-20 bg-gradient-to-b from-white to-gray-50 text-black">
      <div className="max-w-7xl mx-auto ">
        {events.map((event, index) => (
          <div key={index}>
            <h2 className="text-sm font-semibold tracking-widest text-gray-600 uppercase mb-10">
              {event.event}{" "}
              <span className="font-normal text-gray-400">
                ({event.eventNum})
              </span>
            </h2>

            <div className="flex flex-col lg:flex-row justify-between gap-8 items-start">
              {/* Text Content */}
              <div className="flex-1">
                <p className="text-sm text-gray-600 uppercase mb-1">
                  {event.date} | {event.location}
                </p>
                <h3 className="text-2xl sm:text-3xl font-semibold mb-10">
                  {event.title}
                </h3>
                <p className="text-gray-700 text-base leading-relaxed mb-6">
                  {event.description}
                </p>
                <button className="inline-flex items-center px-4 py-1 text-sm rounded-full bg-gray-100 text-gray-800 hover:bg-gray-200 transition">
                  {event.tag}
                  <svg
                    className="ml-1 w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </button>
              </div>

              {/* Image */}
              <div className="w-100  overflow-hidden">
                <img
                  src={event.imageUrl}
                  alt={event.title}
                  className="w-full h-[280px] md:h-[320px] object-cover "
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default EventCards;
