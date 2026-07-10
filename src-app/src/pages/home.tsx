import { useState, useEffect } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Menu, X, ArrowRight, MapPin, Building, Key, Shield, Phone, Mail, Instagram, Facebook } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

// Assets
import heroImg from "@/assets/hero.jpg";
import markImg from "@/assets/mark.jpg";
import property1Img from "@/assets/property-1.jpg";
import property2Img from "@/assets/property-2.jpg";
import property3Img from "@/assets/property-3.jpg";

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleContactSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    toast({
      title: "Inquiry Sent",
      description: "Mark's office will be in touch with you shortly.",
    });
    (e.target as HTMLFormElement).reset();
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col overflow-hidden selection:bg-primary/20 selection:text-primary">
      {/* Navigation */}
      <header
        className={`fixed top-0 w-full z-50 transition-all duration-500 border-b ${
          isScrolled ? "bg-background/95 backdrop-blur-xl border-border/50 py-4 shadow-sm" : "bg-transparent border-transparent py-6"
        }`}
      >
        <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
          <Link href="/" className="text-2xl font-display font-semibold tracking-tight text-foreground z-50">
            MARK RENDA
          </Link>
          
          <nav className="hidden md:flex items-center gap-10 text-sm font-medium tracking-widest uppercase">
            <a href="#about" className="hover:text-primary transition-colors duration-300">About</a>
            <a href="#portfolio" className="hover:text-primary transition-colors duration-300">Portfolio</a>
            <a href="#services" className="hover:text-primary transition-colors duration-300">Services</a>
            <a href="#contact" className="px-6 py-2.5 bg-foreground text-background hover:bg-primary hover:text-white transition-all duration-300">
              Inquire
            </a>
          </nav>

          <button 
            className="md:hidden z-50 text-foreground transition-transform hover:text-primary"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <div className={`fixed inset-0 bg-background z-40 flex flex-col items-center justify-center gap-8 transition-all duration-500 ease-in-out md:hidden ${
          mobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}>
          <a href="#about" onClick={() => setMobileMenuOpen(false)} className="text-3xl font-display font-medium tracking-wide">About</a>
          <a href="#portfolio" onClick={() => setMobileMenuOpen(false)} className="text-3xl font-display font-medium tracking-wide">Portfolio</a>
          <a href="#services" onClick={() => setMobileMenuOpen(false)} className="text-3xl font-display font-medium tracking-wide">Services</a>
          <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="mt-8 px-8 py-4 bg-foreground text-background hover:bg-primary hover:text-white font-medium text-sm uppercase tracking-widest transition-colors">
            Inquire Now
          </a>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative min-h-screen w-full flex flex-col md:flex-row items-center pt-24 pb-0">
          <div className="container mx-auto px-6 md:px-12 grid lg:grid-cols-12 gap-12 items-center h-full">
            <div className="lg:col-span-5 relative z-10 flex flex-col items-start pt-12 lg:pt-0">
              <div className="inline-flex items-center gap-3 mb-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">
                <div className="h-px w-8 bg-primary"></div>
                <span className="text-xs font-semibold text-primary uppercase tracking-widest">New York & New Jersey</span>
              </div>
              
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-display font-semibold mb-8 leading-[1.1] animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-200">
                Find your <br />
                <span className="italic text-primary">next place.</span>
              </h1>
              
              <p className="text-lg font-light text-muted-foreground mb-12 max-w-md leading-relaxed animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-300">
                Mark helps renters and buyers find great homes across New York and New Jersey — no stuffy sales pitch, just straight answers and a good eye for a great space.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-6 animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-500 w-full sm:w-auto">
                <a href="#contact" className="px-8 py-4 bg-foreground text-background hover:bg-primary hover:text-white transition-colors duration-300 font-medium tracking-widest text-xs uppercase flex items-center justify-center gap-3">
                  Text Mark <ArrowRight size={16} />
                </a>
                <a href="#portfolio" className="px-8 py-4 bg-transparent text-foreground border border-foreground/20 hover:border-foreground transition-colors duration-300 font-medium tracking-widest text-xs uppercase text-center">
                  See Listings
                </a>
              </div>
            </div>
            
            <div className="lg:col-span-7 relative h-[60vh] lg:h-[85vh] w-full mt-12 lg:mt-0 animate-in fade-in duration-1000 delay-500">
              <div className="absolute inset-0 overflow-hidden shadow-2xl">
                <img 
                  src={heroImg} 
                  alt="Luxury Modern Interior" 
                  className="w-full h-full object-cover object-center transition-transform duration-[2000ms] hover:scale-105"
                />
              </div>
              
              {/* Refined Stat Box */}
              <div className="absolute -bottom-8 -left-8 bg-background p-8 shadow-xl flex flex-col gap-2 max-w-[200px] border border-border/50 animate-in fade-in slide-in-from-left-8 duration-1000 delay-700">
                <div className="font-display font-semibold text-4xl text-foreground">
                  $50m
                </div>
                <div className="font-medium text-xs text-muted-foreground uppercase tracking-wider leading-relaxed">
                  In Secured Leases
                </div>
                <div className="w-8 h-px bg-primary mt-2"></div>
              </div>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-32 relative bg-accent/30">
          <div className="container mx-auto px-6 md:px-12">
            <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
              <div className="relative order-2 lg:order-1">
                <div className="relative aspect-[3/4] w-full max-w-md mx-auto">
                  <div className="absolute -inset-4 border border-foreground/10 translate-x-4 translate-y-4"></div>
                  <img 
                    src={markImg} 
                    alt="Mark Renda" 
                    className="relative z-10 w-full h-full object-cover shadow-lg grayscale-[20%] contrast-125"
                  />
                  
                  {/* Subtle Badge */}
                  <div className="absolute top-8 -right-4 bg-background p-6 shadow-xl border border-border/50 z-20 flex flex-col gap-1">
                    <span className="bg-primary/10 text-primary p-2 w-fit mb-2"><Shield size={18} /></span>
                    <span className="font-medium text-xs uppercase tracking-widest text-muted-foreground">Discreet &</span>
                    <span className="font-display font-semibold text-lg">Professional</span>
                  </div>
                </div>
              </div>
              
              <div className="flex flex-col justify-center order-1 lg:order-2">
                <div className="inline-flex items-center gap-3 mb-8">
                  <div className="h-px w-8 bg-primary"></div>
                  <span className="text-xs font-semibold text-primary uppercase tracking-widest">Meet Mark</span>
                </div>
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-medium mb-10 leading-tight">
                  Real advice,<br/>
                  <span className="italic text-primary">no runaround.</span>
                </h2>
                
                <div className="space-y-6 text-foreground/80 font-light text-lg leading-relaxed">
                  <p>
                    Since 2012, Mark has helped people across the New York metro area find homes they actually love — from first apartments to forever houses. He shows up, answers his phone, and tells it to you straight.
                  </p>
                  <p>
                    He works with everyone from first-time renters to busy professionals and families making the move, digging up options that never even hit the big listing sites.
                  </p>
                  <div className="pl-6 py-2 mt-8 border-l border-primary">
                    <p className="text-foreground font-medium text-xl font-display italic">
                      "Working with Mark feels less like a transaction and more like getting help from a friend who happens to know real estate inside and out."
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Philosophy / Services */}
        <section id="services" className="py-32 bg-secondary text-secondary-foreground relative">
          <div className="container mx-auto px-6 md:px-12 relative z-10">
            <div className="text-center max-w-3xl mx-auto mb-24">
              <div className="inline-flex items-center gap-3 mb-6 justify-center">
                <div className="h-px w-8 bg-primary"></div>
                <span className="text-xs font-semibold text-primary uppercase tracking-widest">Methodology</span>
                <div className="h-px w-8 bg-primary"></div>
              </div>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-medium text-white leading-tight">
                Real Estate, Made Simple
              </h2>
            </div>
            
            <div className="grid md:grid-cols-3 gap-12 lg:gap-16">
              <div className="group border-t border-white/20 pt-8">
                <div className="text-primary mb-6 transition-transform duration-500 group-hover:-translate-y-2">
                  <Shield size={32} strokeWidth={1.5} />
                </div>
                <h3 className="text-2xl font-display font-medium text-white mb-4">Honest & Upfront</h3>
                <p className="text-white/70 font-light leading-relaxed">
                  No pressure, no games. Mark tells you what a place is really like, what it's really worth, and whether it's actually right for you.
                </p>
              </div>
              
              <div className="group border-t border-white/20 pt-8">
                <div className="text-primary mb-6 transition-transform duration-500 group-hover:-translate-y-2">
                  <Key size={32} strokeWidth={1.5} />
                </div>
                <h3 className="text-2xl font-display font-medium text-white mb-4">Options You Won't Find Online</h3>
                <p className="text-white/70 font-light leading-relaxed">
                  Great places move fast and don't always make it to the listing sites. A solid local network means you hear about them first.
                </p>
              </div>
              
              <div className="group border-t border-white/20 pt-8">
                <div className="text-primary mb-6 transition-transform duration-500 group-hover:-translate-y-2">
                  <Building size={32} strokeWidth={1.5} />
                </div>
                <h3 className="text-2xl font-display font-medium text-white mb-4">Negotiation That Works For You</h3>
                <p className="text-white/70 font-light leading-relaxed">
                  Whether it's a first apartment or a big move, Mark negotiates like it's his own money on the line — because your win is the whole point.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Portfolio / Featured */}
        <section id="portfolio" className="py-32">
          <div className="container mx-auto px-6 md:px-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
              <div className="max-w-xl">
                <div className="inline-flex items-center gap-3 mb-8">
                  <div className="h-px w-8 bg-primary"></div>
                  <span className="text-xs font-semibold text-primary uppercase tracking-widest">Recent Wins</span>
                </div>
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-medium text-foreground leading-tight">Places Mark Helped Find</h2>
              </div>
              <p className="text-muted-foreground font-light max-w-sm text-lg border-l border-border pl-6">
                A few recent placements. Exact addresses are left out to protect the folks who live there now.
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-x-12 gap-y-20">
              <div className="group cursor-pointer">
                <div className="overflow-hidden aspect-[4/3] mb-6 relative bg-muted">
                  <img 
                    src={property1Img} 
                    alt="Estate" 
                    className="w-full h-full object-cover transition-transform duration-[2000ms] group-hover:scale-105"
                  />
                  <div className="absolute top-6 right-6 bg-background px-4 py-2 text-xs font-semibold uppercase tracking-widest text-foreground shadow-sm">
                    Leased
                  </div>
                </div>
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-2xl font-display font-medium mb-2 group-hover:text-primary transition-colors">The Alpine Estate</h3>
                    <p className="text-xs text-muted-foreground font-semibold uppercase tracking-widest">Alpine, NJ</p>
                  </div>
                  <div className="text-foreground group-hover:text-primary transition-colors transform group-hover:translate-x-1">
                    <ArrowRight className="w-6 h-6" strokeWidth={1.5} />
                  </div>
                </div>
              </div>
              
              <div className="group cursor-pointer md:mt-32">
                <div className="overflow-hidden aspect-[4/3] mb-6 relative bg-muted">
                  <img 
                    src={property2Img} 
                    alt="Penthouse" 
                    className="w-full h-full object-cover transition-transform duration-[2000ms] group-hover:scale-105"
                  />
                  <div className="absolute top-6 right-6 bg-background px-4 py-2 text-xs font-semibold uppercase tracking-widest text-foreground shadow-sm">
                    Leased
                  </div>
                </div>
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-2xl font-display font-medium mb-2 group-hover:text-primary transition-colors">Tribeca Penthouse</h3>
                    <p className="text-xs text-muted-foreground font-semibold uppercase tracking-widest">New York, NY</p>
                  </div>
                  <div className="text-foreground group-hover:text-primary transition-colors transform group-hover:translate-x-1">
                    <ArrowRight className="w-6 h-6" strokeWidth={1.5} />
                  </div>
                </div>
              </div>
              
              <div className="group cursor-pointer">
                <div className="overflow-hidden aspect-[4/3] mb-6 relative bg-muted">
                  <img 
                    src={property3Img} 
                    alt="Townhouse" 
                    className="w-full h-full object-cover transition-transform duration-[2000ms] group-hover:scale-105"
                  />
                  <div className="absolute top-6 right-6 bg-background px-4 py-2 text-xs font-semibold uppercase tracking-widest text-foreground shadow-sm">
                    Leased
                  </div>
                </div>
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-2xl font-display font-medium mb-2 group-hover:text-primary transition-colors">Historic Townhouse</h3>
                    <p className="text-xs text-muted-foreground font-semibold uppercase tracking-widest">Upper East Side, NY</p>
                  </div>
                  <div className="text-foreground group-hover:text-primary transition-colors transform group-hover:translate-x-1">
                    <ArrowRight className="w-6 h-6" strokeWidth={1.5} />
                  </div>
                </div>
              </div>

              <div className="group cursor-pointer md:mt-32 flex items-center justify-center bg-accent/30 aspect-[4/3] p-8 md:p-16 text-center border border-border/50 hover:bg-accent/50 transition-colors">
                <div className="max-w-sm flex flex-col items-center">
                  <Key className="w-8 h-8 text-primary mb-8" strokeWidth={1.5} />
                  <h3 className="text-3xl font-display font-medium mb-6">Want to See More?</h3>
                  <p className="text-muted-foreground font-light mb-10 text-lg">
                    There are always more places in the pipeline than what's posted here. Send Mark a text and he'll share what's available right now.
                  </p>
                  <a href="#contact" className="border-b border-foreground pb-1 text-sm font-semibold uppercase tracking-widest hover:text-primary hover:border-primary transition-colors">
                    Inquire Today
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-32 bg-accent/30 border-t border-border">
          <div className="container mx-auto px-6 md:px-12">
            <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
              <div>
                <div className="inline-flex items-center gap-3 mb-8">
                  <div className="h-px w-8 bg-primary"></div>
                  <span className="text-xs font-semibold text-primary uppercase tracking-widest">Inquiries</span>
                </div>
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-medium text-foreground mb-10 leading-tight">
                  Let's talk about <br/>
                  <span className="italic text-primary">your next move.</span>
                </h2>
                <p className="text-muted-foreground font-light text-lg leading-relaxed mb-16 max-w-md">
                  Looking for a place, or want to list one? Reach out directly or drop a note below — Mark usually gets back same day.
                </p>
                
                <div className="space-y-12">
                  <a href="tel:9734758314" className="flex items-start gap-6 group">
                    <div className="text-primary mt-1">
                      <Phone className="w-5 h-5" strokeWidth={1.5} />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-2">Call / Text</p>
                      <p className="text-2xl font-display font-medium group-hover:text-primary transition-colors">(973) 475-8314</p>
                    </div>
                  </a>
                  
                  <a href="mailto:mark@oaksiderealty.com" className="flex items-start gap-6 group">
                    <div className="text-primary mt-1">
                      <Mail className="w-5 h-5" strokeWidth={1.5} />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-2">Email</p>
                      <p className="text-xl md:text-2xl font-display font-medium group-hover:text-primary transition-colors break-all">mark@oaksiderealty.com</p>
                    </div>
                  </a>
                  
                  <div className="flex items-start gap-6">
                    <div className="text-primary mt-1">
                      <MapPin className="w-5 h-5" strokeWidth={1.5} />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-2">Region</p>
                      <p className="text-xl font-display font-medium">New York & New Jersey</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="bg-background p-10 md:p-14 border border-border shadow-sm">
                <h3 className="text-2xl font-display font-medium mb-10">Send a Message</h3>
                <form onSubmit={handleContactSubmit} className="space-y-8">
                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-3">
                      <label htmlFor="firstName" className="text-xs font-semibold text-foreground uppercase tracking-widest">First Name</label>
                      <Input id="firstName" required className="rounded-none h-14 bg-transparent border-0 border-b border-border focus-visible:ring-0 focus-visible:border-primary px-0 rounded-none shadow-none" placeholder="Jane" />
                    </div>
                    <div className="space-y-3">
                      <label htmlFor="lastName" className="text-xs font-semibold text-foreground uppercase tracking-widest">Last Name</label>
                      <Input id="lastName" required className="rounded-none h-14 bg-transparent border-0 border-b border-border focus-visible:ring-0 focus-visible:border-primary px-0 rounded-none shadow-none" placeholder="Doe" />
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <label htmlFor="email" className="text-xs font-semibold text-foreground uppercase tracking-widest">Email Address</label>
                    <Input id="email" type="email" required className="rounded-none h-14 bg-transparent border-0 border-b border-border focus-visible:ring-0 focus-visible:border-primary px-0 rounded-none shadow-none" placeholder="jane@example.com" />
                  </div>
                  
                  <div className="space-y-3">
                    <label htmlFor="phone" className="text-xs font-semibold text-foreground uppercase tracking-widest">Phone Number</label>
                    <Input id="phone" type="tel" className="rounded-none h-14 bg-transparent border-0 border-b border-border focus-visible:ring-0 focus-visible:border-primary px-0 rounded-none shadow-none" placeholder="(555) 123-4567" />
                  </div>
                  
                  <div className="space-y-3">
                    <label htmlFor="message" className="text-xs font-semibold text-foreground uppercase tracking-widest">What are you looking for?</label>
                    <Textarea 
                      id="message" 
                      required
                      className="rounded-none bg-transparent border-0 border-b border-border focus-visible:ring-0 focus-visible:border-primary px-0 shadow-none min-h-[120px] resize-none" 
                      placeholder="I'm looking for a 3-bedroom in Tribeca..."
                    />
                  </div>
                  
                  <Button type="submit" className="w-full h-16 font-medium text-xs tracking-widest uppercase mt-4 bg-foreground hover:bg-primary text-background transition-colors duration-300">
                    Send Message
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-foreground text-background py-20">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-20">
            <div className="lg:col-span-2">
              <h2 className="text-3xl font-display font-medium mb-6">MARK RENDA</h2>
              <p className="text-background/60 text-base font-light mb-8 max-w-sm leading-relaxed">
                Helping people across New York and New Jersey find places they're excited to call home.
              </p>
              <div className="flex items-center gap-6">
                <a href="https://www.facebook.com/MarkRendaRealEstate/" target="_blank" rel="noopener noreferrer" className="text-background/60 hover:text-white transition-colors">
                  <Facebook size={20} />
                  <span className="sr-only">Facebook</span>
                </a>
                <a href="#" className="text-background/60 hover:text-white transition-colors">
                  <Instagram size={20} />
                  <span className="sr-only">Instagram</span>
                </a>
              </div>
            </div>
            
            <div>
              <h4 className="font-medium text-xs uppercase tracking-widest mb-8 text-background/40">Navigation</h4>
              <ul className="space-y-4 text-background/80 font-light">
                <li><a href="#about" className="hover:text-white transition-colors">About</a></li>
                <li><a href="#portfolio" className="hover:text-white transition-colors">Portfolio</a></li>
                <li><a href="#services" className="hover:text-white transition-colors">Services</a></li>
                <li><a href="#contact" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-medium text-xs uppercase tracking-widest mb-8 text-background/40">Contact</h4>
              <ul className="space-y-4 text-background/80 font-light">
                <li><a href="tel:9734758314" className="hover:text-white transition-colors">(973) 475-8314</a></li>
                <li><a href="mailto:mark@oaksiderealty.com" className="hover:text-white transition-colors">mark@oaksiderealty.com</a></li>
                <li className="pt-2">New York, NY</li>
                <li>Alpine, NJ</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-background/10 pt-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 text-background/40 text-xs font-medium uppercase tracking-widest">
            <p>&copy; {new Date().getFullYear()} Oakside Realty. All rights reserved.</p>
            <p>
              Designed by{" "}
              <a
                href="https://ladmedia.co"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:text-primary transition-colors border-b border-transparent hover:border-primary pb-1"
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
