import { useState, useEffect } from "react";
import { Link } from "wouter";
import { Menu, X, ArrowRight, MapPin, Building, Key, ShieldAlert, Phone, Mail, Facebook, Skull, Zap } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

// Assets
import heroImg from "@/assets/hero.jpg";
import markImg from "@/assets/mark.jpg";
import property1Img from "@/assets/property-1.jpg";
import property2Img from "@/assets/property-2.jpg";
import property3Img from "@/assets/property-3.jpg";

const RansomText = ({ text }: { text: string }) => {
  return (
    <span className="inline-flex flex-wrap items-center justify-center">
      {text.split('').map((char, i) => {
        if (char === ' ') return <span key={i} className="w-4"></span>;
        const classIndex = (i * 3 + char.charCodeAt(0)) % 5;
        return <span key={i} className={`ransom-${classIndex} text-4xl md:text-7xl leading-none`}>{char}</span>
      })}
    </span>
  )
}

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { toast } = useToast();

  const handleContactSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    toast({
      title: "MESSAGE RECEIVED",
      description: "Mark will holler back soon.",
      className: "bg-black text-white border-4 border-primary font-stencil rounded-none text-xl",
    });
    (e.target as HTMLFormElement).reset();
  };

  return (
    <div className="min-h-screen bg-xerox overflow-hidden selection:bg-primary selection:text-white">
      
      {/* Top Marquee */}
      <div className="bg-black text-white py-3 border-b-8 border-primary overflow-hidden relative">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPgo8cmVjdCB3aWR0aD0iNCIgaGVpZ2h0PSI0IiBmaWxsPSIjMDAwIj48L3JlY3Q+CjxwYXRoIGQ9Ik0wIDBMMCA0TDQgNEw0IDBaIiBmaWxsPSIjMjIyIj48L3BhdGg+Cjwvc3ZnPg==')] opacity-50"></div>
        <div className="animate-marquee font-display text-2xl md:text-3xl tracking-widest whitespace-nowrap relative z-10">
          <div className="marquee-content">
            <span className="text-primary">DESTROY CORPORATE BS</span>
            <span className="text-secondary">★</span>
            <span>RAW REAL ESTATE</span>
            <span className="text-secondary">★</span>
            <span className="text-primary">JERSEY & NY</span>
            <span className="text-secondary">★</span>
            <span>MARK RENDA</span>
            <span className="text-secondary">★</span>
            <span className="text-primary">DESTROY CORPORATE BS</span>
            <span className="text-secondary">★</span>
            <span>RAW REAL ESTATE</span>
            <span className="text-secondary">★</span>
            <span className="text-primary">JERSEY & NY</span>
            <span className="text-secondary">★</span>
            <span>MARK RENDA</span>
            <span className="text-secondary">★</span>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <header className="relative z-50 p-6 md:p-8 flex items-center justify-between pointer-events-none">
        <Link href="/" className="pointer-events-auto group relative bg-black p-2 border-4 border-white transform -rotate-2 hover:rotate-2 transition-all">
          <span className="text-4xl md:text-5xl font-display text-white relative z-10 glitch-hover block p-2 border-2 border-dashed border-primary">MARK RENDA</span>
        </Link>
        
        <nav className="hidden md:flex items-center gap-8 font-stencil text-2xl pointer-events-auto bg-white border-4 border-black p-2 shadow-[8px_8px_0_#000] transform rotate-1">
          <a href="#about" className="text-black hover:bg-black hover:text-white px-2 py-1 transition-all duration-200 uppercase font-bold">The Realtor</a>
          <a href="#portfolio" className="text-black hover:bg-primary hover:text-white px-2 py-1 transition-all duration-200 uppercase font-bold">The Goods</a>
          <a href="#services" className="text-black hover:bg-secondary hover:text-white px-2 py-1 transition-all duration-200 uppercase font-bold">The Method</a>
          <a href="#contact" className="ml-2 px-6 py-2 bg-primary text-white border-2 border-black hover:bg-black hover:text-white transition-all duration-200 transform -rotate-3 hover:rotate-0 font-display text-3xl">
            SHOUT OUT
          </a>
        </nav>

        <button 
          className="md:hidden z-50 text-white bg-black p-4 border-4 border-white pointer-events-auto hover:bg-primary"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle Menu"
        >
          {mobileMenuOpen ? <X size={32} /> : <Menu size={32} />}
        </button>
      </header>

      {/* Mobile Menu */}
      <div className={`fixed inset-0 bg-black z-40 flex flex-col items-center justify-center gap-12 transition-all duration-300 md:hidden bg-anarchy ${
        mobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
      }`}>
        <a href="#about" onClick={() => setMobileMenuOpen(false)} className="text-5xl font-stencil font-bold bg-white text-black p-4 border-4 border-black transform rotate-2 hover:bg-primary hover:text-white">THE REALTOR</a>
        <a href="#portfolio" onClick={() => setMobileMenuOpen(false)} className="text-5xl font-stencil font-bold bg-white text-black p-4 border-4 border-black transform -rotate-2 hover:bg-secondary hover:text-white">THE GOODS</a>
        <a href="#services" onClick={() => setMobileMenuOpen(false)} className="text-5xl font-stencil font-bold bg-white text-black p-4 border-4 border-black transform rotate-3 hover:bg-accent hover:text-black">THE METHOD</a>
        <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="mt-8 px-8 py-4 bg-primary text-white font-display text-4xl border-4 border-white transform -rotate-6">
          INQUIRE
        </a>
      </div>

      <main className="flex-1 relative pb-32">
        {/* Hero Section */}
        <section className="relative min-h-[85vh] flex items-center justify-center pt-10 pb-20 px-6">
          <div className="absolute inset-0 z-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-20 pointer-events-none"></div>

          <div className="container mx-auto grid lg:grid-cols-2 gap-12 items-center relative z-10">
            <div className="flex flex-col items-start space-y-10 relative">
              <div className="absolute -left-10 top-20 w-32 h-32 border-8 border-primary rounded-full opacity-50 pointer-events-none">
                <div className="w-full h-2 bg-primary absolute top-1/2 left-0 transform -translate-y-1/2"></div>
                <div className="w-2 h-full bg-primary absolute top-0 left-1/2 transform -translate-x-1/2"></div>
              </div>

              <div className="bg-black text-white font-stencil font-bold text-xl md:text-2xl px-6 py-3 transform -rotate-3 border-4 border-white shadow-[8px_8px_0_hsl(var(--primary))] z-10">
                NJ & NY REAL ESTATE / NO RULES
              </div>
              
              <h1 className="w-full relative z-20">
                <span className="block mb-6"><RansomText text="FIND YOUR" /></span>
                <span className="block"><RansomText text="NEXT PAD." /></span>
              </h1>
              
              <p className="text-2xl md:text-3xl font-stencil font-bold text-black max-w-lg border-l-8 border-black pl-6 py-4 bg-white/90 transform rotate-1 shadow-[8px_8px_0_#000]">
                Mark helps you find great spaces without the stuffy sales pitch. Straight answers. Good eye. Zero corporate bullshit.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-6 pt-6 w-full sm:w-auto relative z-20">
                <a href="#contact" className="px-8 py-5 bg-primary text-white font-display text-3xl border-4 border-black shadow-[8px_8px_0_#000] hover:translate-x-1 hover:translate-y-1 hover:shadow-[0px_0px_0_#000] transition-all text-center uppercase">
                  Text Mark
                </a>
                <a href="#portfolio" className="px-8 py-5 bg-black text-white font-display text-3xl border-4 border-white shadow-[8px_8px_0_#fff] hover:translate-x-1 hover:translate-y-1 hover:shadow-[0px_0px_0_#fff] transition-all text-center flex items-center justify-center gap-3 uppercase">
                  See Listings <ArrowRight size={28} strokeWidth={3} />
                </a>
              </div>
            </div>
            
            <div className="relative mt-20 lg:mt-0 w-full max-w-xl mx-auto">
              <div className="gaffer-tape transform rotate-[15deg] -top-6 right-10"></div>
              <div className="gaffer-tape tape-yellow transform -rotate-[25deg] top-1/4 -left-16 z-30 w-48">FRESH MEAT</div>
              <div className="safety-pin transform rotate-45 -right-4 top-1/2"></div>
              
              <div className="punk-border p-4 relative z-20 transform rotate-2">
                <div className="punk-img-container aspect-[3/4] w-full overflow-hidden bg-primary">
                  <img 
                    src={heroImg} 
                    alt="Luxury Modern Interior" 
                    className="w-full h-full object-cover punk-img"
                  />
                  <div className="absolute inset-0 bg-secondary mix-blend-color opacity-30 pointer-events-none"></div>
                </div>
              </div>
              
              {/* Sticker stat */}
              <div className="absolute -bottom-10 -left-10 bg-white text-black p-6 rounded-full w-48 h-48 flex flex-col items-center justify-center border-8 border-black z-30 transform -rotate-12 shadow-[12px_12px_0_hsl(var(--primary))] hover:scale-110 transition-transform cursor-pointer">
                <span className="font-display text-5xl text-primary">$50M</span>
                <span className="font-stencil font-bold text-lg text-center leading-tight mt-2 uppercase">In Secured<br/>Leases</span>
              </div>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-32 relative bg-black text-white border-y-8 border-white overflow-hidden">
          {/* Background anarchy symbol */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] opacity-10 pointer-events-none">
            <div className="w-full h-full border-[40px] border-primary rounded-full absolute"></div>
            <div className="w-4 h-[120%] bg-primary absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"></div>
            <div className="w-4 h-full bg-primary absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 rotate-45"></div>
            <div className="w-4 h-full bg-primary absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 -rotate-45"></div>
          </div>

          {/* Section Divider Marquee */}
          <div className="absolute top-0 left-0 w-full h-16 bg-accent border-b-8 border-black transform -skew-y-3 z-10 flex items-center overflow-hidden -mt-8">
            <div className="animate-marquee font-display text-black text-4xl">
              <div className="marquee-content space-x-12">
                <span>WHO IS MARK?</span><span>WHO IS MARK?</span><span>WHO IS MARK?</span><span>WHO IS MARK?</span>
              </div>
            </div>
          </div>

          <div className="container mx-auto px-6 mt-20 relative z-20">
            <div className="grid lg:grid-cols-12 gap-16 items-center">
              
              <div className="lg:col-span-5 relative">
                <div className="gaffer-tape transform rotate-[8deg] -top-6 left-1/2 z-30"></div>
                <div className="gaffer-tape tape-yellow transform -rotate-[12deg] bottom-10 -right-12 z-30">THE PLUG</div>
                <div className="safety-pin transform -rotate-12 -left-8 top-1/3"></div>
                
                <div className="punk-border bg-white p-2 transform -rotate-3 torn-edge">
                  <div className="punk-img-container pink aspect-[4/5] w-full relative">
                    <img 
                      src={markImg} 
                      alt="Mark Renda" 
                      className="w-full h-full object-cover punk-img"
                    />
                    <div className="absolute inset-0 bg-primary mix-blend-color opacity-40 pointer-events-none"></div>
                    {/* Grunge Overlay Text */}
                    <div className="absolute bottom-4 left-4 font-display text-7xl text-white opacity-80 transform -rotate-90 origin-bottom-left mix-blend-difference drop-shadow-[0_0_10px_rgba(0,0,0,1)]">
                      AGENT 001
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="lg:col-span-7 flex flex-col bg-white text-black p-8 md:p-12 shadow-[16px_16px_0_hsl(var(--primary))] torn-edge border-4 border-black relative">
                <div className="absolute top-4 right-4 text-6xl opacity-20"><Zap /></div>
                
                <div className="mb-8 transform -rotate-2">
                  <RansomText text="REAL ADVICE." />
                  <br />
                  <RansomText text="NO RUNAROUND." />
                </div>
                
                <div className="space-y-6 font-stencil font-bold text-xl md:text-2xl leading-relaxed">
                  <p className="bg-black text-white p-4 transform rotate-1 border-2 border-white">
                    Since 2012, Mark has helped people across the New York metro area find homes they actually love. From your first gritty studio to a massive forever house. He shows up, answers his phone, and tells it to you straight.
                  </p>
                  <p className="p-4 border-l-8 border-primary bg-gray-200 transform -rotate-1">
                    No corporate drone energy. He digs up options that never hit the big generic listing sites, working his local network so you get the jump on the best spots.
                  </p>
                  
                  <div className="bg-secondary text-white p-6 mt-12 font-display text-3xl border-4 border-black transform rotate-2 shadow-[8px_8px_0_#000]">
                    "WORKING WITH MARK FEELS LESS LIKE A TRANSACTION AND MORE LIKE GETTING HELP FROM A FRIEND WHO KNOWS REAL ESTATE INSIDE AND OUT."
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* Philosophy / Services */}
        <section id="services" className="py-24 relative overflow-hidden bg-xerox">
          <div className="container mx-auto px-6 relative z-10">
            <h2 className="text-center mb-16 transform -rotate-2">
              <RansomText text="THE METHOD" />
            </h2>
            
            <div className="grid md:grid-cols-3 gap-12">
              {/* Card 1 */}
              <div className="bg-white border-8 border-black p-8 hover:bg-black hover:text-white transition-colors group relative torn-edge shadow-[12px_12px_0_hsl(var(--primary))] transform rotate-1">
                <div className="gaffer-tape transform -rotate-[5deg] -top-6 left-4 w-24"></div>
                <div className="absolute -top-10 -right-6 text-primary opacity-80 group-hover:animate-pulse">
                  <ShieldAlert size={120} strokeWidth={1.5} />
                </div>
                <h3 className="text-4xl md:text-5xl font-display mb-6 relative z-10 mt-8">HONEST & UPFRONT</h3>
                <p className="font-stencil font-bold text-xl relative z-10 leading-relaxed border-t-4 border-black pt-4 group-hover:border-white">
                  No pressure, no games. Mark tells you what a place is really like, what it's worth, and if it's right for you. If it's garbage, he'll tell you it's garbage.
                </p>
              </div>
              
              {/* Card 2 */}
              <div className="bg-primary text-white border-8 border-black p-8 group relative torn-edge-alt transform md:translate-y-12 shadow-[12px_12px_0_hsl(var(--secondary))] -rotate-2 hover:-translate-y-2 transition-transform">
                <div className="gaffer-tape transform rotate-[15deg] top-1/2 -left-10 w-24"></div>
                <div className="absolute -top-10 -right-6 text-black opacity-40">
                  <Key size={120} strokeWidth={1.5} />
                </div>
                <h3 className="text-4xl md:text-5xl font-display mb-6 relative z-10 mt-8">OFF-MARKET PLUG</h3>
                <p className="font-stencil font-bold text-xl relative z-10 leading-relaxed border-t-4 border-black pt-4">
                  Great places move fast and don't always make it to Zillow. A solid local network means you hear about them first, before the masses.
                </p>
              </div>
              
              {/* Card 3 */}
              <div className="bg-white border-8 border-black p-8 hover:bg-secondary hover:text-white transition-colors group relative torn-edge shadow-[12px_12px_0_hsl(var(--accent))] transform rotate-2 mt-12 md:mt-0">
                <div className="gaffer-tape tape-yellow transform -rotate-[5deg] -bottom-6 right-4 w-32">FIGHT</div>
                <div className="absolute -top-10 -right-6 text-secondary opacity-80 group-hover:animate-pulse">
                  <Building size={120} strokeWidth={1.5} />
                </div>
                <h3 className="text-4xl md:text-5xl font-display mb-6 relative z-10 mt-8">RUTHLESS NEGOTIATION</h3>
                <p className="font-stencil font-bold text-xl relative z-10 leading-relaxed border-t-4 border-black pt-4 group-hover:border-white">
                  Mark negotiates like it's his own money on the line. Getting you the best lease or price is the whole point. We fight for every dollar.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Portfolio / Featured */}
        <section id="portfolio" className="py-32 relative bg-black text-white border-y-8 border-primary">
          {/* Distressed flag background hint */}
          <div className="absolute inset-0 opacity-20 pointer-events-none">
            <div className="absolute top-0 left-0 w-full h-[20%] bg-primary"></div>
            <div className="absolute top-[40%] left-0 w-full h-[20%] bg-white"></div>
            <div className="absolute top-[80%] left-0 w-full h-[20%] bg-secondary"></div>
            <div className="absolute top-0 left-[40%] w-[20%] h-full bg-white"></div>
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/black-paper.png')] opacity-80"></div>
          </div>

          <div className="container mx-auto px-6 relative z-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 gap-8">
              <div>
                <div className="bg-accent text-black px-6 py-2 font-display text-4xl inline-block mb-8 transform -rotate-3 border-4 border-black shadow-[6px_6px_0_#fff]">RECENT WINS</div>
                <h2><RansomText text="THE GOODS" /></h2>
              </div>
              <p className="font-stencil font-bold text-xl bg-white text-black p-6 border-4 border-primary max-w-sm torn-edge shadow-[8px_8px_0_hsl(var(--secondary))] transform rotate-2">
                A few recent placements. Exact addresses are hidden to protect the innocent.
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-x-16 gap-y-32">
              {/* Item 1 */}
              <div className="group relative">
                <div className="gaffer-tape transform rotate-[5deg] -top-6 left-4 z-20"></div>
                <div className="punk-border bg-white p-4 torn-edge transform -rotate-2 group-hover:rotate-1 transition-transform duration-300">
                  <div className="punk-img-container aspect-[4/3] overflow-hidden relative">
                    <img 
                      src={property1Img} 
                      alt="Estate" 
                      className="w-full h-full object-cover punk-img group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute bottom-4 right-4 bg-primary text-white font-display text-4xl px-6 py-2 border-4 border-black transform rotate-3">
                      LEASED
                    </div>
                  </div>
                </div>
                <div className="mt-8 bg-white text-black p-6 border-4 border-black shadow-[8px_8px_0_hsl(var(--secondary))] transform rotate-1">
                  <h3 className="text-4xl font-display mb-2">THE ALPINE ESTATE</h3>
                  <p className="font-stencil font-bold text-primary text-xl uppercase tracking-widest bg-black text-white inline-block px-3 py-1 transform -rotate-2">Alpine, NJ</p>
                </div>
              </div>
              
              {/* Item 2 */}
              <div className="group relative md:mt-40">
                <div className="gaffer-tape tape-yellow transform -rotate-[5deg] -top-6 right-4 z-20">LOCKED IN</div>
                <div className="safety-pin transform rotate-90 -left-6 top-1/4"></div>
                <div className="punk-border bg-white p-4 torn-edge-alt transform rotate-2 group-hover:-rotate-1 transition-transform duration-300">
                  <div className="punk-img-container blue aspect-[4/3] overflow-hidden relative">
                    <img 
                      src={property2Img} 
                      alt="Penthouse" 
                      className="w-full h-full object-cover punk-img group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute top-4 left-4 bg-accent text-black font-display text-4xl px-6 py-2 border-4 border-black transform -rotate-3">
                      LEASED
                    </div>
                  </div>
                </div>
                <div className="mt-8 bg-white text-black p-6 border-4 border-black shadow-[8px_8px_0_hsl(var(--primary))] transform -rotate-1">
                  <h3 className="text-4xl font-display mb-2">TRIBECA PENTHOUSE</h3>
                  <p className="font-stencil font-bold text-secondary text-xl uppercase tracking-widest bg-black text-white inline-block px-3 py-1 transform rotate-2">New York, NY</p>
                </div>
              </div>
              
              {/* Item 3 */}
              <div className="group relative">
                <div className="gaffer-tape transform rotate-[10deg] top-1/2 -left-12 z-20"></div>
                <div className="punk-border bg-white p-4 torn-edge transform -rotate-1 group-hover:rotate-2 transition-transform duration-300">
                  <div className="punk-img-container aspect-[4/3] overflow-hidden relative">
                    <img 
                      src={property3Img} 
                      alt="Townhouse" 
                      className="w-full h-full object-cover punk-img group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-primary mix-blend-overlay opacity-50"></div>
                    <div className="absolute bottom-4 left-4 bg-black text-white border-4 border-white font-display text-4xl px-6 py-2 transform rotate-6">
                      LEASED
                    </div>
                  </div>
                </div>
                <div className="mt-8 bg-white text-black p-6 border-4 border-black shadow-[8px_8px_0_hsl(var(--accent))] transform rotate-2">
                  <h3 className="text-4xl font-display mb-2">HISTORIC TOWNHOUSE</h3>
                  <p className="font-stencil font-bold text-primary text-xl uppercase tracking-widest bg-black text-white inline-block px-3 py-1 transform -rotate-1">Upper East Side, NY</p>
                </div>
              </div>

              {/* Call to action item */}
              <div className="md:mt-40 relative">
                <div className="h-full flex items-center justify-center bg-accent border-8 border-black p-8 md:p-16 text-center torn-edge-alt hover:bg-white transition-colors group cursor-pointer shadow-[16px_16px_0_hsl(var(--primary))] transform -rotate-2">
                  <a href="#contact" className="max-w-sm flex flex-col items-center">
                    <Skull className="w-24 h-24 text-black mb-8 group-hover:animate-bounce" strokeWidth={2} />
                    <h3 className="text-6xl font-display mb-8 text-black"><RansomText text="WANT MORE?" /></h3>
                    <p className="font-stencil font-bold text-2xl mb-12 text-black bg-white p-4 border-4 border-black transform rotate-2 group-hover:bg-accent group-hover:text-black">
                      There are always more places in the pipeline than what's posted here. Text Mark. Get the secret menu.
                    </p>
                    <span className="bg-black text-white font-display text-4xl px-8 py-5 border-4 border-white transition-colors transform group-hover:-rotate-3 group-hover:bg-primary">
                      INQUIRE TODAY
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-32 relative bg-xerox">
          <div className="container mx-auto px-6 relative z-10">
            <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
              
              <div>
                <div className="mb-12 transform -rotate-2"><RansomText text="SHOUT OUT" /></div>
                <div className="bg-black text-white font-display text-4xl inline-block px-6 py-3 mb-12 transform rotate-3 border-4 border-primary shadow-[8px_8px_0_hsl(var(--secondary))]">
                  LET'S TALK ABOUT YOUR NEXT MOVE.
                </div>
                
                <p className="font-stencil font-bold text-2xl leading-relaxed mb-16 max-w-md text-black bg-white p-6 border-4 border-black shadow-[8px_8px_0_#000] transform -rotate-1">
                  Looking for a place, or want to list one? Reach out directly or drop a note here. Mark usually gets back same day. No assistants. No runaround.
                </p>
                
                <div className="space-y-12">
                  <a href="tel:9734758314" className="flex items-start gap-8 group hover:translate-x-4 transition-transform bg-white p-6 border-4 border-black transform rotate-1 shadow-[8px_8px_0_hsl(var(--primary))]">
                    <div className="bg-black text-white p-4 torn-edge transform -rotate-6">
                      <Phone className="w-10 h-10" strokeWidth={2} />
                    </div>
                    <div>
                      <p className="font-stencil font-bold text-black text-xl tracking-widest mb-2 border-b-2 border-black inline-block">CALL / TEXT</p>
                      <p className="text-4xl md:text-5xl font-display text-primary group-hover:text-black transition-colors">(973) 475-8314</p>
                    </div>
                  </a>
                  
                  <a href="mailto:mark@oaksiderealty.com" className="flex items-start gap-8 group hover:translate-x-4 transition-transform bg-black text-white p-6 border-4 border-white transform -rotate-2 shadow-[8px_8px_0_hsl(var(--secondary))]">
                    <div className="bg-primary text-white p-4 torn-edge transform rotate-6">
                      <Mail className="w-10 h-10" strokeWidth={2} />
                    </div>
                    <div>
                      <p className="font-stencil font-bold text-white text-xl tracking-widest mb-2 border-b-2 border-white inline-block">EMAIL</p>
                      <p className="text-2xl md:text-4xl font-display text-secondary group-hover:text-primary transition-colors break-all mt-2">mark@oaksiderealty.com</p>
                    </div>
                  </a>
                  
                  <div className="flex items-start gap-8 bg-white p-6 border-4 border-black transform rotate-2 shadow-[8px_8px_0_hsl(var(--accent))]">
                    <div className="bg-secondary text-white p-4 torn-edge transform -rotate-2">
                      <MapPin className="w-10 h-10" strokeWidth={2} />
                    </div>
                    <div>
                      <p className="font-stencil font-bold text-black text-xl tracking-widest mb-2 border-b-2 border-black inline-block">LOCATION</p>
                      <p className="text-3xl font-display text-black">New Jersey & New York</p>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Form */}
              <div className="relative">
                <div className="gaffer-tape transform rotate-[8deg] -top-6 right-10"></div>
                <div className="safety-pin transform -rotate-45 -right-4 top-1/2"></div>
                
                <div className="bg-black p-8 md:p-12 border-8 border-white shadow-[16px_16px_0_hsl(var(--primary))] torn-edge relative z-10 transform -rotate-1">
                  <div className="bg-primary text-white font-display text-3xl px-4 py-2 inline-block mb-8 transform -rotate-3 border-2 border-white">
                    DROP A LINE
                  </div>
                  
                  <form onSubmit={handleContactSubmit} className="space-y-8">
                    <div>
                      <label className="block text-white font-stencil font-bold text-xl mb-3 uppercase tracking-widest">Your Name</label>
                      <input 
                        required
                        className="w-full bg-white text-black font-stencil font-bold text-xl px-6 py-4 border-4 border-black focus:outline-none focus:border-primary focus:ring-0 rounded-none shadow-[inset_4px_4px_0_rgba(0,0,0,0.1)]"
                        placeholder="John Doe"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-white font-stencil font-bold text-xl mb-3 uppercase tracking-widest">Email or Phone</label>
                      <input 
                        required
                        className="w-full bg-white text-black font-stencil font-bold text-xl px-6 py-4 border-4 border-black focus:outline-none focus:border-primary focus:ring-0 rounded-none shadow-[inset_4px_4px_0_rgba(0,0,0,0.1)]"
                        placeholder="How to reach you"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-white font-stencil font-bold text-xl mb-3 uppercase tracking-widest">What are you looking for?</label>
                      <textarea 
                        required
                        className="w-full bg-white text-black font-stencil font-bold text-xl px-6 py-4 border-4 border-black focus:outline-none focus:border-primary focus:ring-0 min-h-[150px] resize-none rounded-none shadow-[inset_4px_4px_0_rgba(0,0,0,0.1)]"
                        placeholder="Details..."
                      ></textarea>
                    </div>
                    
                    <button type="submit" className="w-full bg-accent text-black font-display text-4xl py-6 border-4 border-black shadow-[8px_8px_0_#fff] hover:translate-y-1 hover:translate-x-1 hover:shadow-[0_0_0_transparent] hover:bg-primary hover:text-white transition-all transform rotate-2">
                      SEND IT
                    </button>
                  </form>
                </div>
              </div>
              
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-black text-white py-16 border-t-8 border-primary relative overflow-hidden">
        {/* Grungy footer background */}
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4IiBoZWlnaHQ9IjgiPgo8cmVjdCB3aWR0aD0iOCIgaGVpZ2h0PSI4IiBmaWxsPSIjMDAwIj48L3JlY3Q+CjxwYXRoIGQ9Ik0wIDBMOCA4Wk04IDBMMCA4WiIgc3Ryb2tlPSIjZmZmIiBzdHJva2Utd2lkdGg9IjEiPjwvcGF0aD4KPC9zdmc+')] mix-blend-screen opacity-50 transform rotate-45"></div>
        </div>

        <div className="container mx-auto px-6 text-center relative z-10">
          <div className="inline-block transform -rotate-3 mb-10 border-4 border-white p-4 bg-primary shadow-[8px_8px_0_hsl(var(--secondary))]">
            <span className="text-5xl font-display text-white glitch-hover">MARK RENDA</span>
          </div>
          
          <div className="flex justify-center gap-8 mb-12">
            <a href="https://www.facebook.com/MarkRendaRealEstate/" target="_blank" rel="noreferrer" className="bg-white text-black p-4 border-4 border-black shadow-[6px_6px_0_hsl(var(--secondary))] hover:bg-black hover:text-white hover:border-white transition-colors transform rotate-6">
              <Facebook size={32} />
              <span className="sr-only">Facebook</span>
            </a>
          </div>
          
          <p className="font-stencil font-bold text-gray-400 text-lg">
            &copy; {new Date().getFullYear()} Mark Renda. All Rights Reserved. No BS.
          </p>

          <div className="mt-10 pt-8 border-t-2 border-dashed border-gray-700">
            <p className="font-stencil text-gray-500 text-sm tracking-wide">
              Powered by{" "}
              <a
                href="https://ladmedia.co"
                target="_blank"
                rel="noreferrer"
                className="text-white font-bold underline decoration-primary decoration-2 underline-offset-4 hover:text-primary transition-colors"
              >
                LAD MEDIA
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}