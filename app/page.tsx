'use client';

import React from 'react';

export default function HomePage() {
  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const targetId = e.currentTarget.getAttribute('href');
    if (!targetId) return;
    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      targetElement.scrollIntoView({
        behavior: 'smooth',
      });
    }
  };

  const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    alert('Thank you for your inquiry! Our team will get back to you shortly.');
    e.currentTarget.reset();
  };

  return (
    <>
      <header className="main-header">
        <nav className="navbar">
          <div className="logo">Swotah Travel</div>
          <a href="#partner-form" className="cta-button nav-cta" onClick={handleSmoothScroll}>
            Apply Now
          </a>
        </nav>
      </header>

      <main>
        {/* Hero Section */}
        <section className="hero">
          <div className="hero-content">
            <h1 className="hero-title">Partner with Swotah Travel in Nepal</h1>
            <p className="hero-subtitle">
              Join our network of local experts and businesses to showcase the
              best of Nepal to a global audience.
            </p>
            <a href="#partner-form" className="cta-button hero-cta" onClick={handleSmoothScroll}>
              Register Your Business
            </a>
          </div>
        </section>

        {/* Why Partner Section */}
        <section className="feature-section">
          <h2 className="section-title">Why Partner With Us?</h2>
          <div className="feature-grid">
            <div className="feature-card">
              <div className="feature-icon">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 0 1 7.843 4.582M12 3a8.997 8.997 0 0 0-7.843 4.582m15.686 0A11.953 11.953 0 0 1 12 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0 1 21 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0 1 12 16.5c-3.162 0-6.133-.815-8.716-2.247m17.432 0A17.962 17.962 0 0 0 12 16.5c-3.162 0-6.133-.815-8.716-2.247"/>
                </svg>
              </div>
              <h3>Global Exposure</h3>
              <p>
                Showcase your services to a diverse, international audience
                actively looking for authentic Nepali experiences.
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18 9 11.25l4.306 4.306a11.95 11.95 0 0 1 5.814-5.518l2.74-1.22m0 0-5.94-2.281m5.94 2.28-2.28 5.941"/>
                </svg>
              </div>
              <h3>Increased Bookings</h3>
              <p>
                Leverage our established platform to drive more customers and
                boost your revenue year-round.
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 17.25v1.007a3 3 0 0 1-.879 2.122L7.5 21h9l-1.621-.871A3 3 0 0 1 15 18.257V17.25m6-12V15a2.25 2.25 0 0 1-2.25 2.25H5.25A2.25 2.25 0 0 1 3 15V5.25A2.25 2.25 0 0 1 5.25 3h4.5M12 3v13.5"/>
                </svg>
              </div>
              <h3>Easy-to-Use Platform</h3>
              <p>
                Manage your listings, availability, and bookings effortlessly
                with our intuitive partner portal.
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 20.25c4.97 0 9-3.694 9-8.25s-4.03-8.25-9-8.25S3 7.056 3 11.625c0 4.556 4.03 8.25 9 8.25Z"/>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 8.25h9m-9 3.75h9m-9 3.75h.008v.008H7.5v-.008Z"/>
                </svg>
              </div>
              <h3>24/7 Support</h3>
              <p>
                Our local and global teams are committed to your growth and are
                always here to help you succeed.
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h6m-6 2.25h6M12 15.75h7.5M12 18h7.5M12 20.25h7.5M4.5 15.75h.75v4.5h-.75z"/>
                </svg>
              </div>
              <h3>Secure Payments</h3>
              <p>
                Enjoy timely and secure payment processing for all bookings made
                through our platform.
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6a7.5 7.5 0 1 0 7.5 7.5h-7.5V6Z"/>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 10.5H21A7.5 7.5 0 0 0 13.5 3v7.5Z"/>
                </svg>
              </div>
              <h3>Marketing Support</h3>
              <p>
                Benefit from our targeted marketing campaigns that put your
                services in front of the right audience.
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z"/>
                </svg>
              </div>
              <h3>Promote Local Tourism</h3>
              <p>
                Help us showcase Nepal's authentic beauty and culture while
                supporting local communities.
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18.75a60.07 60.07 0 0 1 15.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 0 1 3 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 0 0 .75-.75v-.75m0 0H3.75m0 0h-.375a1.125 1.125 0 0 1-1.125-1.125V6.75"/>
                </svg>
              </div>
              <h3>Competitive Commission</h3>
              <p>
                Benefit from our fair and competitive commission rates,
                designed to help your business thrive.
              </p>
            </div>
          </div>
        </section>

        {/* Who can join */}
        <section className="who-can-join-section">
          <h2 className="section-title">Who We're Looking For</h2>
          <div className="feature-grid who-grid">
            <div className="feature-card">
              <div className="feature-icon">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="m2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25"/>
                </svg>
              </div>
              <h3>Hotels & Homestays</h3>
              <p>
                Offer authentic Nepalese hospitality, from city hotels to
                mountain lodges and local homestays.
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 21v-5.25a2.25 2.25 0 0 1 2.25-2.25h3a2.25 2.25 0 0 1 2.25 2.25V21m0 0h1.5m-1.5 0h-3m-3.75 0H7.5M9 15h6M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"/>
                </svg>
              </div>
              <h3>Trekking & Tour Guides</h3>
              <p>
                Lead travelers through the majestic Himalayas and vibrant cities
                with your expert local knowledge.
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.59 14.37a6 6 0 0 1-5.84 7.38v-4.82m5.84-2.56a17.96 17.96 0 0 0-5.84-2.56m0 0a17.96 17.96 0 0 1-5.84 2.56m5.84-2.56V21M10 16H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2m-4-7h4"/>
                </svg>
              </div>
              <h3>Adventure Operators</h3>
              <p>
                Provide thrilling experiences like rafting, paragliding, bungee
                jumping, and jungle safaris.
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 0 1-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m3 0h1.125c.621 0 1.125-.504 1.125-1.125V14.25m-17.25 4.5v-1.875a3.375 3.375 0 0 1 3.375-3.375h9.75a3.375 3.375 0 0 1 3.375 3.375v1.875"/>
                </svg>
              </div>
              <h3>Vehicle Providers</h3>
              <p>
                Ensure safe and reliable transport for explorers across
                Nepal's diverse terrain.
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.562.562 0 0 0-.586 0L6.982 20.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.562.562 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5Z"/>
                </svg>
              </div>
              <h3>Cultural Experiences</h3>
              <p>
                Share Nepali culture through cooking classes, craft workshops,
                and local performances.
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.362 5.214A8.252 8.252 0 0 1 12 21 8.25 8.25 0 0 1 6.038 7.047 8.287 8.287 0 0 0 9 9.601a8.287 8.287 0 0 0 3-2.553Z"/>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v0a8.25 8.25 0 0 0-3 5.355A8.25 8.25 0 0 1 12 3Z"/>
                </svg>
              </div>
              <h3>Restaurants & Cafes</h3>
              <p>
                Introduce travelers to the rich flavors of Nepali cuisine,
                from momos to dal bhat.
              </p>
            </div>
          </div>
        </section>

        {/* Testimonial Section */}
        <section className="testimonial-section">
          <div className="testimonial-content">
            <p className="testimonial-text">
              "Since joining Swotah Travel, our bookings from international
              tourists have doubled. Their platform is simple to use and the
              support team truly understands the needs of local businesses in
              Nepal."
            </p>
            <p className="testimonial-author">
              - Ramesh Sharma, Manager, Himalayan Vista Lodge
            </p>
          </div>
        </section>

        {/* How It Works Section */}
        <section className="steps-section">
          <h2 className="section-title">Getting Started is Easy</h2>
          <div className="steps-container">
            <div className="step">
              <div className="step-number">1</div>
              <div className="step-content">
                <h3>Fill the Form</h3>
                <p>
                  Submit your details through our quick and easy partnership
                  inquiry form.
                </p>
              </div>
            </div>
            <div className="step">
              <div className="step-number">2</div>
              <div className="step-content">
                <h3>Verification</h3>
                <p>
                  Our team in Nepal will review your application to ensure a
                  great fit for our travelers.
                </p>
              </div>
            </div>
            <div className="step">
              <div className="step-number">3</div>
              <div className="step-content">
                <h3>Get Onboard</h3>
                <p>
                  Once approved, we'll guide you through setting up your
                  profile and listings.
                </p>
              </div>
            </div>
            <div className="step">
              <div className="step-number">4</div>
              <div className="step-content">
                <h3>Start Earning!</h3>
                <p>
                  Begin welcoming Swotah Travel customers and watch your
                  business grow.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Form Section */}
        <section className="form-section" id="partner-form">
          <div className="form-container">
            <h2 className="section-title">Become a Partner Today</h2>
            <form id="inquiry-form" onSubmit={handleFormSubmit}>
              <div className="form-group">
                <label htmlFor="name">Contact Person</label>
                <input type="text" id="name" name="name" required />
              </div>
              <div className="form-group">
                <label htmlFor="business-name">Business Name</label>
                <input type="text" id="business-name" name="business-name" required/>
              </div>
              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input type="email" id="email" name="email" required />
              </div>
              <div className="form-group">
                <label htmlFor="phone">Phone Number</label>
                <input type="tel" id="phone" name="phone" required />
              </div>
              <div className="form-group full-width">
                <label htmlFor="address">Business Address</label>
                <input type="text" id="address" name="address" required />
              </div>
              <div className="form-group full-width">
                <label htmlFor="partner-type">Type of Service</label>
                <select id="partner-type" name="partner-type" required>
                  <option value="">Select a service type...</option>
                  <option value="hotel-homestay">Hotels & Homestays</option>
                  <option value="guide">Trekking & Tour Guides</option>
                  <option value="adventure">Adventure Operators</option>
                  <option value="transport">Vehicle Providers</option>
                  <option value="culture">Cultural Experiences</option>
                  <option value="restaurant">Restaurants & Cafes</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div className="form-group full-width">
                <label htmlFor="message">Message</label>
                <textarea id="message" name="message" rows={4} placeholder="Tell us a bit about your business and services in Nepal..." required></textarea>
              </div>
              <button type="submit" className="cta-button form-submit">
                Submit Inquiry
              </button>
            </form>
          </div>
        </section>
      </main>

      <footer className="main-footer">
        <p>&copy; 2024 Swotah Travel. All Rights Reserved.</p>
      </footer>
    </>
  );
}
