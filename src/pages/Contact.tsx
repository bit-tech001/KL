import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Globe, CheckCircle2 } from 'lucide-react';
import React, { useState } from 'react';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="bg-white">
      {/* Header */}
      <section className="section-padding pt-32 pb-20 border-b border-slate-100">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           className="max-w-4xl"
        >
          <span className="text-brand-accent font-bold text-xs uppercase tracking-[0.4em] mb-6 block">Engagement</span>
          <h1 className="heading-xl mb-8 leading-tight">Initiate Your <span className="serif-italic">Ascension.</span></h1>
          <p className="text-body max-w-2xl">
            Success is not a destination; it's a series of calculated maneuvers. Let’s discuss how Krishna AI Links can architect your next victory.
          </p>
        </motion.div>
      </section>

      {/* Contact Form & Info Shell */}
      <section className="py-24">
        <div className="section-padding">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-start">
            <div>
              <div className="mb-16">
                <h2 className="text-3xl font-bold mb-8 uppercase tracking-tighter">Strategic Consultation</h2>
                <p className="text-slate-500 mb-12">
                  Our consultations are designed to provide immediate value. Whether you're looking for a full digital overhaul or a targeted optimization fix, our strategists are ready to listen.
                </p>
                
                <div className="space-y-10">
                   <div className="flex items-start space-x-6">
                      <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center text-brand-accent">
                         <Mail className="w-6 h-6" />
                      </div>
                      <div>
                         <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">Direct Outreach</p>
                         <p className="text-xl font-bold text-brand-black">hello@krishnaailinks.com</p>
                      </div>
                   </div>
                   <div className="flex items-start space-x-6">
                      <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center text-brand-accent">
                         <Phone className="w-6 h-6" />
                      </div>
                      <div>
                         <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">Crisis Growth Line</p>
                         <p className="text-xl font-bold text-brand-black">+1 (555) 982-3410</p>
                      </div>
                   </div>
                   <div className="flex items-start space-x-6">
                      <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center text-brand-accent">
                         <MapPin className="w-6 h-6" />
                      </div>
                      <div>
                         <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">The Lab</p>
                         <p className="text-xl font-bold text-brand-black">404 Innovation Way, Palo Alto, CA 94301</p>
                      </div>
                   </div>
                </div>
              </div>

              {/* Minimalist Map / Visual Element */}
              <div className="aspect-video bg-slate-50 rounded-[2.5rem] border border-slate-100 flex items-center justify-center relative overflow-hidden group">
                 <Globe className="w-32 h-32 text-indigo-100 group-hover:scale-125 group-hover:rotate-12 transition-all duration-1000" />
                 <div className="absolute inset-x-8 bottom-8 bg-white p-6 rounded-2xl shadow-xl flex items-center justify-between">
                    <p className="text-xs font-bold uppercase tracking-widest leading-none">Status: Available Globally</p>
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-ping" />
                 </div>
              </div>
            </div>

            <div className="bg-slate-50 p-12 md:p-16 rounded-[3.5rem] border border-slate-100 relative shadow-2xl">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-20"
                >
                  <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center text-white mx-auto mb-8 shadow-lg">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <h3 className="text-3xl font-bold mb-4">Message Decrypted.</h3>
                  <p className="text-slate-600">A growth strategist will contact you within the next 24 hours.</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-8">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                    <div>
                      <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-4 ml-1">Identity</label>
                      <input
                        required
                        type="text"
                        placeholder="John Doe"
                        className="w-full px-6 py-4 bg-white border border-slate-200 rounded-2xl focus:border-brand-accent focus:ring-4 focus:ring-indigo-50 outline-none transition-all placeholder:text-slate-300"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-4 ml-1">Protocol / Email</label>
                      <input
                        required
                        type="email"
                        placeholder="john@example.com"
                        className="w-full px-6 py-4 bg-white border border-slate-200 rounded-2xl focus:border-brand-accent focus:ring-4 focus:ring-indigo-50 outline-none transition-all placeholder:text-slate-300"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-4 ml-1">Select Core Need</label>
                    <select className="w-full px-6 py-4 bg-white border border-slate-200 rounded-2xl focus:border-brand-accent focus:ring-4 focus:ring-indigo-50 outline-none transition-all appearance-none cursor-pointer">
                      <option>Omnichannel Growth Suite</option>
                      <option>Precision Ad Optimization</option>
                      <option>Next-Gen Web Architecture</option>
                      <option>Strategic Brand Audit</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-4 ml-1">Your Objective</label>
                    <textarea
                      required
                      placeholder="Describe your vision and immediate growth requirements..."
                      rows={6}
                      className="w-full px-6 py-4 bg-white border border-slate-200 rounded-2xl focus:border-brand-accent focus:ring-4 focus:ring-indigo-50 outline-none transition-all placeholder:text-slate-300 resize-none"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-5 bg-brand-accent text-white rounded-2xl font-black text-xs uppercase tracking-[0.3em] hover:bg-brand-black transition-all shadow-xl shadow-indigo-100"
                  >
                    Submit Engagement Request
                  </button>
                  <p className="text-[10px] text-center text-slate-400 font-bold uppercase tracking-widest">
                    Your data is protected by enterprise-grade encryption.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Global Presence */}
      <section className="py-32 bg-slate-50 border-t border-slate-100">
         <div className="section-padding">
            <h2 className="heading-lg text-center mb-24">Global Presence</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
               {[
                 { c: 'San Francisco', a: 'Innovate District, Suite 500', t: 'HQ & Engineering' },
                 { c: 'London', a: 'Mayfair Creative Labs', t: 'Strategy & Brand' },
                 { c: 'Singapore', a: 'Marina Bay Tech Wing', t: 'APAC Operations' }
               ].map((office) => (
                 <div key={office.c} className="bg-white p-12 rounded-[2.5rem] border border-slate-100 text-center hover:border-brand-accent/20 transition-all">
                    <h4 className="text-xl font-bold mb-2 tracking-tight uppercase">{office.c}</h4>
                    <p className="text-xs font-bold text-brand-accent uppercase tracking-widest mb-6">{office.t}</p>
                    <p className="text-sm text-slate-500">{office.a}</p>
                 </div>
               ))}
            </div>
         </div>
      </section>
    </div>
  );
}
