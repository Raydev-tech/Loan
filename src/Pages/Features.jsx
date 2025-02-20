import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { Shield, Clock, PiggyBank, BarChart } from "lucide-react";

const Features = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const features = [
    { icon: Shield, title: "Secure Process", description: "Your data is protected with bank-level security and encryption." },
    { icon: Clock, title: "Quick Approval", description: "Get approved in minutes with our streamlined application process." },
    { icon: PiggyBank, title: "Best Rates", description: "Compare and choose from competitive interest rates." },
    { icon: BarChart, title: "Flexible Terms", description: "Customize your loan terms to fit your financial needs." },
  ];

  return (
    <div className="bg-gradient-to-br from-pink-50 to-purple-50 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16" data-aos="fade-up">
          <h2 className="text-3xl font-bold bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent mb-4">
            Why Choose Us
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            We make the loan process simple, transparent, and tailored to your needs
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map(({ icon: Icon, title, description }, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow"
              data-aos="fade-up"
              data-aos-delay={index * 200}
            >
              <div className="bg-gradient-to-r from-pink-500 to-purple-600 w-12 h-12 rounded-full flex items-center justify-center mb-4">
                <Icon className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">{title}</h3>
              <p className="text-gray-600">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Features;
