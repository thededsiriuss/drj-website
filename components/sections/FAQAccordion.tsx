"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";

const faqs = [
  {
    q: "Can Ayurvedic treatment reduce creatinine levels in CKD?",
    a: "Yes  -  creatinine reduction is one of our most consistently documented outcomes. Dr. Joshi's Ayurvedic kidney treatment protocols have helped patients reduce creatinine, slow GFR decline, and delay or avoid dialysis. All results are tracked against lab values throughout treatment.",
  },
  {
    q: "Does Dr. Joshi's clinic treat cancer with Ayurveda?",
    a: "Yes. Dr. Joshi's Holistic Multispeciality Clinic in Mumbai offers integrative Ayurvedic cancer support using Rasayana therapy alongside modern oncology. The focus is on improving quality of life, reducing treatment side effects, and strengthening the body's natural recovery capacity.",
  },
  {
    q: "Can I continue my current allopathic medication?",
    a: "Yes. We follow an integrative approach  -  Ayurvedic treatment is complementary, not a replacement. Any reduction in allopathic medication is done gradually and only under the guidance of both Dr. Joshi and your treating physician.",
  },
  {
    q: "What is Panchakarma and is it safe?",
    a: "Panchakarma is a clinical detoxification protocol  -  not a spa therapy. It is used for chronic and deep-rooted conditions and is performed under direct medical supervision at our clinic. It is the most effective Ayurvedic procedure to treat chronic illness and prevent recurrence.",
  },
  {
    q: "How long does it take to see results from Ayurvedic treatment?",
    a: "Most patients see measurable improvements  -  including lab changes  -  within 6 to 12 weeks. Complex conditions such as CKD Stage 4 or advanced diabetes may require a longer protocol. Dr. Joshi sets realistic timelines based on your diagnosis and current health status.",
  },
];

export default function FAQAccordion() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="bg-[#f8f6f2] py-28">
      <div className="max-w-7xl mx-auto px-6">

        <div className="grid lg:grid-cols-[420px_1fr] gap-16 items-start">

          {/* LEFT SIDE */}
          <div className="lg:sticky lg:top-32">
            <p className="text-xs uppercase tracking-[0.25em] text-gray-400 font-semibold mb-4">
              FAQs
            </p>

            <h2 className="text-3xl md:text-5xl font-bold text-[#2E3192] leading-tight mb-6">
              Everything you
              <br />
              need to know
            </h2>

            <p className="text-gray-600 text-lg leading-relaxed mb-10">
              Still have questions? Speak directly with Dr. Joshi's team and get personalised guidance for your specific condition  -  kidney disease, diabetes, cancer, or any chronic illness.
            </p>

            {/* CTA */}
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-[#2E3192] text-white px-7 py-4 rounded-xl font-semibold shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition"
            >
              Book Consultation →
            </Link>
          </div>

          {/* RIGHT SIDE */}
          <div className="flex flex-col gap-5">

            {faqs.map((faq, i) => (
              <motion.div
                key={i}
                className={`rounded-2xl border transition-all duration-300 ${
                  open === i
                    ? "bg-white shadow-lg border-gray-200"
                    : "bg-white/70 border-gray-100 hover:bg-white hover:shadow-md"
                }`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                viewport={{ once: true }}
              >
                {/* QUESTION */}
                <button
                  onClick={() => setOpen(open === i ? null : i)}
                  className="w-full flex justify-between items-center gap-6 p-6 text-left"
                >
                  <span className="text-[#2E3192] font-semibold text-lg leading-snug">
                    {faq.q}
                  </span>

                  {/* ICON */}
                  <div
                    className={`w-8 h-8 flex items-center justify-center rounded-full transition ${
                      open === i
                        ? "bg-[#2E3192] text-white"
                        : "bg-gray-100 text-gray-500"
                    }`}
                  >
                    <span
                      className={`text-xl transition-transform ${
                        open === i ? "rotate-45" : ""
                      }`}
                    >
                      +
                    </span>
                  </div>
                </button>

                {/* ANSWER */}
                <motion.div
                  initial={false}
                  animate={{
                    height: open === i ? "auto" : 0,
                    opacity: open === i ? 1 : 0,
                  }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <p className="px-6 pb-6 text-gray-600 leading-relaxed text-[15px]">
                    {faq.a}
                  </p>
                </motion.div>
              </motion.div>
            ))}

          </div>

        </div>
      </div>
    </section>
  );
}