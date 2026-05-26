import FadeIn from './FadeIn';
import { Mail, Phone, MapPin, ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="contact" className="bg-[#0C0C0C] text-[#D7E2EA] border-t border-[#D7E2EA]/10 px-5 sm:px-8 md:px-10 py-16 sm:py-24 relative overflow-hidden">
      {/* Background glow effect */}
      <div className="absolute bottom-0 right-0 w-[300px] h-[300px] bg-[#B600A8]/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-0 left-0 w-[200px] h-[200px] bg-[#7621B0]/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-12 sm:gap-16 relative z-10">
        
        {/* Contact Info column */}
        <div className="flex flex-col gap-6 max-w-xl">
          <FadeIn delay={0} y={20}>
            <h2 className="hero-heading font-black text-4xl sm:text-5xl uppercase tracking-tight">
              Get in Touch
            </h2>
          </FadeIn>

          <FadeIn delay={0.15} y={20}>
            <p className="font-light text-sm sm:text-base opacity-75 max-w-md uppercase tracking-wider">
              Motivated and passionate developer/programmer ready to collaborate on cutting-edge digital experiences and creative UI/UX designs.
            </p>
          </FadeIn>

          <div className="flex flex-col gap-4 mt-2">
            <FadeIn delay={0.25} y={15} className="flex items-center gap-3">
              <div className="p-3 bg-[#D7E2EA]/5 rounded-full border border-[#D7E2EA]/10 text-[#BBCCD7]">
                <Mail size={18} />
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest opacity-50">Email</p>
                <a href="mailto:sarthakkesherwani78@gmail.com" className="font-medium text-sm sm:text-base hover:text-[#BBCCD7] transition-colors">
                  sarthakkesherwani78@gmail.com
                </a>
              </div>
            </FadeIn>

            <FadeIn delay={0.3} y={15} className="flex items-center gap-3">
              <div className="p-3 bg-[#D7E2EA]/5 rounded-full border border-[#D7E2EA]/10 text-[#BBCCD7]">
                <Phone size={18} />
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest opacity-50">Phone</p>
                <a href="tel:9559624633" className="font-medium text-sm sm:text-base hover:text-[#BBCCD7] transition-colors">
                  +91 9559624633
                </a>
              </div>
            </FadeIn>

            <FadeIn delay={0.35} y={15} className="flex items-center gap-3">
              <div className="p-3 bg-[#D7E2EA]/5 rounded-full border border-[#D7E2EA]/10 text-[#BBCCD7]">
                <MapPin size={18} />
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest opacity-50">Location</p>
                <p className="font-medium text-sm sm:text-base">
                  Prayagraj, Uttar Pradesh, India
                </p>
              </div>
            </FadeIn>
          </div>
        </div>

        {/* Action column */}
        <div className="flex flex-col md:items-end gap-6 shrink-0 w-full md:w-auto">
          <FadeIn delay={0.4} y={20} className="w-full md:w-auto">
            <a 
              href="mailto:sarthakkesherwani78@gmail.com"
              className="inline-flex justify-center items-center w-full md:w-auto rounded-full text-white font-medium uppercase tracking-widest px-10 py-4 text-sm cursor-pointer hover:brightness-110 transition-all duration-200 text-center"
              style={{
                background: 'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)',
                boxShadow: '0px 4px 4px rgba(181, 1, 167, 0.25), 4px 4px 12px #7721B1 inset',
                outline: '2px solid white',
                outlineOffset: '-3px',
              }}
            >
              Send an Email
            </a>
          </FadeIn>

          <FadeIn delay={0.45} y={20} className="flex items-center justify-between md:justify-end gap-6 w-full mt-4 border-t border-[#D7E2EA]/10 md:border-0 pt-6 md:pt-0">
            <span className="text-xs opacity-40 uppercase tracking-widest">
              © 2026 Sarthak Kesherwani
            </span>
            <button 
              onClick={scrollToTop}
              className="p-3 bg-[#D7E2EA]/5 hover:bg-[#D7E2EA]/10 rounded-full border border-[#D7E2EA]/10 text-[#D7E2EA] transition-all hover:-translate-y-1"
              aria-label="Scroll to top"
            >
              <ArrowUp size={20} />
            </button>
          </FadeIn>
        </div>

      </div>
    </footer>
  );
}
