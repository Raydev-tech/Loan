import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { MessageCircle, ArrowRight } from "lucide-react";
import Features from "./Features";
import Calculator from "./Calculator";
import Services from "./Services";

const HomePage = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-pink-50 via-white to-green-50 pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div data-aos="fade-up">
              <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6 bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
                Find the perfect loan for you..
              </h1>
              <p className="text-gray-600 text-lg">
                Get personalized loan options that match your needs. Quick approval, competitive rates, and transparent terms.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4" data-aos="fade-up" data-aos-delay="200">
              <input
                type="email"
                placeholder="Enter your email"
                className="px-6 py-3 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-pink-500 flex-1"
              />
              <button className="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-8 py-3 rounded-full font-medium hover:opacity-90 flex items-center justify-center">
                Get Started
                <ArrowRight className="ml-2 h-5 w-5" />
              </button>
            </div>

            {/* Chat Preview Card */}
            <div className="bg-white rounded-2xl shadow-xl p-4 max-w-sm" data-aos="fade-up" data-aos-delay="400">
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-gradient-to-r from-pink-500 to-purple-600 w-10 h-10 rounded-full flex items-center justify-center">
                  <MessageCircle className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold">Loan Advisor</h3>
                  <p className="text-sm text-gray-500">Online</p>
                </div>
              </div>
              <div className="space-y-3">
                <div className="bg-gray-100 rounded-lg p-3 max-w-[80%]">
                  <p className="text-sm">How much loan are you looking for?</p>
                </div>
                <div className="bg-pink-50 rounded-lg p-3 max-w-[80%] ml-auto">
                  <p className="text-sm">I need $50,000 for home renovation</p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative w-full" data-aos="fade-left" data-aos-delay="600">
  <img
    src="https://i.pinimg.com/originals/21/3a/56/213a56a4043d3902182c234be50101fc.jpg"
    alt="Loan Services"
    className="w-full h-[400px] md:h-[500px] object-cover rounded-lg shadow-2xl"
  />

  {/* Stats Card - Loans Funded */}
  <div className="absolute left-8 top-1/4 bg-white rounded-lg p-4 shadow-lg flex items-center space-x-3" 
       data-aos="zoom-in" data-aos-delay="800">
    <div>
      <div className="text-3xl font-bold text-pink-600">$28B+</div>
      <div className="text-gray-600 text-sm">Loans Funded</div>
    </div>
  </div>

  {/* Stats Card - Happy Customers */}
  <div className="absolute right-8 bottom-1/4 bg-white rounded-lg p-4 shadow-lg flex items-center space-x-3" 
       data-aos="zoom-in" data-aos-delay="1000">
    <div>
      <div className="text-3xl font-bold text-purple-600">8000+</div>
      <div className="text-gray-600 text-sm">Happy Customers</div>
    </div>
  </div>
</div>

        </div>
      </div>

      {/* Trusted By Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
  <p className="text-center text-3xl text-gray-600 mb-8" data-aos="fade-up">
    Trusted by leading companies
  </p>

  {/* Partner Logos Section */}
  <div className="grid grid-cols-2 md:grid-cols-4 gap-12 items-center opacity-80">
    {/* Partner 1 */}
    <div className="flex items-center justify-center" data-aos="fade-up" data-aos-delay="200">
      <img
        src="https://i.pinimg.com/236x/ae/7f/1f/ae7f1f0eeaeb172d35260233efc12cd8.jpg"
        alt="Partner 1"
        className="object-contain grayscale-0 hover:grayscale transition-all"
      />
    </div>

    {/* Partner 2 */}
    <div className="flex items-center justify-center" data-aos="fade-up" data-aos-delay="400">
      <img
        src="https://i.pinimg.com/236x/ee/8d/e9/ee8de9500e257f0ff2aa8601cadce479.jpg"
        alt="Partner 2"
        className="object-contain grayscale-0 hover:grayscale transition-all"
      />
    </div>

    {/* Partner 3 */}
    <div className="flex items-center justify-center" data-aos="fade-up" data-aos-delay="600">
      <img
        src="https://i.pinimg.com/736x/c3/cf/01/c3cf012529efda5da0ad84cb2c8713f0.jpg"
        alt="Partner 3"
        className="object-contain grayscale-0 hover:grayscale transition-all"
      />
    </div>

    {/* Partner 4 */}
    <div className="flex items-center justify-center" data-aos="fade-up" data-aos-delay="800">
      <img
        src="https://i.pinimg.com/736x/41/97/b8/4197b87b2dec820d134755ea274db254.jpg"
        alt="Partner 4"
        className="object-contain grayscale-0 hover:grayscale transition-all"
      />
    </div>
  </div>
</div>


      <Features />
      <Calculator />
      <Services />
    </div>
  );
};

export default HomePage;
