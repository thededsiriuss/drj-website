"use client";

import { motion } from "framer-motion";

const stats = [
  {
    value: 27,
    label: "Reduction in chronic disease complications with personalised Ayurvedic care",
    color: "#2D6A4F",
  },
  {
    value: 57,
    label: "CKD patients see measurable creatinine improvement within 3 months",
    color: "#6FA3EF",
  },
  {
    value: 30,
    label: "Improvement in kidney function markers with our Ayurvedic protocols",
    color: "#2D6A4F",
  },
  {
    value: 21,
    label: "Reduction in diabetes medication dependency after sustained Ayurvedic treatment",
    color: "#1B7F9E",
  },
];

export default function TrustMarquee() {
  return (
    <section className="bg-[#F6F3EE] py-[40px] md:py-[40px]">

      <div className="max-w-[1350px] mx-auto px-6">

        {/* HEADING */}
        <div className="text-center mb-24 md:mb-32">
          <h2 className="text-[42px] md:text-[64px] text-[#1B3A6B] font-light leading-[1.1] tracking-tight">
            Lowering disease burden by
            <br />
            <span className="italic font-serif text-[#2D6A4F]">
              improving care
            </span>
          </h2>

          <p className="mt-8 text-[#5A6A7A] text-[18px] md:text-[20px] max-w-2xl mx-auto leading-relaxed">
            Dr. Vyankatesh Joshi's personalised Ayurvedic protocols are designed to reduce complications, improve recovery, and deliver measurable clinical outcomes  -  not just symptom relief.
          </p>
        </div>

        {/* STATS */}
        <div className="grid grid-cols-1 md:grid-cols-4">

          {stats.map((item, i) => (
            <div
              key={i}
              className="flex flex-col items-center text-center px-10 py-14 relative"
            >
              {/* Vertical Divider */}
              {i !== 0 && (
                <div className="hidden md:block absolute left-0 top-16 bottom-16 w-[1px] bg-[#E5DED3]" />
              )}

              {/* BIG CIRCLE */}
              <div className="relative w-[240px] h-[240px] md:w-[280px] md:h-[280px] mb-10">

                <svg className="w-full h-full rotate-[-90deg]">
                  {/* Background */}
                  <circle
                    cx="140"
                    cy="140"
                    r="110"
                    stroke="#E5DED3"
                    strokeWidth="12"
                    fill="none"
                  />

                  {/* Progress */}
                  <motion.circle
                    cx="140"
                    cy="140"
                    r="110"
                    stroke={item.color}
                    strokeWidth="12"
                    fill="none"
                    strokeDasharray={2 * Math.PI * 110}
                    strokeDashoffset={
                      2 * Math.PI * 110 * (1 - item.value / 100)
                    }
                    strokeLinecap="round"
                    initial={{ strokeDashoffset: 700 }}
                    whileInView={{
                      strokeDashoffset:
                        2 * Math.PI * 110 * (1 - item.value / 100),
                    }}
                    transition={{ duration: 1.4, ease: "easeOut" }}
                  />
                </svg>

                {/* VALUE */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-[48px] md:text-[60px] font-light text-[#1B3A6B]">
                    {item.value}%
                  </span>
                </div>
              </div>

              {/* LABEL */}
              <p className="text-[16px] md:text-[17px] text-[#5A6A7A] leading-relaxed max-w-[260px]">
                {item.label}
              </p>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}