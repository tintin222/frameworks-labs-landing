import { ArrowRight, TrendingUp, Zap, Shield, Eye, Rocket } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-20 bg-[#E0E7FF]/30">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Column - Main Value Prop */}
          <div className="lg:col-span-4 bg-white rounded-3xl p-8 card-shadow">
            <div className="badge badge-primary mb-6">
              <TrendingUp className="w-4 h-4" />
              About us
            </div>
            <h2 className="text-2xl md:text-3xl font-bold leading-tight mb-4">
              We are an <span className="text-[#A3E635]">AI-native</span> product studio that ships enterprise-grade software fast.
            </h2>
            <p className="text-[#6B7280] mb-6">
              We validate with live demos early and harden to production with rigorous engineering and LLM reliability testing.
            </p>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 border border-gray-200 rounded-full hover:bg-gray-50 transition-colors font-medium"
            >
              Get in touch
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          {/* Middle Column */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            {/* Demo-First Design Card */}
            <div className="bg-white rounded-3xl p-6 card-shadow flex-1">
              <div className="w-10 h-10 bg-[#A3E635]/20 rounded-xl flex items-center justify-center mb-4">
                <Rocket className="w-5 h-5 text-[#A3E635]" />
              </div>
              <h3 className="text-xl font-bold mb-3">Demo-First Design</h3>
              <p className="text-[#6B7280] text-sm mb-4">
                Stakeholders test a working demo with synthetic data in week 1-2. Specs evolve from real usage, not assumptions.
              </p>
              {/* Visual Element */}
              <div className="bg-[#FAF9F6] rounded-2xl p-4">
                <p className="text-sm font-medium mb-3 text-[#6B7280]">Our Development Lifecycle</p>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 bg-[#A3E635] rounded-full text-xs flex items-center justify-center font-bold text-white">1</span>
                    <span>Analysis & Requirements</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 bg-[#A3E635] rounded-full text-xs flex items-center justify-center font-bold text-white">2</span>
                    <span>Design (Demo-First)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 bg-[#A3E635] rounded-full text-xs flex items-center justify-center font-bold text-white">3</span>
                    <span>Development & Testing</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 bg-[#A3E635] rounded-full text-xs flex items-center justify-center font-bold text-white">4</span>
                    <span>Deploy & Operate</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            {/* Dual QA Card */}
            <div className="bg-[#A3E635]/20 rounded-3xl p-6 card-shadow">
              <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center mb-4">
                <Shield className="w-5 h-5 text-[#A3E635]" />
              </div>
              <h3 className="text-xl font-bold mb-3">Dual QA Approach</h3>
              <p className="text-[#6B7280] text-sm mb-4">
                Classic software QA combined with LLM reliability evaluation. We ensure consistent, safe, and useful AI responses.
              </p>
              {/* Stats Visual */}
              <div className="bg-white rounded-2xl p-4 flex items-center justify-between">
                <div>
                  <p className="text-sm text-[#6B7280]">Reliability Score</p>
                  <p className="text-2xl font-bold text-[#A3E635]">99.2%</p>
                </div>
                <div className="flex items-end gap-1 h-16">
                  <div className="w-3 bg-[#A3E635]/30 rounded-t h-4"></div>
                  <div className="w-3 bg-[#A3E635]/40 rounded-t h-6"></div>
                  <div className="w-3 bg-[#A3E635]/50 rounded-t h-8"></div>
                  <div className="w-3 bg-[#A3E635]/60 rounded-t h-10"></div>
                  <div className="w-3 bg-[#A3E635]/80 rounded-t h-12"></div>
                  <div className="w-3 bg-[#A3E635] rounded-t h-16"></div>
                </div>
              </div>
            </div>

            {/* LLM Context Management Card */}
            <div className="bg-[#A3E635]/20 rounded-3xl p-6 card-shadow">
              <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center mb-4">
                <Eye className="w-5 h-5 text-[#A3E635]" />
              </div>
              <h3 className="text-xl font-bold mb-3">Smart Context</h3>
              <p className="text-[#6B7280] text-sm mb-4">
                Better answers with minimized hallucinations. Privacy by design with lower cost and latency.
              </p>
              {/* Features Visual */}
              <div className="bg-white rounded-2xl p-4">
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="flex items-center gap-1">
                    <Zap className="w-3 h-3 text-[#A3E635]" />
                    <span>Layered Context</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Zap className="w-3 h-3 text-[#A3E635]" />
                    <span>Smart Retrieval</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Zap className="w-3 h-3 text-[#A3E635]" />
                    <span>Tool-First Design</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Zap className="w-3 h-3 text-[#A3E635]" />
                    <span>Guardrails</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
