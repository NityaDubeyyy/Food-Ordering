import React from 'react';
import { Link } from 'react-router-dom';
import { Utensils, Github, Download, Handshake, Code } from 'lucide-react';
import ThemeToggle from '../components/ThemeToggle';

const AboutUs: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-950 transition-colors duration-300">
      {/* Header */}
      <header className="bg-white dark:bg-gray-900 shadow-sm border-b border-gray-100 dark:border-gray-800">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center space-x-3">
              <Utensils className="w-8 h-8 text-green-600 dark:text-green-500" />
              <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-teal-600 dark:from-green-400 dark:to-teal-400">
                Uni Cafes
              </h1>
            </Link>
            <div className="flex items-center space-x-4">
              <ThemeToggle />
              <Link
                to="/"
                className="text-green-600 dark:text-green-400 hover:text-green-700 dark:hover:text-green-300 font-semibold transition-colors"
              >
                Back to Home
              </Link>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-16">
        <h1 className="text-5xl font-bold text-center mb-16 text-transparent bg-clip-text bg-gradient-to-r from-blue-800 to-blue-900 dark:from-blue-400 dark:to-blue-200">
          About Us
        </h1>

        {/* Our Story Section */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold mb-8 text-blue-900 dark:text-blue-300">Our Story</h2>
          <div className="bg-white dark:bg-gray-800/50 backdrop-blur-sm border border-gray-100 dark:border-gray-700/50 rounded-2xl p-8 shadow-lg">
            <p className="text-gray-600 dark:text-gray-300 text-lg mb-6 leading-relaxed">
              It all started with a soggy sandwich and a watered-down cold coffee.
            </p>
            <p className="text-gray-600 dark:text-gray-300 text-lg mb-6 leading-relaxed">
              That 30-minute wait cost them more than a meal—it cost them valuable study time.
            </p>
            <p className="text-gray-600 dark:text-gray-300 text-lg mb-6 leading-relaxed">
              Over a disappointing sip of coffee, Nitya muttered, "Why can't we just order ahead?" 
              Shrishti raised an eyebrow—then grinned. "Why not?"
            </p>
            <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed">
              That week, Shrishti put her usual assignments on hold and turned her hostel room into a 
              brainstorming hub. She mapped out campus cafes, interviewed 50+ students about their 
              biggest food frustrations ("Prices change every day!", "I never know what's actually good!"), 
              and coded a bare-bones app during late-night sessions fueled by instant noodles.
            </p>
          </div>
        </section>

        {/* The Team Section */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold mb-8 text-blue-900 dark:text-blue-300">The Team</h2>
          <div className="bg-white dark:bg-gray-800/50 backdrop-blur-sm border border-gray-100 dark:border-gray-700/50 rounded-2xl p-8 shadow-lg mb-12">
            <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed">
              We're a team of students-turned-founders who've lived the chaos we're solving. From coding 
              all-nighters to negotiating with canteen owners, we've built Uni Cafes with grit, 
              caffeine, and a shared belief that no student should choose between food and time.
            </p>
          </div>

          <h3 className="text-2xl font-bold text-center text-blue-900 dark:text-blue-300 mb-8">Meet the Minds Behind Uni Cafes</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Shrishti */}
            <div className="bg-white dark:bg-gray-800/50 backdrop-blur-sm border border-gray-100 dark:border-gray-700/50 rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col items-center text-center">
              <div className="w-20 h-20 bg-gradient-to-tr from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-white text-2xl font-bold shadow-md mb-4 relative overflow-hidden group">
                <span className="relative z-10">S</span>
                <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <Code className="w-6 h-6 text-white" />
                </div>
              </div>
              <h4 className="text-lg font-bold text-blue-900 dark:text-blue-300">Shrishti</h4>
              <p className="text-green-600 dark:text-green-400 font-semibold text-sm mb-3">Co-Founder & Tech Lead</p>
              <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-6">
                Tech wizard who can debug code faster than you can say "burger". Fuels the development with midnight coffee.
              </p>
              <div className="mt-auto flex space-x-3">
                <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                  <Github className="w-5 h-5" />
                </a>
              </div>
            </div>

            {/* Nitya */}
            <div className="bg-white dark:bg-gray-800/50 backdrop-blur-sm border border-gray-100 dark:border-gray-700/50 rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col items-center text-center">
              <div className="w-20 h-20 bg-gradient-to-tr from-green-500 to-teal-600 rounded-full flex items-center justify-center text-white text-2xl font-bold shadow-md mb-4 relative overflow-hidden group">
                <span className="relative z-10">N</span>
                <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <Utensils className="w-6 h-6 text-white" />
                </div>
              </div>
              <h4 className="text-lg font-bold text-blue-900 dark:text-blue-300">Nitya</h4>
              <p className="text-green-600 dark:text-green-400 font-semibold text-sm mb-3">Co-Founder & Product Lead</p>
              <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-6">
                Product visionary who mutters the big questions. Bridging the gap between student cravings and seamless campus design.
              </p>
              <div className="mt-auto flex space-x-3">
                <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                  <Github className="w-5 h-5" />
                </a>
              </div>
            </div>

            {/* Anurag */}
            <div className="bg-white dark:bg-gray-800/50 backdrop-blur-sm border border-gray-100 dark:border-gray-700/50 rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col items-center text-center">
              <div className="w-20 h-20 bg-gradient-to-tr from-purple-500 to-pink-600 rounded-full flex items-center justify-center text-white text-2xl font-bold shadow-md mb-4 relative overflow-hidden group">
                <span className="relative z-10">A</span>
                <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <Handshake className="w-6 h-6 text-white" />
                </div>
              </div>
              <h4 className="text-lg font-bold text-blue-900 dark:text-blue-300">Anurag</h4>
              <p className="text-green-600 dark:text-green-400 font-semibold text-sm mb-3">Co-Founder & Operations Lead</p>
              <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-6">
                Operations champion who connects the dots. Negotiating with canteen partners to ensure meals are hot and on time.
              </p>
              <div className="mt-auto flex space-x-3">
                <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                  <Github className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Our Vision Section */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold mb-8 text-blue-900 dark:text-blue-300">Our Vision</h2>
          <div className="bg-white dark:bg-gray-800/50 backdrop-blur-sm border border-gray-100 dark:border-gray-700/50 rounded-2xl p-8 shadow-lg">
            <p className="text-gray-600 dark:text-gray-300 text-lg mb-6 leading-relaxed">
              We're not just building an app—we're redefining campus life. By 2030, we aim to:
            </p>
            <ul className="space-y-4 text-gray-600 dark:text-gray-300 text-lg">
              <li className="flex items-center">
                <span className="w-2 h-2 bg-green-500 dark:bg-green-400 rounded-full mr-3"></span>
                Partner with 100+ colleges
              </li>
              <li className="flex items-center">
                <span className="w-2 h-2 bg-green-500 dark:bg-green-400 rounded-full mr-3"></span>
                Reduce student wait times by 70%
              </li>
              <li className="flex items-center">
                <span className="w-2 h-2 bg-green-500 dark:bg-green-400 rounded-full mr-3"></span>
                Become the go-to platform for hassle-free campus dining
              </li>
            </ul>
          </div>
        </section>

        {/* Join the Movement Section */}
        <section>
          <h2 className="text-3xl font-bold mb-8 text-blue-900 dark:text-blue-300">Join the Movement</h2>
          <div className="bg-white dark:bg-gray-800/50 backdrop-blur-sm border border-gray-100 dark:border-gray-700/50 rounded-2xl p-8 shadow-lg">
            <p className="text-gray-600 dark:text-gray-300 text-lg mb-8 leading-relaxed">
              Whether you're a student, canteen owner, or fellow innovator, help us make campus dining better.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-green-50 dark:bg-green-900/20 border border-green-100 dark:border-green-800/30 p-6 rounded-xl transition-transform hover:-translate-y-1">
                <div className="flex items-center mb-4">
                  <Download className="w-6 h-6 text-green-600 dark:text-green-400 mr-2" />
                  <h3 className="text-lg font-semibold text-green-800 dark:text-green-300">Students</h3>
                </div>
                <p className="text-gray-600 dark:text-gray-400 mb-4">Download the app and #SkipTheQueue.</p>
                <button className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 dark:bg-green-500 dark:hover:bg-green-600 transition-colors shadow-sm">
                  Get the App
                </button>
              </div>
              <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-800/30 p-6 rounded-xl transition-transform hover:-translate-y-1">
                <div className="flex items-center mb-4">
                  <Handshake className="w-6 h-6 text-blue-600 dark:text-blue-400 mr-2" />
                  <h3 className="text-lg font-semibold text-blue-800 dark:text-blue-300">Canteens</h3>
                </div>
                <p className="text-gray-600 dark:text-gray-400 mb-4">Partner with us to grow your reach</p>
                <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 transition-colors shadow-sm">
                  Partner Up
                </button>
              </div>
              <div className="bg-purple-50 dark:bg-purple-900/20 border border-purple-100 dark:border-purple-800/30 p-6 rounded-xl transition-transform hover:-translate-y-1">
                <div className="flex items-center mb-4">
                  <Github className="w-6 h-6 text-purple-600 dark:text-purple-400 mr-2" />
                  <h3 className="text-lg font-semibold text-purple-800 dark:text-purple-300">Builders</h3>
                </div>
                <p className="text-gray-600 dark:text-gray-400 mb-4">Check our GitHub for open-source tools.</p>
                <button className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 dark:bg-purple-500 dark:hover:bg-purple-600 transition-colors shadow-sm">
                  View GitHub
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-50 dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800 py-8 mt-20 transition-colors duration-300">
        <div className="container mx-auto px-4 text-center text-gray-600 dark:text-gray-400">
          <p>&copy; 2025 Uni Cafes. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default AboutUs; 