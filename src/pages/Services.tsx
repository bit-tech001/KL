import { motion } from 'motion/react';
import { BarChart3, Rocket, Sparkles, Target, Palette, Share2, ArrowRight, Zap, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const allServices = [
  {
    category: 'Marketing',
    title: 'Digital Marketing',
    desc: 'Comprehensive data-driven strategies that attract high-intent audiences. We leverage AI audience modeling to reach users before they even search.',
    icon: BarChart3,
    features: ['Search Engine Optimization', 'AI Content Generation', 'Competitor Analysis']
  },
  {
    category: 'Development',
    title: 'Website Development',
    desc: 'Next-gen, mobile-first web applications built for speed and lead generation. We use cutting-edge frameworks to ensure 99+ Lighthouse scores.',
    icon: Rocket,
    features: ['E-commerce Solutions', 'CMS Integration', 'Cloud Hosting Management']
  },
  {
    category: 'Advertising',
    title: 'Google Ads',
    desc: 'Expert-managed PPC campaigns with machine learning optimization. Lower your CPL and increase conversion rates with precision bidding.',
    icon: Target,
    features: ['Shopping Ads', 'Search Campaigns', 'Performance Max Setup']
  },
  {
    category: 'Advertising',
    title: 'Meta Ads',
    desc: 'Creative-driven Facebook and Instagram ad campaigns. We combine psychological triggers with data analysis to stop the scroll.',
    icon: Zap,
    features: ['Dynamic Creative Testing', 'Lookalike Audiences', 'Retargeting Strategy']
  },
  {
    category: 'Creative',
    title: 'UI/UX Design',
    desc: 'User-centric designs that prioritize conversion and brand trust. We focus on emotional design principles to turn visitors into fans.',
    icon: Palette,
    features: ['Prototyping', 'User Research', 'Brand Guidelines']
  },
  {
    category: 'Management',
    title: 'Social Media Management',
    desc: 'Consistent brand presence across all major platforms. We handle everything from content scheduling to community moderation.',
    icon: Share2,
    features: ['Organic Growth', 'Influencer Partnerships', 'Monthly Reporting']
  }
];

export default function Services() {
  return (
    <div className="bg-white">
      {/* Header */}
      <section className="bg-slate-50 pt-32 pb-24 border-b border-slate-100">
        <div className="section-padding">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl"
          >
            <span className="text-brand-accent font-bold text-xs uppercase tracking-[0.3em] mb-6 block">Capabilities</span>
            <h1 className="heading-xl mb-8">Systemic <span className="serif-italic">Growth</span> Across Every Dimension.</h1>
            <p className="text-body max-w-2xl">
              We don't just provide services; we engineer integrated growth ecosystems where every channel amplifies the others. Our AI-first approach ensures your business evolves faster than the market.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Service Grid */}
      <section className="py-24">
        <div className="section-padding grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {allServices.map((s, idx) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              className="bg-white group"
            >
              <div className="p-10 rounded-[2.5rem] border border-slate-100 bg-white transition-all duration-500 hover:border-brand-accent/20 hover:bg-slate-50/50 flex flex-col h-full">
                <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mb-10 group-hover:bg-brand-accent transition-colors duration-500">
                  <s.icon className="w-8 h-8 text-brand-black group-hover:text-white transition-colors" />
                </div>
                <div className="flex-grow">
                  <span className="text-[10px] font-black text-brand-accent tracking-[0.2em] uppercase mb-4 block">
                    {s.category}
                  </span>
                  <h3 className="text-2xl font-bold mb-6 tracking-tight uppercase">{s.title}</h3>
                  <p className="text-slate-500 text-sm mb-10 leading-relaxed">
                    {s.desc} We implement advanced {s.category.toLowerCase()} architecture that leverages predictive modeling to ensure every dollar spent yields maximum return.
                  </p>
                  <ul className="space-y-4 mb-10 border-t border-slate-100 pt-8">
                    {s.features.map(f => (
                      <li key={f} className="flex items-center text-[13px] font-bold text-slate-400">
                        <ArrowUpRight className="w-4 h-4 text-brand-accent mr-3" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
                <Link to="/contact" className="w-full py-5 bg-brand-black text-white text-center text-xs font-bold uppercase tracking-widest rounded-xl hover:bg-brand-accent transition-all">
                  Initiate Growth
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Advanced Methodology Section */}
      <section className="py-32 bg-brand-black text-white overflow-hidden relative">
        <div className="section-padding">
           <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
              <div>
                 <h2 className="heading-lg mb-12">The <span className="serif-italic">Krishna</span> Standard</h2>
                 <p className="text-gray-400 text-lg leading-relaxed mb-12">
                   Most agencies focus on metrics that don't matter. We focus on the "Unit Economics of Growth." Our methodology is designed to create a self-sustaining cycle of acquisition and retention that compounds over time.
                 </p>
                 
                 <div className="space-y-12">
                    {[
                      { t: 'Phase 1: Deep Discovery', d: 'We ingest your historical data into our proprietary auditing engine to identify hidden leaks in your current funnel.' },
                      { t: 'Phase 2: Predictive Strategy', d: 'We build a 12-month roadmap based on projected market shifts and customer behavior trends.' },
                      { t: 'Phase 3: Omnichannel Execution', d: 'Your brand goes live across every relevant touchpoint with absolute consistency and surgical targeting.' }
                    ].map((step, i) => (
                      <div key={i} className="flex gap-8 group">
                         <div className="text-4xl font-black text-brand-accent opacity-30 group-hover:opacity-100 transition-opacity">0{i+1}</div>
                         <div>
                            <h4 className="text-xl font-bold mb-3 uppercase tracking-wider">{step.t}</h4>
                            <p className="text-gray-500 text-sm leading-relaxed">{step.d}</p>
                         </div>
                      </div>
                    ))}
                 </div>
              </div>
              <div className="relative">
                 <div className="aspect-[4/5] rounded-[3.5rem] overflow-hidden border border-white/10 relative">
                    <img src="https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=2670&auto=format&fit=crop" className="w-full h-full object-cover grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-1000" />
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-transparent to-transparent" />
                    <div className="absolute bottom-12 left-12 right-12">
                       <p className="text-3xl font-display italic text-white mb-6">"Digital growth effectively managed is indistinguishable from magic."</p>
                       <p className="text-sm font-bold tracking-widest uppercase text-brand-accent">— Arjun Krishna</p>
                    </div>
                 </div>
              </div>
           </div>
        </div>
      </section>

      {/* Subpage Section: Industry Verticals */}
      <section className="py-32">
         <div className="section-padding">
            <div className="text-center max-w-3xl mx-auto mb-24">
               <h2 className="heading-lg mb-8">Specialized Verticals</h2>
               <p className="text-body">We have deep expertise in high-consequence industries where precision and trust are paramount.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
               {['FinTech & Crypto', 'Luxury Real Estate', 'SaaS & Enterprise', 'Premium E-Commerce'].map((v) => (
                 <div key={v} className="p-8 border border-slate-100 rounded-[2rem] hover:bg-slate-50 transition-colors text-center group">
                    <div className="w-4 h-4 bg-indigo-100 rounded-full mx-auto mb-6 group-hover:scale-150 group-hover:bg-brand-accent transition-all" />
                    <h4 className="font-bold uppercase tracking-widest text-sm">{v}</h4>
                 </div>
               ))}
            </div>
         </div>
      </section>

      {/* Global Results Section */}
      <section className="py-24 bg-slate-50 border-y border-slate-100">
         <div className="section-padding text-center">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-16">Global Impact in 2025</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
               <div>
                  <p className="text-6xl font-black text-brand-black mb-4">400M+</p>
                  <p className="text-xs font-bold uppercase tracking-widest text-slate-500">Impressions Managed</p>
               </div>
               <div>
                  <p className="text-6xl font-black text-brand-black mb-4">$85M</p>
                  <p className="text-xs font-bold uppercase tracking-widest text-slate-500">Ad Spend Optimized</p>
               </div>
               <div>
                  <p className="text-6xl font-black text-brand-black mb-4">72%</p>
                  <p className="text-xs font-bold uppercase tracking-widest text-slate-500">Avg. CAC Reduction</p>
               </div>
            </div>
         </div>
      </section>
    </div>
  );
}
