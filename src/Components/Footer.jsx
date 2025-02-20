import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const Footer = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <footer className="bg-blue-900 text-white py-12">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Company Info */}
        <div data-aos="fade-up">
          <h4 className="text-xl font-semibold mb-4">FastTrack Loans</h4>
          <p className="text-gray-300">Your trusted partner in financial solutions since 1995.</p>
        </div>

        {/* Contact Info */}
        <div data-aos="fade-up" data-aos-delay="200">
          <h4 className="text-xl font-semibold mb-4">Contact Us</h4>
          <p className="text-gray-300">1234 Financial District</p>
          <p className="text-gray-300">New York, NY 10004</p>
          <p className="text-gray-300">800-555-0123</p>
        </div>

        {/* Quick Links */}
        <div data-aos="fade-up" data-aos-delay="400">
          <h4 className="text-xl font-semibold mb-4">Quick Links</h4>
          <ul className="text-gray-300 space-y-2">
            <li><a href="#" className="hover:text-blue-300 transition">About Us</a></li>
            <li><a href="#" className="hover:text-blue-300 transition">Loan Calculator</a></li>
            <li><a href="#" className="hover:text-blue-300 transition">Apply Now</a></li>
            <li><a href="#" className="hover:text-blue-300 transition">Careers</a></li>
          </ul>
        </div>

        {/* Business Hours */}
        <div data-aos="fade-up" data-aos-delay="600">
          <h4 className="text-xl font-semibold mb-4">Hours</h4>
          <p className="text-gray-300">Monday-Friday: 9:00 AM - 6:00 PM</p>
          <p className="text-gray-300">Saturday: 10:00 AM - 2:00 PM</p>
          <p className="text-gray-300">Sunday: Closed</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;