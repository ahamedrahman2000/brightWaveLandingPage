 
const CTASection = () => {
  return (
    <section className="bg-blue-600 dark:bg-blue-800 py-20 text-center text-white">
      <div className="max-w-4xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-extrabold mb-6">
          Ready to grow your business?
        </h2>
        <p className="text-lg md:text-xl mb-8 text-blue-100 dark:text-blue-200">
          Join thousands of creators and businesses already building with us.
        </p>
        <button className="bg-white text-blue-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 dark:bg-gray-100 dark:text-blue-600 dark:hover:bg-gray-200 transition">
          Get Started Now
        </button>
      </div>
    </section>
  );
};

export default CTASection;
