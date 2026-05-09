"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Navbar } from "../../components/Navbar";
import { Footer } from "../../components/Footer";

const EASE = [0.25, 0.46, 0.45, 0.94] as const;

export default function BookingPage() {
  const headerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(headerRef, { once: true, margin: "-10% 0px" });

  const [formStatus, setFormStatus] = useState<"idle" | "submitting" | "success">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus("submitting");
    
    // Simulate an API network request for submitting the form
    setTimeout(() => {
      setFormStatus("success");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 1500);
  };

  return (
    <>
      <Navbar />

      <main className="bg-[#FDFBF7] min-h-screen pt-32 pb-24 md:pt-40 md:pb-32 selection:bg-[#C5A059]/20">
        <div className="max-w-7xl mx-auto px-8 md:px-14">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
            
            <div className="lg:col-span-7 flex flex-col">
              {/* ── Header ── */}
              <motion.div 
                ref={headerRef}
                className="mb-16 md:mb-24 max-w-2xl"
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, ease: EASE }}
              >
                <p className="font-sans text-[10px] tracking-[0.4em] uppercase text-[#C5A059] mb-4">
                  Reservations
                </p>
                <h1 className="font-serif text-4xl md:text-6xl text-[#1A1610] font-light mb-6 leading-tight">
                  Book your <br />
                  <span className="italic text-[#C5A059]">consultation.</span>
                </h1>
                <p className="font-sans text-[13px] leading-[2.2] text-[#1A1610]/60 max-w-lg">
                  We invite you to experience the artistry of Salon Bonitha. Please fill out the form below to inquire about bridal styling, editorial services, or private consultations, and our team will be in touch shortly.
                </p>
              </motion.div>

              {/* ── Form Section ── */}
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.2, ease: EASE }}
              >
              {formStatus === "success" ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-[#1A1610] text-[#FDFBF7] py-20 px-8 text-center rounded-sm"
                >
                  <h3 className="font-serif text-4xl mb-4 italic text-[#C5A059]">Thank You</h3>
                  <p className="font-sans text-[13px] leading-relaxed text-[#FDFBF7]/70 max-w-md mx-auto">
                    Your inquiry has been elegantly received. Our concierge will contact you within 24 hours to confirm your reservation and discuss the finer details of your styling.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="flex flex-col gap-2">
                      <label htmlFor="firstName" className="font-sans text-[9px] tracking-[0.2em] uppercase text-[#1A1610]/60">First Name</label>
                      <input required type="text" id="firstName" className="bg-transparent border-b border-[#1A1610]/20 focus:border-[#C5A059] outline-none py-2 text-[#1A1610] font-sans text-[14px] transition-colors rounded-none" />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label htmlFor="lastName" className="font-sans text-[9px] tracking-[0.2em] uppercase text-[#1A1610]/60">Last Name</label>
                      <input required type="text" id="lastName" className="bg-transparent border-b border-[#1A1610]/20 focus:border-[#C5A059] outline-none py-2 text-[#1A1610] font-sans text-[14px] transition-colors rounded-none" />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="flex flex-col gap-2">
                      <label htmlFor="email" className="font-sans text-[9px] tracking-[0.2em] uppercase text-[#1A1610]/60">Email Address</label>
                      <input required type="email" id="email" className="bg-transparent border-b border-[#1A1610]/20 focus:border-[#C5A059] outline-none py-2 text-[#1A1610] font-sans text-[14px] transition-colors rounded-none" />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label htmlFor="phone" className="font-sans text-[9px] tracking-[0.2em] uppercase text-[#1A1610]/60">Phone Number</label>
                      <input required type="tel" id="phone" className="bg-transparent border-b border-[#1A1610]/20 focus:border-[#C5A059] outline-none py-2 text-[#1A1610] font-sans text-[14px] transition-colors rounded-none" />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="flex flex-col gap-2">
                      <label htmlFor="service" className="font-sans text-[9px] tracking-[0.2em] uppercase text-[#1A1610]/60">Service Required</label>
                      <select required id="service" className="bg-transparent border-b border-[#1A1610]/20 focus:border-[#C5A059] outline-none py-2 text-[#1A1610] font-sans text-[14px] transition-colors appearance-none rounded-none cursor-pointer">
                        <option value="" className="text-black/50">Select a service</option>
                        <option value="bridal" className="text-black">Bridal Styling</option>
                        <option value="editorial" className="text-black">Editorial & Fashion</option>
                        <option value="event" className="text-black">Special Event</option>
                        <option value="consultation" className="text-black">Private Consultation</option>
                      </select>
                    </div>
                    <div className="flex flex-col gap-2">
                      <label htmlFor="date" className="font-sans text-[9px] tracking-[0.2em] uppercase text-[#1A1610]/60">Event Date</label>
                      <input type="date" id="date" className="bg-transparent border-b border-[#1A1610]/20 focus:border-[#C5A059] outline-none py-2 text-[#1A1610] font-sans text-[14px] transition-colors uppercase rounded-none cursor-pointer" />
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor="message" className="font-sans text-[9px] tracking-[0.2em] uppercase text-[#1A1610]/60">Additional Details</label>
                    <textarea required id="message" rows={4} className="bg-transparent border-b border-[#1A1610]/20 focus:border-[#C5A059] outline-none py-2 text-[#1A1610] font-sans text-[14px] transition-colors resize-none rounded-none"></textarea>
                  </div>

                  <div className="pt-4">
                    <button 
                      type="submit" 
                      disabled={formStatus === "submitting"}
                      className="bg-[#1A1610] text-[#FDFBF7] font-sans text-[10px] tracking-[0.25em] uppercase px-10 py-4 hover:bg-[#C5A059] transition-colors duration-300 disabled:opacity-50 w-full md:w-auto"
                    >
                      {formStatus === "submitting" ? "Sending..." : "Submit Inquiry"}
                    </button>
                  </div>
                </form>
              )}
            </motion.div>
          </div>

            {/* ── Info Sidebar ── */}
            <motion.div 
              className="lg:col-span-5 lg:pl-10 mt-12 lg:mt-0"
              initial={{ opacity: 0, x: 20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4, ease: EASE }}
            >
              <div className="bg-[#1A1610] text-[#FDFBF7] p-10 md:p-14 flex flex-col justify-between h-full">
                <div>
                  <h3 className="font-serif text-3xl mb-12 font-light italic text-[#C5A059]">The Atelier</h3>
                  
                  <div className="space-y-8 font-sans text-[13px] leading-[1.8] text-[#FDFBF7]/70">
                    <div>
                      <h4 className="text-[#FDFBF7] font-medium uppercase tracking-widest text-[9px] mb-2">Location</h4>
                      <p>Salon Bonitha<br/>Pannipitiya, Western Province<br/>Sri Lanka</p>
                    </div>
                    
                    <div>
                      <h4 className="text-[#FDFBF7] font-medium uppercase tracking-widest text-[9px] mb-2">Contact</h4>
                      <p>+94 77 123 4567<br/>hello@salonbonitha.com</p>
                    </div>
                    
                    <div>
                      <h4 className="text-[#FDFBF7] font-medium uppercase tracking-widest text-[9px] mb-2">Hours</h4>
                      <p>Tuesday – Sunday<br/>9:00 AM – 6:30 PM<br/><br/>Monday<br/>Closed (Available for Bridal)</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
            
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}