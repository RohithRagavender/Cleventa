const About = () => {
  return (
    <div className="min-h-screen bg-white py-16">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-4xl font-bold text-gray-900 mb-8 text-center">About Us</h1>
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">Our Story</h2>
            <p className="text-gray-600 mb-4">
              Cleventa was founded with a vision to revolutionize the way businesses approach digital transformation.
            </p>
            <p className="text-gray-600">
              With years of experience and a dedicated team of professionals, we deliver solutions that drive real results.
            </p>
          </div>
          <div className="bg-gray-100 h-64 rounded-lg flex items-center justify-center">
            <span className="text-gray-500">About Image</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;