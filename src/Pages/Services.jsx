import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const Services = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <div>
      {/* FAQ Section */}
      <section className="py-16 px-6 max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-12 text-blue-900" data-aos="fade-up">
          Frequently Asked Questions
        </h1>

        <div className="space-y-6">
          {[
            {
              question: "What types of loans do you offer?",
              answer:
                "We offer a wide range of loan products including personal loans, home mortgages, business loans, and refinancing options. Each loan is tailored to meet your financial needs.",
            },
            {
              question: "What are your interest rates?",
              answer:
                "Interest rates vary based on credit score, loan type, and term length. Rates start as low as 3.99% APR for qualified borrowers. Contact us for a personalized quote.",
            },
            {
              question: "How long does the approval process take?",
              answer:
                "Most loans are processed within 24-48 hours. Personal loan funds can be disbursed the same day, while mortgage approvals take 30-45 days.",
            },
            {
              question: "What documents do I need to apply?",
              answer:
                "You'll need proof of income, bank statements, tax returns, and a government-issued ID. Additional documents may be required depending on the loan type.",
            },
          ].map((faq, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-lg shadow-lg border-l-4 border-blue-700"
              data-aos="fade-up"
              data-aos-delay={index * 200}
            >
              <h3 className="text-xl font-semibold text-blue-800 mb-3">{faq.question}</h3>
              <p className="text-gray-700">{faq.answer}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Loan Specialists Section */}
      <section className="py-16 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 text-blue-900" data-aos="fade-up">
            Our Loan Specialists
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Sarah Johnson",
                title: "Senior Mortgage Advisor",
                description: "15+ years experience in residential mortgages",
                email: "sarah.j@fasttrackloans.com",
                img: "https://randomuser.me/api/portraits/women/44.jpg",
              },
              {
                name: "Michael Chen",
                title: "Business Loan Specialist",
                description: "Expert in SBA loans and commercial financing",
                email: "michael.c@fasttrackloans.com",
                img: "https://randomuser.me/api/portraits/men/45.jpg",
              },
              {
                name: "Emily Rodriguez",
                title: "Personal Loan Advisor",
                description: "Specializing in debt consolidation and personal loans",
                email: "emily.r@fasttrackloans.com",
                img: "https://randomuser.me/api/portraits/women/47.jpg",
              },
            ].map((agent, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-lg shadow-lg text-center"
                data-aos="zoom-in"
                data-aos-delay={index * 200}
              >
                <img src={agent.img} alt={agent.name} className="rounded-full w-24 h-24 mx-auto mb-4 border-4 border-blue-700" />
                <h3 className="text-xl font-semibold text-blue-800">{agent.name}</h3>
                <p className="text-gray-600 mb-2">{agent.title}</p>
                <p className="text-gray-700">{agent.description}</p>
                <p className="text-blue-600 mt-2 font-medium">{agent.email}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}

    </div>
  );
}
export default Services;