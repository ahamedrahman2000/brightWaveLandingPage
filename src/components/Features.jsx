 const features = [
  {
    icon: "⚡",
    title: "Fast Performance",
    description: "Experience lightning-fast load times and smooth interactions for all users.",
  },
  {
    icon: "🎨",
    title: "Beautiful Design",
    description: "Our designs are crafted to impress and convert visitors into loyal customers.",
  },
  {
    icon: "🔒",
    title: "Secure Platform",
    description: "We prioritize your privacy and data security with industry-standard practices.",
  },
];

const Features = () => {
  return (
    <>
      <section
        id="features"
        className="bg-white py-20 dark:bg-gray-900 dark:text-gray-100"
      >
        <div className="max-w-7xl text-center mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-10 text-gray-900 dark:text-white">
            Why Choose Us?
          </h2>
          <div className="grid md:grid-cols-3 gap-10">
            {features.map((f, index) => (
              <div
                key={index}
                className="bg-gray-50 dark:bg-gray-800 p-8 shadow-sm hover:shadow-md dark:hover:shadow-[0_0_15px_rgba(255,255,255,0.15)] transition rounded-2xl"
              >
                <div className="text-5xl mb-4">{f.icon}</div>
                <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">
                  {f.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Features;