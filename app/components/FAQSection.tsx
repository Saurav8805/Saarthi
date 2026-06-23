'use client';

import { useState } from 'react';

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: 'What is Saarthi?',
      answer: 'Saarthi is a comprehensive platform that helps students navigate the MHT-CET admission process. We provide college predictions, cutoff insights, and expert counseling to help you make informed decisions about your engineering education.'
    },
    {
      question: 'How accurate are the college predictions?',
      answer: 'Our predictions are based on historical data, current trends, and advanced algorithms. While we strive for high accuracy, actual admissions depend on various factors including seat availability and competition in a particular year.'
    },
    {
      question: 'Will I get personal counseling?',
      answer: 'Yes! We offer personalized counseling sessions with experienced education counselors who will guide you through the entire admission process, from college selection to choice filling.'
    },
    {
      question: 'How do I start?',
      answer: 'Simply click on "Get College Suggestions" button, fill in your MHT-CET percentile, category, and preferences. Our system will generate personalized college recommendations for you.'
    },
    {
      question: 'Which data is used for predictions?',
      answer: 'We use official cutoff data from previous years, current seat matrix, category-wise distributions, and real-time updates from the CAP rounds to provide accurate predictions.'
    },
    {
      question: 'Do you help with CAP choice filling?',
      answer: 'Absolutely! We provide expert guidance for CAP choice filling to help you optimize your college and branch preferences for maximum chances of admission.'
    },
    {
      question: 'Can I get alert if I am not satisfied?',
      answer: 'Yes, we offer support throughout the process. If you have concerns or need additional guidance, our team is here to help you make the best decisions.'
    }
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-12 md:py-16 lg:py-20 bg-white">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 xl:px-16">
        <div className="text-center mb-8 md:mb-12">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-3 md:mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-gray-600 text-sm md:text-base">
            Everything you need to know about our platform
          </p>
        </div>

        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-2 gap-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="border border-gray-200 rounded-lg overflow-hidden"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
                >
                  <span className="font-semibold text-gray-900">{faq.question}</span>
                  <svg
                    className={`w-5 h-5 text-gray-500 transition-transform ${
                      openIndex === index ? 'rotate-180' : ''
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {openIndex === index && (
                  <div className="px-6 pb-4 text-gray-600">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
