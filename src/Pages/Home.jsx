import { useState, useEffect } from 'react';
import video from '../assets/images/Home.mp4';
import logo from '../assets/images/logo.png';

// import image of CEO
import ceo from '../assets/images/CEO.jpg';
import brief from '../assets/images/brief.avif';
import icon from '../assets/images/Icon2.avif';

// Import all your heritage images
import heritage1 from '../assets/images/heritage-1.png';
import heritage2 from '../assets/images/heritage-2.png';
import heritage3 from '../assets/images/heritage-3.png';
import heritage4 from '../assets/images/heritage-4.png';
import heritage5 from '../assets/images/heritage-5.png';
import heritage6 from '../assets/images/heritage-6.png';
import heritage7 from '../assets/images/heritage-7.png';

// import all your client images
import client1 from '../assets/images/client-1.png';
import client2 from '../assets/images/client-2.png';
import client3 from '../assets/images/client-3.png';
import client4 from '../assets/images/client-4.png';
import client5 from '../assets/images/client-5.png';

// import brands stories and campaigns images 
import brand1 from '../assets/images/1.png';
import brand2 from '../assets/images/2.png';
import brand3 from '../assets/images/3.png';
import brand4 from '../assets/images/4.png';
import brand5 from '../assets/images/5.png';
import brand6 from '../assets/images/6.png';
import brand7 from '../assets/images/7.png';
import brand8 from '../assets/images/8.png';
import brand9 from '../assets/images/9.png';
import brand10 from '../assets/images/10.png';
import brand11 from '../assets/images/11.png';
import brand13 from '../assets/images/13.png';
import brand14 from '../assets/images/14.png';
import brand15 from '../assets/images/15.png';
import brand16 from '../assets/images/16.png';
import brand17 from '../assets/images/17.png';
import brand18 from '../assets/images/18.png';
import brand19 from '../assets/images/19.png';
import brand20 from '../assets/images/20.png';
import brand21 from '../assets/images/21.png';
import brand22 from '../assets/images/22.png';
import brand23 from '../assets/images/23.png';
import brand24 from '../assets/images/24.png';
import brand25 from '../assets/images/25.png';

const Home = () => {
  const [activeService, setActiveService] = useState(0);
  const [currentHeritage, setCurrentHeritage] = useState(0);
  const [currentClient, setCurrentClient] = useState(0);
  const [currentCampaign, setCurrentCampaign] = useState(0);

  const services = [
    {
      title: 'Brand Strategy & Identity',
      content: 'Define and craft the visual and verbal identity of a client’s brand so it stands out and speaks meaningfully.',
      point: 'Key deliverables: brand-audit, positioning statement, brand architecture, logo & identity system, brand guidelines, tone of voice, brand launch/stakeholder roll-out.',
    },
    {
      title: 'Creative & Collateral Desgin',
      content: 'Bring the brand to life via creative assets for both internal (staff-facing) and external (customer-facing) touchpoints.',
      point: 'Key deliverables: marketing collateral (brochures, flyers, posters), signage and outdoor branding, packaging, digital graphics, motion/animation assets, copywriting and content creation.',
    },
    {
      title: 'Performance Digital Marketing',
      content: 'Build the client’s digital “front-door” — from website design to development, ensuring a seamless, on-brand, user-friendly experience.',
      point: 'Key deliverables: UX/UI design, responsive website development, CMS set-up, optimisation for performance and SEO, website maintenance and updates.',
    },
    {
      title: 'Content Strategy & Enagagement',
      content: 'Create, package and distribute relevant content that nurtures audience relationships, builds brand authority and supports both branding and performance goals.',
      point: 'Key deliverables: content-strategy roadmap, editorial calendar, copywriting, visual and video content, email-marketing workflows, social-media content and community engagement.',
    }
  ];

  // Use the imported images directly
  const heritageImages = [
    heritage1,
    heritage2,
    heritage3,
    heritage4,
    heritage5,
    heritage6,
    heritage7
  ];

  const clients = [
    client1,
    client2,
    client3,
    client4,
    client5
  ];

  const campaigns = [
    brand1,
    brand2,
    brand3,
    brand4,
    brand5,
    brand6,
    brand7,
    brand8,
    brand9,
    brand10,
    brand11,
    brand13,
    brand14,
    brand15,
    brand16,
    brand17,
    brand18,
    brand19,
    brand20,
    brand21,
    brand22,
    brand23,
    brand24,
    brand25
  ];

  // Auto-rotate carousels
  useEffect(() => {
    const heritageInterval = setInterval(() => {
      setCurrentHeritage((prev) => (prev + 1) % heritageImages.length);
    }, 4000);

    const clientInterval = setInterval(() => {
      setCurrentClient((prev) => (prev + 1) % clients.length);
    }, 3000);

    const campaignInterval = setInterval(() => {
      setCurrentCampaign((prev) => (prev + 1) % campaigns.length);
    }, 3500);

    return () => {
      clearInterval(heritageInterval);
      clearInterval(clientInterval);
      clearInterval(campaignInterval);
    };
  }, [heritageImages.length, clients.length, campaigns.length]);

  // Manual navigation functions
  const nextSlide = (setter, length) => {
    setter((prev) => (prev + 1) % length);
  };

  const prevSlide = (setter, length) => {
    setter((prev) => (prev - 1 + length) % length);
  };

  return (
    <div className="min-h-screen">
      {/* Section 1: Hero Video */}
      <section className="relative h-screen w-full overflow-hidden">
        <div className="absolute inset-0 w-full h-full">
          <video
            className="w-full h-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
          >
            <source src={video} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>

        <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center md:hidden">
          <div className="text-center text-white px-4 sm:px-6 w-full max-w-4xl">
            <h1 className="text-3xl xs:text-4xl font-bold mb-4 leading-tight">
              Welcome to{' '}
              <span className="text-blue-400 bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                Cleventa
              </span>
            </h1>
            <p className="text-base sm:text-lg mb-6 max-w-2xl mx-auto leading-relaxed px-2">
              We provide exceptional services to help your business grow and succeed in the digital world.
            </p>
          </div>
        </div>
      </section>

      {/* Section 2: Beyond the Brief */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">
            Beyond the Brief
          </h2>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-lg text-gray-600 mb-6 text-justify">
                At Cleventa Advertising Agency, we're a boutique creative powerhouse specialising in branding and social media marketing — with website development and event management coming soon. We believe in bold ideas and exceptional experiences, building brand moments that don't just grab attention, but leave a lasting impact.
                <br />
                <br />
                We go beyond visuals and logistics — we craft identity, shape emotion, and engineer influence. Now, with our corporate brand consulting arm, we partner with businesses of all sizes to elevate your brand, amplify your visibility, and drive your revenue upward.
              </p>
              <ul className="space-y-3">
                {['Strategic Thinking', 'Creative Excellence', 'Results-Driven', 'Client-Centric Approach'].map((item, index) => (
                  <li key={index} className="flex items-center text-gray-700">
                    <span className="w-2 h-2 bg-blue-600 rounded-full mr-3"></span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="h-96 rounded-lg flex items-center justify-center">
              <img src={brief} alt="Beyond the Brief" className='h-full w-full object-cover rounded-3xl' />
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: CEO Section - ADDED BACK */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="h-150 rounded-lg flex items-center justify-center">
              <img src={ceo} alt="CEO of Cleventa" className='h-full w-full object-cover rounded-3xl' />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-red-500 mb-6">LEGACY IN BRANDING</h2>
              <p className="text-lg text-gray-600 mb-4">
                With over 23 years of experience in the branding and creative industry, I have had the privilege of working with
                leading agencies and delivering impactful campaigns, identities, and brand transformations.
                Those years shaped my understanding of what makes a brand resonate, what creates clarity, and what drives real engagement.
                <br />
                <br />
                In founding Cleventa Advertising Agnecy, my aim is simple: to bring all that hard-earned insight, discipline, creativity,
                and strategic thinking into a boutique environment where every brand moment matters. While Cleventa is new, the experience,
                the lessons, the relationships, and the know-how behind it are deep and proven.
                <br />
                <br />
                At Cleventa, we believe in going “Beyond the brief” — not just by fulfilling expectations,
                but by elevating them. We are curators of emotion, architects of identity, and creators of impact.
              </p>
              <div className="mt-6">
                <p className="font-bold text-gray-900">Prakash S</p>
                <p className="text-gray-600">Founder & Director   </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Our Services */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">Our Services</h2>
          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-4">
              {services.map((service, index) => (
                <div key={index} className="border border-gray-200 rounded-lg">
                  <button
                    className="w-full px-6 py-4 text-left flex justify-between items-center bg-gray-50 hover:bg-gray-100 transition-colors duration-200"
                    onClick={() => setActiveService(index)}
                  >
                    <span className="text-lg font-semibold text-gray-800">{service.title}</span>
                    <span className={`transform transition-transform duration-200 ${activeService === index ? 'rotate-180' : ''}`}>
                      ▼
                    </span>
                  </button>
                  {activeService === index && (
                    <div className="px-6 py-4 bg-white">
                      <p className="text-gray-600">{service.content}</p>
                      <p className="text-gray-600 mt-2">{service.point}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
            <img src={icon} alt="Motivational Image" className='h-full w-full object-cover rounded-3xl' />
          </div>
        </div>
      </section>

      {/* Section 5: Heritage & Excellence Carousel */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-3xl mx-auto px-4">
          <div className="mb-16">
            <h1 className="text-xl  text-center text-gray-900 mb-5 ">As Creative Head/Graphic Designer, Brand Manager & Digital Marketing Lead, drove strategic branding and digital marketing across top-tier hospitals</h1>
            <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">Heritage & Excellence</h2>

            <div className="relative max-w-6xl mx-auto">
              {/* Carousel Container */}
              <div className="overflow-hidden rounded-lg bg-white shadow-xl">
                <div className="flex">
                  {heritageImages.map((image, index) => (
                    <div
                      key={index}
                      className={`w-full flex-shrink-0 p-4 ${currentHeritage === index ? 'block' : 'hidden'}`}
                    >
                      <div className="bg-gray-200 h-80 rounded-lg flex items-center justify-center">
                        <img
                          src={image}
                          alt={`Heritage ${index + 1}`}
                          className="max-h-full max-w-full object-contain"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Navigation Buttons */}
              <button
                onClick={() => prevSlide(setCurrentHeritage, heritageImages.length)}
                className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-3 rounded-full hover:bg-opacity-70 transition-all duration-200"
              >
                ‹
              </button>
              <button
                onClick={() => nextSlide(setCurrentHeritage, heritageImages.length)}
                className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-3 rounded-full hover:bg-opacity-70 transition-all duration-200"
              >
                ›
              </button>

              {/* Indicators */}
              <div className="flex justify-center mt-4 space-x-2">
                {heritageImages.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentHeritage(index)}
                    className={`w-3 h-3 rounded-full transition-all duration-200 ${currentHeritage === index ? 'bg-blue-600' : 'bg-gray-300'
                      }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Clients Carousel */}
          <div>
            <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">Our Clients</h2>

            <div className="relative max-w-6xl mx-auto">
              <div className="overflow-hidden rounded-lg bg-white shadow-lg">
                <div className="flex">
                  {clients.map((image, index) => (
                    <div
                      key={index}
                      className={`w-full flex-shrink-0 p-4 ${currentClient === index ? 'block' : 'hidden'}`}
                    >
                      <div className="bg-gray-200 h-80 rounded-lg flex items-center justify-center">
                        <img
                          src={image}
                          alt={`Client ${index + 1}`}
                          className="max-h-full max-w-full object-contain"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <button
                onClick={() => prevSlide(setCurrentClient, clients.length)}
                className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-70 transition-all duration-200"
              >
                ‹
              </button>
              <button
                onClick={() => nextSlide(setCurrentClient, clients.length)}
                className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-70 transition-all duration-200"
              >
                ›
              </button>

              <div className="flex justify-center mt-4 space-x-2">
                {clients.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentClient(index)}
                    className={`w-2 h-2 rounded-full transition-all duration-200 ${currentClient === index ? 'bg-blue-600' : 'bg-gray-300'
                      }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 6: Brand Store & Campaigns Carousel */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">Brand Store & Campaigns</h2>

          <div className="relative max-w-6xl mx-auto">
            <div className="overflow-hidden rounded-lg bg-white shadow-xl">
              <div className="flex">
                {campaigns.map((image, index) => (
                  <div
                    key={index}
                    className={`w-full flex-shrink-0 p-4 ${currentCampaign === index ? 'block' : 'hidden'}`}
                  >
                    <div className="bg-gray-200 h-80 rounded-lg flex items-center justify-center">
                      <img
                        src={image}
                        alt={`Brands ${index + 1}`}
                        className="max-h-full max-w-full object-contain"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={() => prevSlide(setCurrentCampaign, campaigns.length)}
              className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-3 rounded-full hover:bg-opacity-70 transition-all duration-200"
            >
              ‹
            </button>
            <button
              onClick={() => nextSlide(setCurrentCampaign, campaigns.length)}
              className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-3 rounded-full hover:bg-opacity-70 transition-all duration-200"
            >
              ›
            </button>

            <div className="flex justify-center mt-4 space-x-2">
              {campaigns.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentCampaign(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-200 ${currentCampaign === index ? 'bg-blue-600' : 'bg-gray-300'
                    }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 7: Why Choose Us */}
      <section className="py-20 bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12">Why Choosing Cleventa?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🎯</span>
              </div>
              <h3 className="text-xl font-semibold mb-3">Strategic Precision</h3>
              <p className="text-blue-100">Data-driven strategies tailored to your specific business goals and target audience.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">💡</span>
              </div>
              <h3 className="text-xl font-semibold mb-3">Creative Innovation</h3>
              <p className="text-blue-100">Fresh, innovative ideas that break through the noise and capture attention.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🚀</span>
              </div>
              <h3 className="text-xl font-semibold mb-3">Proven Results</h3>
              <p className="text-blue-100">Track record of delivering measurable results and ROI for our clients.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 8: Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="md:col-span-1">
              <div className="flex items-center mb-4">
                <img
                  src={logo}
                  alt="Cleventa Logo"
                  className="h-35 w-auto" // Adjust height as needed
                />
              </div>
              <p className="text-gray-400 text-sm mt-4">
                Transforming brands through innovative advertising and strategic marketing solutions.
              </p>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-2">
                {['Home', 'About', 'Services', 'Gallery', 'Clients', 'Blog', 'Contact'].map((item) => (
                  <li key={item}>
                    <a href="#" className="text-gray-400 hover:text-white transition-colors duration-200 text-sm">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Services</h3>
              <ul className="space-y-2">
                {['Digital Marketing', 'Brand Strategy', 'Creative Design', 'Video Production', 'Social Media', 'Web Development'].map((service) => (
                  <li key={service}>
                    <a href="#" className="text-gray-400 hover:text-white transition-colors duration-200 text-sm">
                      {service}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4 text-lg">Contact Info</h3>
              <div className="space-y-2 text-sm text-gray-400">
                <p className='text-base font-semibold'>Cleventa Advertising LLP</p>
                <p>Subhamm Apartments, 32, E2 Block,</p>
                <p>150 Eastern Bypass Road, Thiruvanchery,</p>
                <p>Chennai-600 126, TN, India.</p>
                <p>cleventa.ads@gmail.com</p>
                <p>+91 74030 94030 / 90030 99243</p>
              </div>
            </div>
          </div>

          <div className=" mt-2 pt-8 text-center">
            <p className="text-gray-400 text-sm">
              © 2025 by Cleventa Advertising LLP
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;