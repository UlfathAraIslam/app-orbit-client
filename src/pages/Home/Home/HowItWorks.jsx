const HowItWorks = () => {
  return (
    <section className="py-16 px-4 bg-white">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-3xl font-bold text-blue-600 mb-4">How It Works</h2>
        <p className="text-gray-600 mb-10 max-w-xl mx-auto">
          Get started in just a few easy steps and enjoy our seamless experience.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
          <div className="bg-gray-100 rounded-lg p-6 hover:shadow-md">
            <h3 className="text-xl font-semibold mb-2 text-blue-500">1. Sign Up</h3>
            <p>Create your account with just an email and password. It’s quick and easy.</p>
          </div>
          <div className="bg-gray-100 rounded-lg p-6 hover:shadow-md">
            <h3 className="text-xl font-semibold mb-2 text-blue-500">2. Explore</h3>
            <p>Browse through our features, products, or services and see what suits you best.</p>
          </div>
          <div className="bg-gray-100 rounded-lg p-6 hover:shadow-md">
            <h3 className="text-xl font-semibold mb-2 text-blue-500">3. Get Results</h3>
            <p>Enjoy the benefits, track performance, and get real value from your actions.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
