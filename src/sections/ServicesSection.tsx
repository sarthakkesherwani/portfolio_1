import FadeIn from '../components/FadeIn';

const services = [
  {
    num: '01',
    name: 'Python',
    desc: 'Writing clean, high-performance logic, data processing pipelines, core algorithms, and back-end integration modules.',
  },
  {
    num: '02',
    name: 'JavaScript',
    desc: 'Creating dynamic and interactive front-end web applications, state management architectures, and state-of-the-art UI modules.',
  },
  {
    num: '03',
    name: 'C++',
    desc: 'Implementing object-oriented design structures, memory management strategies, algorithmic complexity optimizations, and robust codebases.',
  },
  {
    num: '04',
    name: 'HTML & CSS',
    desc: 'Crafting responsive, standards-compliant document structures and fluid, premium visual interfaces using custom layouts and styling.',
  },
  {
    num: '05',
    name: 'Java',
    desc: 'Structuring modular and platform-independent object-oriented solutions, working with complex packages and application foundations.',
  },
];

export default function ServicesSection() {
  return (
    <section id="skills" className="bg-[#FFFFFF] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32">
      <FadeIn delay={0} y={40}>
        <h2
          className="text-[#0C0C0C] font-black uppercase text-center mb-16 sm:mb-20 md:mb-28"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          Skills
        </h2>
      </FadeIn>

      <div className="max-w-5xl mx-auto">
        {services.map((s, i) => (
          <FadeIn key={s.num} delay={i * 0.1} y={30}>
            <div
              className="flex items-start gap-6 sm:gap-8 md:gap-12 py-8 sm:py-10 md:py-12"
              style={{ borderBottom: '1px solid rgba(12, 12, 12, 0.15)' }}
            >
              <span
                className="font-black text-[#0C0C0C] leading-none shrink-0"
                style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}
              >
                {s.num}
              </span>
              <div className="flex flex-col gap-2 pt-2 sm:pt-4 md:pt-6">
                <h3
                  className="font-medium uppercase text-[#0C0C0C]"
                  style={{ fontSize: 'clamp(1rem, 2.2vw, 2.1rem)' }}
                >
                  {s.name}
                </h3>
                <p
                  className="font-light leading-relaxed max-w-2xl text-[#0C0C0C] opacity-60"
                  style={{ fontSize: 'clamp(0.85rem, 1.6vw, 1.25rem)' }}
                >
                  {s.desc}
                </p>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
