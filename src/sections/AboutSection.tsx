import FadeIn from '../components/FadeIn';
import AnimatedText from '../components/AnimatedText';
import ContactButton from '../components/ContactButton';

const decorativeImages = [
  {
    src: 'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/moon_icon.11395d36.png',
    alt: 'Moon icon',
    className: 'w-[120px] sm:w-[160px] md:w-[210px] top-[4%] left-[1%] sm:left-[2%] md:left-[4%]',
    fadeProps: { delay: 0.1, x: -80, y: 0, duration: 0.9 },
  },
  {
    src: 'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/p59_1.4659672e.png',
    alt: '3D object',
    className: 'w-[100px] sm:w-[140px] md:w-[180px] bottom-[8%] left-[3%] sm:left-[6%] md:left-[10%]',
    fadeProps: { delay: 0.25, x: -80, y: 0, duration: 0.9 },
  },
  {
    src: 'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/lego_icon-1.703bb594.png',
    alt: 'Lego icon',
    className: 'w-[120px] sm:w-[160px] md:w-[210px] top-[4%] right-[1%] sm:right-[2%] md:right-[4%]',
    fadeProps: { delay: 0.15, x: 80, y: 0, duration: 0.9 },
  },
  {
    src: 'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/Group_134-1.2e04f3ce.png',
    alt: '3D group',
    className: 'w-[130px] sm:w-[170px] md:w-[220px] bottom-[8%] right-[3%] sm:right-[6%] md:right-[10%]',
    fadeProps: { delay: 0.3, x: 80, y: 0, duration: 0.9 },
  },
];

const aboutText = "I am Sarthak Kesherwani, a motivated programmer and designer from Prayagraj, India. Currently studying PCM at Saraswati Vidyamandir (Session 2025–2026), I scored a remarkable 500 marks in my Class 10 Board Exams. I am deeply passionate about UI/UX Design, Web Development, and Software Engineering.";

export default function AboutSection() {
  return (
    <section id="about" className="relative min-h-screen flex items-center justify-center px-5 sm:px-8 md:px-10 py-20 bg-[#0C0C0C]">
      {/* Decorative images */}
      {decorativeImages.map((img, i) => (
        <FadeIn key={i} {...img.fadeProps}>
          <img
            src={img.src}
            alt={img.alt}
            className={`absolute ${img.className} pointer-events-none select-none`}
          />
        </FadeIn>
      ))}

      <div className="flex flex-col items-center max-w-4xl w-full z-10">
        <div className="flex flex-col items-center gap-10 sm:gap-14 md:gap-16">
          <FadeIn delay={0} y={40}>
            <h2
              className="hero-heading font-black uppercase leading-none tracking-tight text-center"
              style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
            >
              About me
            </h2>
          </FadeIn>

          <AnimatedText
            text={aboutText}
            className="text-[#D7E2EA] font-medium text-center leading-relaxed max-w-[700px]"
            style={{ fontSize: 'clamp(1rem, 2vw, 1.4rem)' }}
          />
        </div>

        {/* Education & Info Cards */}
        <FadeIn delay={0.4} y={30} className="w-full mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 text-[#D7E2EA]">
          <div className="bg-[#121212]/80 border border-[#D7E2EA]/10 rounded-[30px] p-6 backdrop-blur-sm">
            <h3 className="text-sm font-semibold uppercase tracking-widest text-[#BBCCD7] mb-3">Education</h3>
            <p className="font-medium text-lg leading-snug">Saraswati Vidyamandir</p>
            <p className="font-light text-sm opacity-70 mt-1">Course: PCM (Session 2025–2026)</p>
            <p className="font-light text-sm text-[#BBCCD7] mt-3">★ Scored 500 marks in Class 10 Board Exams</p>
          </div>

          <div className="bg-[#121212]/80 border border-[#D7E2EA]/10 rounded-[30px] p-6 backdrop-blur-sm">
            <h3 className="text-sm font-semibold uppercase tracking-widest text-[#BBCCD7] mb-3">Career Interests</h3>
            <ul className="space-y-1 font-light text-sm opacity-80">
              <li>✦ UI/UX Design</li>
              <li>✦ Web Development</li>
              <li>✦ Software Development</li>
              <li>✦ Programming</li>
            </ul>
          </div>

          <div className="bg-[#121212]/80 border border-[#D7E2EA]/10 rounded-[30px] p-6 backdrop-blur-sm">
            <h3 className="text-sm font-semibold uppercase tracking-widest text-[#BBCCD7] mb-3">Languages</h3>
            <div className="flex gap-2 flex-wrap mt-2">
              <span className="px-3 py-1 bg-[#D7E2EA]/10 rounded-full text-xs uppercase tracking-wider font-medium">English</span>
              <span className="px-3 py-1 bg-[#D7E2EA]/10 rounded-full text-xs uppercase tracking-wider font-medium">Hindi</span>
            </div>
            <h3 className="text-sm font-semibold uppercase tracking-widest text-[#BBCCD7] mt-6 mb-1">Location</h3>
            <p className="font-light text-sm opacity-70">Prayagraj, Uttar Pradesh, India</p>
          </div>
        </FadeIn>

        <div className="mt-16 sm:mt-20 md:mt-24">
          <ContactButton />
        </div>
      </div>
    </section>
  );
}
