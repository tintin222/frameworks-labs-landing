import { ArrowUpRight, TrendingUp, Brain } from 'lucide-react';
import Image from 'next/image';

export default function Hero() {
  return (
    <section className="relative min-h-screen grid-pattern pt-24 pb-12 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Badge */}
        <div className="flex justify-center mt-12 mb-8">
          <div className="badge badge-dark">
            <TrendingUp className="w-4 h-4" />
            <span>Boost productivity by +300%</span>
          </div>
        </div>

        {/* Main Headline */}
        <div className="text-center max-w-4xl mx-auto mb-8">
          <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
            Lead the <span className="highlight-accent">AI</span> game,
            <br />
            become <span className="inline-flex items-center justify-center w-14 h-14 bg-[#A3E635] rounded-xl mx-2 align-middle"><Brain className="w-8 h-8 text-[#1a1a1a]" /></span> the innovator.
          </h1>
          <p className="text-lg text-[#6B7280] max-w-2xl mx-auto">
            Frameworks Labs brings intelligent AI agents to your business operations,
            automating workflows and transforming how your teams work.
          </p>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <a href="#services" className="btn-secondary">
            Our solutions
          </a>
          <a href="#contact" className="btn-primary">
            Let&apos;s connect
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        {/* Hero Illustration - Image */}
        <div className="relative max-w-4xl mx-auto">
          <Image
            src="/hero-illustration.jpeg"
            alt="AI Agent Network - Sales, HR, Finance, Marketing, Legal, IT, Support, Data Science agents connected to central AI brain"
            width={1200}
            height={600}
            className="rounded-3xl shadow-lg"
            priority
          />
        </div>
      </div>
    </section>
  );
}
