import React from 'react';
import { assets } from '../assets/assests';

const About = () => {
  return (
    <div className="bg-white text-gray-800 font-sans">
      {/* Hero Section */}
      <section className="bg-gray-100 py-16">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-4xl font-bold mb-4">About Our Online Shop</h1>
          <p className="text-lg max-w-2xl mx-auto">
            We provide the best quality products at unbeatable prices. Trusted by thousands, we aim to deliver happiness at your doorstep.
          </p>
        </div>
      </section>

      {/* Company Info */}
      <section className="py-16">
        <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <img
            src={assets.logo}
            alt="Our Store"
            className="rounded-xl shadow-md"
          />
          <div>
            <h2 className="text-3xl font-semibold mb-4">Who We Are</h2>
            <p className="text-gray-700">
              Founded in 2025, our online shop started with a simple mission: make quality products accessible to everyone. We offer a wide range of electronics, fashion, and home goods at competitive prices.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-gray-50 py-16">
        <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12">
          <div>
            <h3 className="text-2xl font-bold mb-3">Our Mission</h3>
            <p className="text-gray-700">
              To deliver excellent shopping experiences by offering affordable, top-quality products and exceptional customer service.
            </p>
          </div>
          <div>
            <h3 className="text-2xl font-bold mb-3">Our Vision</h3>
            <p className="text-gray-700">
              To become the most customer-centric online store in the world, where people can find and discover anything they want to buy.
            </p>
          </div>
        </div>
      </section>

      {/* Meet the Team */}
      <section className="py-16">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-10">Meet Our Team</h2>
          <div className="grid gap-8 md:grid-cols-3 sm:grid-cols-2">
            {/* Team Member 1 */}
            <div className="bg-white p-6 rounded-xl shadow-md">
              <img
                src={assets.Founder}
                className="w-24 h-24 mx-auto rounded-full mb-4"
              />
              <h4 className="text-lg font-semibold">Sahil Dhere</h4>
              <p className="text-sm text-gray-600">Founder & CEO</p>
            </div>
            {/* Team Member 2 */}
            <div className="bg-white p-6 rounded-xl shadow-md">
              <img
                src={assets.marketing}
               className="w-24 h-24 mx-auto rounded-full mb-4"
              />
              <h4 className="text-lg font-semibold">Prajwal Majgaonkar</h4>
              <p className="text-sm text-gray-600">Marketing Head</p>
            </div>
            {/* Team Member 3 */}
            <div className="bg-white p-6 rounded-xl shadow-md">
              <img
                src={assets.Lead}
                className="w-24 h-24 mx-auto rounded-full mb-4"
              />
              <h4 className="text-lg font-semibold">Samrat Desai</h4>
              <p className="text-sm text-gray-600">Lead Developer</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
