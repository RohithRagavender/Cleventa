const Clients = () => {
  const clients = [
    { name: 'Client A', industry: 'Technology' },
    { name: 'Client B', industry: 'Finance' },
    { name: 'Client C', industry: 'Healthcare' },
    { name: 'Client D', industry: 'Education' },
    { name: 'Client E', industry: 'Retail' },
    { name: 'Client F', industry: 'Manufacturing' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-4xl font-bold text-gray-900 mb-12 text-center">Our Clients</h1>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {clients.map((client, index) => (
            <div key={index} className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-blue-600 text-xl">👥</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">{client.name}</h3>
              <p className="text-gray-600">{client.industry}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Clients;