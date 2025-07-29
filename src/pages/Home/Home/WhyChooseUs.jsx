const WhyChooseUs = () => {
  return (
    <section className="py-16 px-4 bg-gray-50">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-4 text-blue-600">Why Choose Us?</h2>
        <p className="mb-10 text-gray-600 max-w-xl mx-auto">
          We provide top-notch features that make your experience smooth and efficient.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white shadow-md rounded-lg p-6 hover:shadow-lg transition">
            <h3 className="text-xl font-semibold text-blue-500 mb-2">Fast Performance</h3>
            <p className="text-gray-600">Experience lightning-fast speeds with our optimized platform.</p>
          </div>
          <div className="bg-white shadow-md rounded-lg p-6 hover:shadow-lg transition">
            <h3 className="text-xl font-semibold text-blue-500 mb-2">Secure & Reliable</h3>
            <p className="text-gray-600">Your data is safe with us. We follow industry security standards.</p>
          </div>
          <div className="bg-white shadow-md rounded-lg p-6 hover:shadow-lg transition">
            <h3 className="text-xl font-semibold text-blue-500 mb-2">24/7 Support</h3>
            <p className="text-gray-600">Our team is always available to assist you, day or night.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
