// src/pages/Home.tsx

import { Link } from "react-router-dom";
import { FaArrowRight, FaPlay, FaChartLine, FaRobot, FaShieldAlt } from "react-icons/fa";

export default function Home() {
  return (
    <div className="min-h-screen bg-dark-900 text-text-primary overflow-hidden">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-dark-900/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6">
          <nav className="flex items-center justify-between h-16 md:h-20">
            {/* Left Navigation */}
            <div className="hidden md:flex items-center gap-8">
              <a href="#about" className="nav-link text-sm">About Us</a>
              <a href="#features" className="nav-link text-sm">Key Features</a>
              <a href="#pricing" className="nav-link text-sm">Pricing</a>
            </div>

            {/* Brand */}
            <Link 
              to="/" 
              className="font-display font-extrabold text-xl md:text-2xl text-primary-300 tracking-wide"
            >
              IntelliTrade
            </Link>

            {/* Right Navigation */}
            <div className="flex items-center gap-6">
              <a href="#contacts" className="nav-link text-sm hidden md:block">Contacts</a>
              <a href="#faq" className="nav-link text-sm hidden md:block">FAQ</a>
              
              <Link 
                to="/login"
                className="flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-gradient-to-b from-dark-700/50 to-transparent hover:border-primary-300/30 transition-all duration-300"
              >
                <span className="w-3 h-3 rounded-md border-2 border-primary-300 shadow-[0_0_8px_rgba(121,218,211,0.5)]" />
                <span className="text-sm font-medium">Let's Start</span>
              </Link>
            </div>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <main className="relative min-h-screen flex items-end pb-8 md:pb-16 pt-20">
        {/* Background Glow */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary-300/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-primary-400/5 rounded-full blur-3xl" />
        </div>

        {/* Hero Image */}
        <div className="absolute left-0 bottom-0 w-[55%] md:w-[45%] max-w-2xl z-10 pointer-events-none">
          <div className="relative animate-float-slow">
            <img
              src="/images/altie-hero.png"
              alt="ALTIE - AI Trading Assistant"
              className="w-full h-auto drop-shadow-[0_20px_60px_rgba(0,0,0,0.8)] saturate-[1.05] contrast-[1.05]"
            />
            {/* Glow effect behind image */}
            <div className="absolute inset-0 bg-gradient-radial from-primary-300/20 to-transparent blur-2xl -z-10" />
          </div>
        </div>

        {/* Content Container */}
        <div className="relative z-20 w-full max-w-7xl mx-auto px-6">
          {/* UNLOCK - Top Center */}
          <h1 className="absolute top-[15vh] left-1/2 -translate-x-1/2 font-display font-black text-display-xl text-text-primary uppercase tracking-tight animate-fade-in-down">
            UNLOCK
          </h1>

          {/* Main Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-end min-h-[60vh]">
            {/* Left Column - THE POWER OF AI */}
            <div className="animate-slide-in-left delay-200">
              <h2 className="font-display font-black text-display-lg text-text-primary uppercase leading-none">
                THE POWER
                <br />
                OF AI
              </h2>
            </div>

            {/* Right Column - WITH THE TRADING MAGICIAN */}
            <div className="animate-slide-in-right delay-300">
              <h2 className="font-display font-light text-display-md text-text-secondary uppercase leading-tight">
                WITH THE
                <br />
                TRADING
                <br />
                MAGICIAN
                <span className="block font-black text-text-primary mt-1">
                  ALTIE
                </span>
              </h2>
            </div>
          </div>

          {/* Tagline - Bottom Left */}
          <p className="max-w-md text-text-muted text-sm md:text-base leading-relaxed mt-8 animate-fade-in delay-500">
            I use my abilities to simplify your crypto trading routine by up to 
            <span className="text-primary-300 font-semibold"> 23–25 minutes </span> 
            a day without losing your money.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-4 mt-8 animate-fade-in-up delay-500">
            <Link to="/signup" className="btn-primary">
              <span>Start Trading</span>
              <FaArrowRight className="text-sm" />
            </Link>
            <button className="btn-secondary">
              <FaPlay className="text-xs" />
              <span>Watch Demo</span>
            </button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
          <span className="text-xs text-text-dark">Scroll to explore</span>
          <div className="w-6 h-10 rounded-full border-2 border-white/20 flex items-start justify-center p-2">
            <div className="w-1.5 h-3 bg-primary-300 rounded-full animate-pulse" />
          </div>
        </div>
      </main>

      {/* Features Section */}
      <section id="features" className="relative py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6">
          {/* Section Header */}
          <div className="text-center mb-16">
            <span className="text-primary-300 text-sm font-medium uppercase tracking-wider">
              Why Choose ALTIE
            </span>
            <h2 className="font-display font-bold text-3xl md:text-5xl text-text-primary mt-4">
              Powered by Advanced AI
            </h2>
            <p className="text-text-muted max-w-2xl mx-auto mt-4">
              Experience the future of trading with our intelligent analysis system
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: FaRobot,
                title: "AI Analysis",
                description: "Real-time market analysis powered by advanced machine learning algorithms",
              },
              {
                icon: FaChartLine,
                title: "Smart Signals",
                description: "Accurate buy/sell signals with confidence scores and entry points",
              },
              {
                icon: FaShieldAlt,
                title: "Risk Management",
                description: "Intelligent stop-loss and take-profit recommendations to protect your capital",
              },
            ].map((feature, idx) => (
              <div
                key={idx}
                className="card card-hover p-8 group"
              >
                <div className="w-14 h-14 rounded-2xl bg-primary-300/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <feature.icon className="text-2xl text-primary-300" />
                </div>
                <h3 className="font-display font-semibold text-xl text-text-primary mb-3">
                  {feature.title}
                </h3>
                <p className="text-text-muted text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative py-16 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: "50K+", label: "Active Traders" },
              { value: "89%", label: "Success Rate" },
              { value: "$2.4M", label: "Daily Volume" },
              { value: "24/7", label: "AI Monitoring" },
            ].map((stat, idx) => (
              <div key={idx} className="text-center">
                <div className="font-display font-bold text-3xl md:text-4xl text-primary-300">
                  {stat.value}
                </div>
                <div className="text-text-muted text-sm mt-2">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 md:py-32">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="font-display font-bold text-3xl md:text-5xl text-text-primary mb-6">
            Ready to Transform Your Trading?
          </h2>
          <p className="text-text-muted text-lg mb-8 max-w-2xl mx-auto">
            Join thousands of traders who trust ALTIE to make smarter decisions
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link to="/signup" className="btn-primary text-lg px-8 py-4">
              Get Started Free
              <FaArrowRight />
            </Link>
            <Link to="/login" className="btn-outline text-lg px-8 py-4">
              Sign In
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="font-display font-extrabold text-xl text-primary-300">
              IntelliTrade
            </div>
            <div className="flex items-center gap-6 text-sm text-text-muted">
              <a href="#" className="hover:text-primary-300 transition-colors">Privacy</a>
              <a href="#" className="hover:text-primary-300 transition-colors">Terms</a>
              <a href="#" className="hover:text-primary-300 transition-colors">Support</a>
            </div>
            <div className="text-sm text-text-dark">
              © 2024 IntelliTrade. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}