const Blog = () => {
  const posts = [
    {
      title: 'The Future of Web Development',
      excerpt: 'Exploring the latest trends and technologies shaping the future of web development.',
      date: 'Nov 5, 2024'
    },
    {
      title: 'Digital Marketing Strategies 2024',
      excerpt: 'Effective digital marketing strategies to grow your business in the current year.',
      date: 'Oct 28, 2024'
    },
    {
      title: 'UI/UX Best Practices',
      excerpt: 'Essential UI/UX principles that every designer should follow for better user engagement.',
      date: 'Oct 15, 2024'
    }
  ];

  return (
    <div className="min-h-screen bg-white py-16">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-4xl font-bold text-gray-900 mb-12 text-center">Our Blog</h1>
        <div className="space-y-8">
          {posts.map((post, index) => (
            <article key={index} className="border-b border-gray-200 pb-8">
              <h2 className="text-2xl font-semibold text-gray-800 mb-3">{post.title}</h2>
              <p className="text-gray-600 mb-4">{post.excerpt}</p>
              <div className="flex items-center justify-between">
                <span className="text-gray-500 text-sm">{post.date}</span>
                <button className="text-blue-600 hover:text-blue-700 font-medium">
                  Read More →
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Blog;