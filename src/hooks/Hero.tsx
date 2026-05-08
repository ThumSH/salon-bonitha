import { FadeIn } from './FadeIn';

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-stone-50 pt-20">
      {/* Background Placeholder - Replace with Next.js Image later */}
      <div className="absolute inset-0 z-0 opacity-40">
        <div className="w-full h-full bg-stone-200" />
      </div>

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <FadeIn delay={0.1} direction="up">
          <h1 className="text-5xl md:text-7xl font-serif tracking-tight mb-6 text-stone-900">
            Discover Your True Beauty
          </h1>
        </FadeIn>
        
        <FadeIn delay={0.3} direction="up">
          <p className="text-lg md:text-xl text-stone-600 mb-8 max-w-2xl mx-auto">
            Experience premium hair, nail, and skin treatments tailored just for you in a relaxing, luxurious atmosphere.
          </p>
        </FadeIn>
        
        <FadeIn delay={0.5} direction="up">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="w-full sm:w-auto px-8 py-4 bg-black text-white rounded-full hover:bg-stone-800 transition-colors">
              View Services
            </button>
            <button className="w-full sm:w-auto px-8 py-4 bg-transparent border border-black text-black rounded-full hover:bg-black/5 transition-colors">
              Meet Our Team
            </button>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}