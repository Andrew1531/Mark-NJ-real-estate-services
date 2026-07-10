import { Link } from "wouter";
import { Skull } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-xerox p-6">
      <div className="bg-white text-black p-8 md:p-16 border-8 border-black shadow-[16px_16px_0_hsl(var(--primary))] torn-edge relative max-w-2xl w-full text-center transform -rotate-2">
        <div className="gaffer-tape transform rotate-[10deg] -top-6 right-10"></div>
        <div className="gaffer-tape tape-yellow transform -rotate-[5deg] -top-4 left-10">DEAD END</div>
        
        <Skull className="w-40 h-40 mx-auto text-primary mb-10" strokeWidth={1.5} />
        
        <h1 className="text-7xl md:text-9xl font-display mb-8 uppercase glitch-text transform rotate-2" data-text="404">
          <span className="bg-black text-white px-4">404</span>
        </h1>
        
        <p className="font-stencil font-bold text-3xl mb-12 text-black uppercase border-y-4 border-black py-4 bg-accent transform -rotate-1">
          This page doesn't exist, or it got evicted.
        </p>

        <Link href="/" className="inline-block px-12 py-6 bg-primary text-white font-display text-4xl border-4 border-black shadow-[12px_12px_0_hsl(var(--secondary))] hover:translate-y-1 hover:translate-x-1 hover:shadow-[0_0_0_transparent] hover:bg-black transition-all transform hover:-rotate-3">
          GO BACK HOME
        </Link>
      </div>
    </div>
  );
}