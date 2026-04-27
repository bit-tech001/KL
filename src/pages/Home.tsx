import { motion } from 'motion/react';
import { ArrowRight, Sparkles, BarChart3, Rocket, CheckCircle2, Quote, Globe, Zap, Target } from 'lucide-react';
import { Link } from 'react-router-dom';

const services = [
  {
    title: 'Digital Marketing',
    desc: 'Data-driven strategies that attract the right audience and convert them into customers.',
    icon: BarChart3
  },
  {
    title: 'Website Development',
    desc: 'Fast, mobile-first websites built to rank on Google and turn visitors into leads.',
    icon: Rocket
  },
  {
    title: 'Google Ads',
    desc: 'ROI-focused Google campaigns managed by experts — pay only for results that matter.',
    icon: Sparkles
  }
];

const testimonials = [
  {
    name: 'Sarah Jenkins',
    role: 'CEO, TechFlow Solutions',
    initials: 'SJ',
    quote: 'Krishna AI Links completely transformed our digital presence. Their AI-driven approach to our ad campaigns increased our ROI by over 150% in just three months.'
  },
  {
    name: 'Raj Patel',
    role: 'Founder, Apex Retail Group',
    initials: 'RP',
    quote: "The website they built for us is not only visually stunning but incredibly fast. Their team's attention to detail and understanding of UX design is unmatched."
  }
];

export default function Home() {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[95vh] flex items-center bg-white overflow-hidden">
        <div className="section-padding relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <div className="inline-flex items-center space-x-2 px-3 py-1 bg-slate-50 border border-slate-100 text-slate-400 rounded-full mb-8">
              <span className="text-[10px] font-bold uppercase tracking-widest">A Modern Studio</span>
            </div>
            <h1 className="heading-xl mb-10 leading-[0.9]">
              Crafting <span className="text-brand-accent">Digital</span> <span className="serif-italic">Superiority.</span>
            </h1>
            <p className="text-body mb-12 max-w-md text-slate-500">
              We build high-performance digital products and advertising ecosystems that dominate markets and drive exponential growth.
            </p>
            <div className="flex items-center space-x-8">
              <Link
                to="/services"
                className="px-10 py-5 bg-brand-black text-white rounded-full font-bold hover:bg-brand-accent transition-all shadow-xl"
              >
                Our Work
              </Link>
              <Link
                to="/contact"
                className="text-xs font-black uppercase tracking-[0.2em] text-brand-black border-b-2 border-brand-black pb-1 hover:text-brand-accent hover:border-brand-accent transition-all"
              >
                Talk to Us
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.2 }}
            className="relative group cursor-none"
          >
            <div className="aspect-[4/5] rounded-[4rem] overflow-hidden relative shadow-2xl">
              <motion.img
                src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=2670&auto=format&fit=crop"
                alt="Productivity"
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-brand-black/10 group-hover:bg-transparent transition-colors duration-700" />
            </div>
            
            <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-brand-accent rounded-full flex items-center justify-center p-8 text-white text-center leading-tight font-bold rotate-12 shadow-2xl">
              Building the Future 2025
            </div>
          </motion.div>
        </div>
      </section>

      {/* Market Intelligence Section (Content Expansion) */}
      <section className="py-24 bg-brand-light">
        <div className="section-padding">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <div className="order-2 lg:order-1 relative">
              <div className="aspect-video bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100 p-8">
                <div className="flex flex-col space-y-4">
                  <div className="h-4 w-1/3 bg-slate-100 rounded-full" />
                  <div className="h-4 w-2/3 bg-indigo-50 rounded-full" />
                  <div className="h-4 w-1/2 bg-slate-100 rounded-full" />
                  <div className="grid grid-cols-3 gap-4 pt-4">
                    <div className="aspect-square bg-indigo-600/10 rounded-2xl flex items-center justify-center">
                      <BarChart3 className="text-indigo-600 w-8 h-8" />
                    </div>
                    <div className="aspect-square bg-slate-50 rounded-2xl" />
                    <div className="aspect-square bg-slate-50 rounded-2xl" />
                  </div>
                </div>
              </div>
              <motion.div 
                initial={{ y: 20 }}
                whileInView={{ y: 0 }}
                className="absolute -bottom-10 -right-10 bg-white p-8 rounded-2xl shadow-2xl border border-slate-100 hidden md:block"
              >
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-green-50 rounded-full flex items-center justify-center text-green-600">
                    <Rocket className="w-6 h-6" />
                  </div>
                  <div>
                    <h5 className="font-bold text-2xl">4.8x</h5>
                    <p className="text-[10px] uppercase font-bold text-slate-400">Average Ad ROI</p>
                  </div>
                </div>
              </motion.div>
            </div>
            
            <div className="order-1 lg:order-2">
              <h2 className="heading-lg mb-8 leading-tight">Mastering the <span className="serif-italic">New</span> Digital Frontier</h2>
              <p className="text-body mb-8">
                In an era where attention is the most valuable currency, traditional strategies are no longer sufficient. Krishna AI Links utilizes proprietary market intelligence tools that process quadrillions of data points to identify emerging trends before they hit the mainstream.
              </p>
              <div className="space-y-6">
                {[
                  { title: 'Real-time Sentiment Analysis', desc: 'We monitor global social sentiment to align your brand with the right conversations.' },
                  { title: 'Competitor Defeat Systems', desc: 'Predictive modeling identifies your competitors weakness and helps you seize their market share.' },
                  { title: 'Autonomous Budget Management', desc: 'Our AI shifts your budget to the highest-performing channels 24/7, while you sleep.' }
                ].map((item) => (
                  <div key={item.title} className="flex items-start space-x-4">
                    <div className="w-6 h-6 shrink-0 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600 mt-1">
                      <CheckCircle2 className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg mb-1">{item.title}</h4>
                      <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Breakdown (Expanded) */}
      <section className="py-32">
        <div className="section-padding">
          <div className="max-w-3xl mb-24">
            <h2 className="heading-lg mb-8 font-extrabold">Engineered for <span className="text-brand-accent">Scale.</span></h2>
            <p className="text-body">
              Our multidisciplinary team combines technical rigor with artistic flair. We don't just provide services; we build growth engines that operate with clinical precision. From small business pivots to enterprise scaling, our methodology remains consistent: data-led, creative-fueled.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {services.map((service, idx) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group relative"
              >
                <div className="absolute -inset-4 bg-slate-50 rounded-[2rem] opacity-0 group-hover:opacity-100 transition-opacity -z-10" />
                <div className="text-5xl mb-8 opacity-30 group-hover:opacity-100 transition-all filter grayscale group-hover:grayscale-0">
                  {idx === 0 ? "📈" : idx === 1 ? "💻" : "🔍"}
                </div>
                <h3 className="text-2xl font-bold mb-4 tracking-tight uppercase">{service.title}</h3>
                <p className="text-slate-500 mb-8 leading-relaxed text-sm">
                  {service.desc} We go beyond the basics, implementing high-level custom architecture that ensures your business stays years ahead of the competition. 
                </p>
                <Link to="/services" className="inline-flex items-center text-xs font-black uppercase tracking-widest text-brand-accent border-b-2 border-brand-accent pb-1">
                  Dive Deep <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy Section (More Content) */}
      <section className="py-32 bg-[#050505] text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-600/10 blur-[150px] rounded-full" />
        <div className="section-padding relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <div>
              <span className="text-brand-accent font-bold text-xs uppercase tracking-[0.3em] mb-4 block">Our Philosophy</span>
              <h2 className="heading-lg mb-12">Building the <span className="serif-italic">Sovereign</span> Brand</h2>
              <p className="text-gray-400 text-lg leading-relaxed mb-10 max-w-lg">
                In the digital age, a brand is either the disrupter or the disrupted. We believe in building "Sovereign Brands"—those that own their data, dominate their niche, and cultivate a community that technology cannot replicate.
              </p>
              <div className="grid grid-cols-2 gap-12">
                <div>
                  <h4 className="text-4xl font-black text-brand-accent mb-2">94%</h4>
                  <p className="text-xs uppercase font-bold tracking-widest text-gray-500">Customer Retention</p>
                </div>
                <div>
                  <h4 className="text-4xl font-black text-brand-accent mb-2">2.5M+</h4>
                  <p className="text-xs uppercase font-bold tracking-widest text-gray-500">Leads Generated</p>
                </div>
              </div>
            </div>
            <div className="bg-white/5 border border-white/10 p-12 rounded-[3.5rem] backdrop-blur-3xl">
              <Quote className="text-brand-accent w-12 h-12 mb-8 opacity-50" />
              <p className="text-2xl font-light text-gray-200 leading-relaxed italic mb-12">
                "The partnership with Krishna AI Links wasn't just a marketing contract; it was a foundational shift in how we understand our business. They replaced our guesswork with absolute certainty."
              </p>
              <div className="flex items-center space-x-6">
                <div className="w-16 h-16 rounded-2xl bg-indigo-600 flex items-center justify-center font-black text-xl">SJ</div>
                <div>
                  <h5 className="text-xl font-bold">Sarah Jenkins</h5>
                  <p className="text-brand-accent text-sm font-bold uppercase tracking-widest">CEO, TechFlow Solutions</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ / Education Section (Further Word Count) */}
      <section className="py-32">
        <div className="section-padding">
          <h2 className="heading-lg text-center mb-24">Frequently <span className="serif-italic text-brand-accent">Envisioned</span> Questions</h2>
          <div className="max-w-3xl mx-auto space-y-12">
             {[
               { q: 'How does AI actually improve my ad performance?', a: 'AI removes the "guess and check" element of advertising. By analyzing historical conversion patterns, our algorithms can predict which headlines, images, and audience segments will yield the lowest cost-per-acquisition in real-time, often improving efficiency by 40-70% within the first month.' },
               { q: 'Is my business too small for these advanced services?', a: 'Absolute not. In fact, smaller businesses often benefit the most. You likely don’t have the resources to waste on ineffective marketing. AI levels the playing field, allowing a local hero to compete with national brands by being smarter and faster with a leaner budget.' },
               { q: 'Will I still have control over my brand voice?', a: 'Human intuition is our core. AI handles the heavy lifting of data and distribution, but our creative directors ensure every message aligns perfectly with your brand identity. You remain the Sovereign of your brand; we just provide the high-performance engine.' }
             ].map((faq, i) => (
               <div key={i} className="border-b border-slate-100 pb-12">
                 <h4 className="text-2xl font-bold mb-6">{faq.q}</h4>
                 <p className="text-body text-base">{faq.a}</p>
               </div>
             ))}
          </div>
        </div>
      </section>

      {/* Final CTA Bar */}
      <section className="bg-brand-accent py-24">
        <div className="section-padding text-white text-center">
          <h2 className="heading-lg mb-8">Ready to <span className="serif-italic">Ascend?</span></h2>
          <p className="text-xl mb-12 opacity-80 max-w-2xl mx-auto">
            Our calendar fills up quickly. Book your high-impact digital audit today and receive a 12-month growth blueprint, absolutely free.
          </p>
          <Link to="/contact" className="inline-flex items-center px-12 py-6 bg-white text-brand-black rounded-full font-black text-lg hover:bg-brand-black hover:text-white transition-all shadow-2xl">
            Start Your Journey <ArrowRight className="ml-2" />
          </Link>
        </div>
      </section>
    </div>
  );
}
