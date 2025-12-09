import React from "react";

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Founder, BrightStart",
    feedback:
      "This service completely transformed our online presence! The design quality and performance are top-notch.",
    avatar: "https://i.pravatar.cc/100?img=47",
  },
  {
    name: "Michael Lee",
    role: "Marketing Manager, Growthify",
    feedback:
      "Super easy to use and incredibly fast. The responsive design works perfectly on all devices.",
    avatar: "https://i.pravatar.cc/100?img=32",
  },
  {
    name: "Emma Williams",
    role: "Product Designer, VisionApp",
    feedback:
      "I love the attention to detail! Everything just feels modern and professional.",
    avatar: "https://i.pravatar.cc/100?img=5",
  },
];

const Testimonials = () => {
  return (
    <section
      id="testimonials"
      className="bg-white py-20 dark:bg-gray-900 dark:text-gray-100"
    >
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-extrabold mb-4 text-gray-900 dark:text-white">
          What Our Customers Say
        </h2>
        <p className="text-gray-600 mb-12 dark:text-gray-300">
          Trusted by creators and businesses around the world.
        </p>

        <div className="grid gap-10 md:grid-cols-3">
          {testimonials.map((t, index) => (
            <div
              key={index}
              className="bg-gray-50 dark:bg-gray-800 rounded-2xl shadow-sm p-8 hover:shadow-md dark:hover:shadow-[0_0_15px_rgba(255,255,255,0.15)] transition"
            >
              <img
                src={t.avatar}
                alt={t.name}
                className="w-16 h-16 rounded-full mx-auto mb-4"
              />
              <p className="text-gray-700 dark:text-gray-300 italic mb-4">
                “{t.feedback}”
              </p>
              <h4 className="font-semibold text-gray-900 dark:text-white">
                {t.name}
              </h4>
              <p className="text-gray-500 dark:text-gray-400 text-sm">
                {t.role}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};


export default Testimonials;
