"use client";

import { motion } from "framer-motion";

export default function FinalCTA() {
  return (
    <section className="relative py-20 bg-[#f8fafc] overflow-hidden">

      {/* BACKGROUND GLOW */}
      <div className="absolute inset-0">
        <div className="absolute top-[-150px] left-[-100px] w-[500px] h-[500px] bg-[#8BC34A]/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-150px] right-[-100px] w-[500px] h-[500px] bg-[#1B3A6B]/10 blur-[120px] rounded-full" />
      </div>

      <div className="relative z-10 max-w-[1200px] mx-auto px-6">

        <div className="
          grid lg:grid-cols-2
          gap-12
          items-center
          rounded-[32px]
          bg-white/80 backdrop-blur-xl
          border border-gray-200
          shadow-[0_40px_100px_rgba(0,0,0,0.08)]
          p-10 md:p-14
        ">

          {/* LEFT CONTENT */}
          <div>

            <motion.h2
              className="
                text-[#0a1628]
                font-light
                leading-[1.2]
                text-[32px]
                md:text-[46px]
                tracking-tight
              "
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              Start your
              <br />
              <span
                className="italic text-[#8BC34A]"
                style={{ fontFamily: "Georgia, serif" }}
              >
                healing journey
              </span>
            </motion.h2>

            <p className="mt-6 text-gray-600 text-[16px] leading-relaxed max-w-md">
              If you or a loved one is dealing with kidney disease, diabetes, or a chronic condition that conventional medicine hasn't resolved  -  speak with Dr. Joshi. Get a personalised Ayurvedic protocol built around your reports and your body.
            </p>

            {/* TRUST */}
            <div className="mt-8 text-sm text-gray-500">
              ✓ 35+ Years of Ayurvedic Expertise
              <br />
              ✓ 10,000+ Patients Treated • 900+ Overseas
              <br />
              ✓ Online & In-Clinic Consultations Available
            </div>

          </div>

          {/* RIGHT FORM */}
          <motion.form
            className="
              bg-white
              rounded-2xl
              p-6
              border border-gray-100
              shadow-sm
              space-y-5
            "
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >

            {/* NAME */}
            <input
              type="text"
              placeholder="Full Name"
              className="
                w-full
                px-4 py-3
                rounded-lg
                border border-gray-200
                focus:outline-none
                focus:border-[#8BC34A]
                text-sm
              "
            />

            {/* PHONE */}
            <input
              type="tel"
              placeholder="Phone Number"
              className="
                w-full
                px-4 py-3
                rounded-lg
                border border-gray-200
                focus:outline-none
                focus:border-[#8BC34A]
                text-sm
              "
            />

            {/* CONDITION */}
            <select
              className="
                w-full
                px-4 py-3
                rounded-lg
                border border-gray-200
                focus:outline-none
                focus:border-[#8BC34A]
                text-sm
                text-gray-600
              "
            >
              <option>Select Condition</option>
              <option>Kidney Disease / CKD</option>
              <option>Diabetes</option>
              <option>Cancer Support</option>
              <option>Joint & Spine</option>
              <option>Hypertension</option>
              <option>Infertility</option>
              <option>Panchakarma / Detox</option>
              <option>Other</option>
            </select>

            {/* MESSAGE */}
            <textarea
              placeholder="Briefly describe your condition"
              rows={3}
              className="
                w-full
                px-4 py-3
                rounded-lg
                border border-gray-200
                focus:outline-none
                focus:border-[#8BC34A]
                text-sm
              "
            />

            {/* SUBMIT */}
            <button
              type="submit"
              className="
                w-full
                py-3
                bg-[#8BC34A]
                text-white
                rounded-lg
                font-medium
                hover:scale-[1.02]
                transition
              "
            >
              Book Consultation →
            </button>

            {/* WHATSAPP FALLBACK */}
            <a
              href="https://wa.me/919075390753"
              target="_blank"
              className="
                block text-center
                text-sm text-[#0a1628]
                underline
                hover:text-[#8BC34A]
              "
            >
              Or book instantly on WhatsApp
            </a>

          </motion.form>

        </div>

      </div>
    </section>
  );
}