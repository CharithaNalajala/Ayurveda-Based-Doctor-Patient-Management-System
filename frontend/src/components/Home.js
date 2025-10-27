import React from 'react';
import { Calendar, Clipboard, HeartPulse, User, Users, Globe } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Button = ({ children, primary, onClick, ...props }) => (
  <button
    className={`inline-flex items-center justify-center px-5 py-2 text-sm font-medium rounded-lg shadow-md transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 ${
      primary
        ? 'text-white bg-green-700 hover:bg-green-800 focus:ring-green-600'
        : 'text-gray-700 bg-white hover:bg-gray-100 focus:ring-green-600'
    }`}
    onClick={onClick}
    {...props}
  >
    {children}
  </button>
);

const Card = ({ icon: Icon, title, description }) => (
  <div className="rounded-xl shadow-lg p-6 bg-amber-50 flex flex-col items-start hover:scale-105 transition-transform">
    <Icon className="w-10 h-10 text-green-700 mb-4" />
    <h3 className="text-2xl font-semibold mb-2 text-green-900">{title}</h3>
    <p className="text-gray-700">{description}</p>
  </div>
);

const Section = ({ children, bg, height }) => (
  <section className={`${bg || 'bg-amber-50'} ${height || 'py-20'}`}>
    <div className="container mx-auto px-6">{children}</div>
  </section>
);

const Home = () => {
  const navigate = useNavigate();
  const handleButtonClick = (route) => navigate(route);

  return (
    <div className="flex flex-col min-h-screen font-sans">
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-4 bg-green-700 text-white shadow-md">
        <div className="flex items-center gap-2">
          <Users className="w-8 h-8 text-amber-100" />
          <span className="text-2xl font-bold">Ayurveda Diet Manager</span>
        </div>
        <nav className="flex items-center gap-4">
          <Button primary onClick={() => handleButtonClick('/login')}>Login</Button>
          <Button onClick={() => handleButtonClick('/signup')}>Sign Up</Button>
        </nav>
      </header>

      {/* Hero Section */}
      <Section bg="bg-green-100" height="min-h-[30rem]">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div>
            <h1 className="text-5xl font-bold text-green-900 mb-6">
              Personalized Ayurveda Diet Plans
            </h1>
            <p className="text-xl text-green-800 mb-10">
              Create holistic, dosha-based diet charts for patients with ease.
              Integrate traditional Ayurveda wisdom with modern nutrition science.
            </p>
            <div className="flex gap-4">
              <Button primary onClick={() => handleButtonClick('/login')}>Get Started</Button>
              <Button onClick={() => handleButtonClick('/login')}>View Features</Button>
            </div>
          </div>
          <div className="bg-amber-50 w-full h-full min-h-[20rem] rounded-xl overflow-hidden flex justify-center items-center">
            <img src="https://franchiseindia.s3.ap-south-1.amazonaws.com/uploads/content/wi/art/5d36f68f6e442.jpeg" alt="Ayurveda Health" className="w-full h-full object-cover rounded-xl" />
          </div>
        </div>
      </Section>

      {/* Features Section */}
      <Section>
        <h2 className="text-4xl font-bold text-green-900 mb-12 text-center">
          Core Features
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { icon: User, title: "Patient Management", description: "Track patient records, dosha assessments, and dietary preferences." },
            { icon: HeartPulse, title: "Diet Chart Creation", description: "Generate balanced, Ayurveda-compliant diet plans automatically." },
            { icon: Calendar, title: "Appointment Scheduling", description: "Manage consultations and follow-ups seamlessly." },
          ].map((card, index) => (
            <Card key={index} {...card} />
          ))}
        </div>
      </Section>

      {/* Why Ayurveda Section */}
      <Section bg="bg-amber-50" height="min-h-[25rem]">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="bg-green-100 w-full h-64 min-h-[18rem] rounded-xl overflow-hidden flex justify-center items-center">
            <img src="https://pankajakasthuri.in/cdn/shop/articles/blog_23-01-2020-26_1024x1024.png?v=1694432430" alt="Dosha Balance" className="w-full h-full object-cover rounded-xl" />
          </div>
          <div>
            <h2 className="text-3xl font-bold mb-4 text-green-900">Why Choose Ayurveda?</h2>
            <p className="text-lg text-green-800 mb-6">
              Ayurveda provides a holistic approach to health by considering body constitution, food properties, and lifestyle.
              Our platform helps doctors apply these principles efficiently.
            </p>
            <div className="flex gap-4">
              <Button primary onClick={() => handleButtonClick('/login')}>Explore Features</Button>
              <Button onClick={() => handleButtonClick('/login')}>Start Now</Button>
            </div>
          </div>
        </div>
      </Section>

      {/* Footer */}
      <footer className="bg-green-700 py-6 mt-auto text-white">
        <div className="container mx-auto px-6 text-center">
          <p>&copy; 2025 Ayurveda Diet Manager. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Home;
