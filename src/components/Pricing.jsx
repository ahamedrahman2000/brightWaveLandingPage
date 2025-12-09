import React from "react"; 

const plans = [
  {
    name: "Basic",
    price: "$19",
    features: ["1 Project", "Basic Analytics", "Email Support"],
    highlighted: false,
  },
  {
    name: "Pro",
    price: "$49",
    features: ["5 Projects", "Advanced Analytics", "Priority Support"],
    highlighted: true,
  },
  {
    name: "Enterprise",
    price: "$99",
    features: ["Unlimited Projects", "Team Access", "Dedicated Manager"],
    highlighted: false,
  },
];

const Pricing = () => {
  return (
    <>
      <section
        id="pricing"
        className="bg-gray-50 py-20 dark:bg-gray-900 dark:text-gray-100"
      >
        <div className="max-w-7xl mx-auto text-center px-6">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4 dark:text-white">
            Pricing Plans
          </h2>
          <p className="text-gray-600 mb-12 dark:text-gray-300">
            Choose the plan that fits your needs. Upgrade anytime.
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            {plans.map((p, index) => (
              <div
                key={index}
                className={`${
                  p.highlighted
                    ? "bg-blue-600 text-white scale-105"
                    : "bg-white dark:bg-gray-800 dark:text-gray-100"
                } p-8 rounded-2xl shadow-sm transition transform hover:translate-y-1 hover:shadow-lg dark:hover:shadow-[0_0_15px_rgba(255,255,255,0.2)]`}
              >
                <h2
                  className={`${
                    p.highlighted
                      ? "text-white"
                      : "text-gray-900 dark:text-white"
                  } text-2xl font-bold mb-4`}
                >
                  {p.name}
                </h2>
                <div className="text-5xl font-extrabold mb-6">{p.price}</div>

                <ul className="space-y-2 mb-8">
                  {p.features.map((f, index) => (
                    <li key={index}>{f}</li>
                  ))}
                </ul>
                <button
                  className={`w-full py-3 rounded-full font-semibold transition ${
                    p.highlighted
                      ? "bg-white text-blue-600 hover:bg-gray-100 dark:bg-gray-100 dark:text-blue-600 dark:hover:bg-gray-200"
                      : "bg-blue-600 text-white hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600"
                  }`}
                >
                  {p.highlighted ? "Get Started" : "Select Plan"}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};


export default Pricing;
