import { motion } from 'motion/react';
import { Target, ShieldCheck, Layers, Users, Users2, Globe, Heart, Zap } from 'lucide-react';

export default function About() {
  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="section-padding pt-32 pb-24 border-b border-slate-100">
        <motion.div
           initial={{ opacity: 0, scale: 0.95 }}
           animate={{ opacity: 1, scale: 1 }}
           className="max-w-4xl"
        >
          <span className="text-xs font-bold text-brand-accent tracking-[0.4em] uppercase mb-8 block">The Studio</span>
          <h1 className="heading-xl mb-12">Redefining <span className="serif-italic">Human</span> Agency in an AI World.</h1>
          <p className="text-2xl text-brand-black max-w-3xl leading-relaxed font-light">
            Krishna AI Links was founded to solve a critical problem: the growing disconnect between high-velocity technology and artisanal brand quality. 
          </p>
        </motion.div>
      </section>

      {/* Origin Story Content Expansion */}
      <section className="py-32 overflow-hidden">
        <div className="section-padding grid grid-cols-1 lg:grid-cols-2 gap-24 items-start">
          <div className="space-y-12">
            <h2 className="heading-lg">Our Evolution</h2>
            <p className="text-body">
              Born in the heart of Silicon Valley, Krishna AI Links began as a research lab focused on the intersection of semiotics and machine learning. We quickly realized that the same tools used to predict stock trends could be harnessed to predict customer desire. 
            </p>
            <p className="text-body italic">
              "We don't see AI as a replacement for human talent; we see it as a force multiplier for brilliance."
            </p>
            <div className="prose prose-slate">
              <p className="text-slate-500 leading-loose">
                By 2024, our proprietary "Sovereign Engine" had successfully scaled over 50 startups to $10M+ ARR by automating their growth funnels. Today, we stand as a global collective of designers, data scientists, and storytellers dedicated to helping brands dominate the new digital landscape. Our journey is defined by a relentless refusal to accept "industry standards." We believe that if everyone is using the same tools, the only way to win is to use them better.
              </p>
            </div>
          </div>
          <div className="relative">
             <div className="aspect-[4/5] bg-slate-100 rounded-[3rem] overflow-hidden">
                <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2669&auto=format&fit=crop" className="w-full h-full object-cover" />
             </div>
             <div className="absolute -bottom-10 -left-10 bg-brand-accent p-12 rounded-3xl text-white shadow-2xl hidden md:block">
                <p className="text-5xl font-black mb-2">12+</p>
                <p className="text-xs font-bold uppercase tracking-widest opacity-80">Years of R&D</p>
             </div>
          </div>
        </div>
      </section>

      {/* Core Values Pillar */}
      <section className="py-32 bg-slate-50">
        <div className="section-padding">
           <div className="text-center max-w-3xl mx-auto mb-24">
              <h2 className="heading-lg mb-8">The Pillars of our Collective</h2>
              <p className="text-body text-base">We operate under a strict code of ethics and performance that ensures our clients always remain at the forefront of their industries.</p>
           </div>
           
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                { 
                  t: 'Radical Transparency', 
                  d: 'We provide our clients with direct access to our AI dashboards. There are no "black boxes" in our process. You see every byte of data we use to grow your business.',
                  icon: ShieldCheck
                },
                { 
                  t: 'Asymmetric Advantage', 
                  d: 'We believe in providing our clients with tools and insights their competitors simply do not have access to. We play to win, and we play with the best equipment.',
                  icon: Zap
                },
                { 
                  t: 'Artisanal Data', 
                  d: 'Data is a commodity; insight is an art form. We curate data with the same care a painter selects their palette, ensuring every metric serves a strategic purpose.',
                  icon: Layers
                },
                { 
                  t: 'Biological Empathy', 
                  d: 'Algorithms don’t have hearts, but customers do. We ensure every automated touchpoint retains the warmth and nuance of a human interaction.',
                  icon: Heart
                },
                { 
                  t: 'Sovereign Ownership', 
                  d: 'We don’t rent you success. We build systems that you own. Our goal is to make your brand independent and dominant in its niche.',
                  icon: Globe
                },
                { 
                  t: 'Relentless Iteration', 
                  d: 'The moment a campaign goes live, our AI begins trying to break and improve it. We are in a state of perpetual optimization.',
                  icon: Target
                }
              ].map((value) => (
                <div key={value.t} className="p-12 bg-white rounded-[3rem] border border-slate-100 hover:border-brand-accent/20 transition-all group">
                   <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-brand-black mb-8 group-hover:bg-brand-accent group-hover:text-white transition-all duration-500">
                      <value.icon className="w-7 h-7" />
                   </div>
                   <h4 className="text-xl font-bold mb-4 uppercase tracking-tight">{value.t}</h4>
                   <p className="text-slate-500 text-sm leading-relaxed">{value.d}</p>
                </div>
              ))}
           </div>
        </div>
      </section>

      {/* Global Leadership */}
      <section className="py-32">
         <div className="section-padding">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-24">
               <div className="lg:col-span-1">
                  <h2 className="heading-lg mb-8 leading-none">The <span className="serif-italic">Vanguard</span></h2>
                  <p className="text-body mb-8">Our leadership team represents a unique blend of ex-big tech engineers and high-fashion creative directors.</p>
                  <div className="h-1 w-24 bg-brand-accent" />
               </div>
               <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-12">
                  {[
                    { n: 'Arjun Krishna', r: 'Founding Partner', b: 'Former quantitative analyst at a leading global investment firm. Arjun leads our AI research and algorithmic strategy.', i: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=2574' },
                    { n: 'Elena Vance', r: 'Creative Architect', b: 'Award-winning visual designer focused on emotional response modeling and brand semiotics.', i: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=2576' }
                  ].map((leader) => (
                    <div key={leader.n} className="group cursor-none">
                       <div className="aspect-square bg-slate-100 rounded-[2.5rem] overflow-hidden mb-8 relative">
                          <img src={leader.i} className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700" />
                       </div>
                       <h4 className="text-2xl font-bold mb-1 uppercase tracking-tighter">{leader.n}</h4>
                       <p className="text-brand-accent text-xs font-bold uppercase tracking-widest mb-6">{leader.r}</p>
                       <p className="text-slate-500 text-sm leading-relaxed">{leader.b}</p>
                    </div>
                  ))}
               </div>
            </div>
         </div>
      </section>
    </div>
  );
}
