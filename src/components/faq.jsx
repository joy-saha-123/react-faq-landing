import { useState } from 'react';

const faqs = [
  {
    question: "How do I install the dependencies?",
    answer: "Run `npm install` in your project terminal to install all necessary packages."
  },
  {
    question: "Is this built with Tailwind CSS v4?",
    answer: "Yes, it fully supports Tailwind CSS v4 and standard utility-first styling."
  },
  {
    question: "Can I customize these components?",
    answer: "Absolutely! You can easily edit the text, colors, and layout classes as needed."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="bg-slate-950 text-white py-16 px-6">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-10">
          Frequently Asked Questions
        </h2>
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={faq.question}
              className="bg-slate-900 border border-slate-800 rounded-lg overflow-hidden"
            >
              <button
                type="button"
                aria-expanded={openIndex === index}
                onClick={() => toggleFAQ(index)}
                className="w-full text-left p-4 font-semibold flex justify-between items-center focus:outline-none"
              >
                <span>{faq.question}</span>
                <span className="text-xl">{openIndex === index ? '-' : '+'}</span>
              </button>
              {openIndex === index && (
                <div className="px-4 pb-4 pt-3 text-slate-400 text-sm border-t border-slate-800/50">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}