const Services = () => {
  const services = [
    {
      title: 'Web Development',
      description: 'Custom web applications built with modern technologies.',
      icon: '💻'
    },
    {
      title: 'Digital Marketing',
      description: 'Strategic marketing campaigns to boost your online presence.',
      icon: '📈'
    },
    {
      title: 'UI/UX Design',
      description: 'Beautiful and intuitive designs that enhance user experience.',
      icon: '🎨'
    },
    {
      title: 'Consulting',
      description: 'Expert advice to guide your digital transformation journey.',
      icon: '🔍'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-4xl font-bold text-gray-900 mb-12 text-center">Our Services</h1>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <div key={index} className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200">
              <div className="text-3xl mb-4">{service.icon}</div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">{service.title}</h3>
              <p className="text-gray-600">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Services;