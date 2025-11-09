const Gallery = () => {
  const projects = Array(6).fill(null).map((_, index) => ({
    id: index + 1,
    title: `Project ${index + 1}`,
  }));

  return (
    <div className="min-h-screen bg-white py-16">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-4xl font-bold text-gray-900 mb-12 text-center">Our Gallery</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div key={project.id} className="bg-gray-100 h-64 rounded-lg flex items-center justify-center">
              <div className="text-center">
                <span className="text-2xl mb-2">🖼️</span>
                <p className="text-gray-700 font-medium">{project.title}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Gallery;