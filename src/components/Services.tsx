import {
  MessageSquare,
  Calculator,
  Table,
  Layers,
  BookOpen,
  Lightbulb,
  Globe,
  TrendingUp
} from 'lucide-react';

const services = [
  {
    icon: MessageSquare,
    title: 'Conversational AI Agent',
    description: 'Chat/voice assistant that reads & writes business data - orders, tickets, inventory with full audit trails.',
  },
  {
    icon: Calculator,
    title: 'Tabular Q&A & Pricing',
    description: 'Natural language queries translated to SQL for price lookups, scenario simulation, and instant quotes.',
  },
  {
    icon: Table,
    title: 'Excel Replacement',
    description: 'Replace sprawling spreadsheets with auditable multi-user apps. CRUD, validations, approvals, dashboards.',
  },
  {
    icon: Layers,
    title: 'Smart UX for Legacy ERP/CRM',
    description: 'Modern command palette on top of SAP, Oracle, MS Dynamics, HubSpot, or Salesforce systems.',
  },
  {
    icon: BookOpen,
    title: 'Enterprise Knowledge Base',
    description: 'Unified KB with RAG search and proactive notifications for SLAs, renewals, and risk alerts.',
  },
  {
    icon: Lightbulb,
    title: 'Unstructured to Structured',
    description: 'Transform narratives into tags, scores, and entities for BI and operations insights.',
  },
  {
    icon: Globe,
    title: 'Web Scraping & Enrichment',
    description: 'Fetch market data, compare to internal catalog, flag anomalies and opportunities automatically.',
  },
  {
    icon: TrendingUp,
    title: 'Custom AI Solutions',
    description: 'Tailored AI agent architectures built for your specific business processes and workflows.',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 bg-[#FAF9F6] relative overflow-hidden">
      {/* Decorative background pattern */}
      <div className="absolute inset-0 opacity-30">
        <svg className="w-full h-full" viewBox="0 0 800 600" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Curved arrows and shapes */}
          <path d="M100 100 Q 200 50, 300 100" stroke="#D1D5DB" strokeWidth="2" fill="none" />
          <path d="M600 80 Q 700 30, 750 100" stroke="#D1D5DB" strokeWidth="2" fill="none" />
          <circle cx="150" cy="500" r="20" stroke="#D1D5DB" strokeWidth="2" fill="none" />
          <circle cx="700" cy="450" r="15" stroke="#D1D5DB" strokeWidth="2" fill="none" />
          <path d="M50 300 L 80 270" stroke="#D1D5DB" strokeWidth="2" />
          <path d="M60 300 L 90 270" stroke="#D1D5DB" strokeWidth="2" />
          <path d="M720 200 L 750 170" stroke="#D1D5DB" strokeWidth="2" />
          <path d="M730 200 L 760 170" stroke="#D1D5DB" strokeWidth="2" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 badge badge-dark mb-6">
            <TrendingUp className="w-4 h-4" />
            Reference Architectures
          </div>
          <h2 className="text-4xl md:text-5xl font-bold">
            Proven AI Agent
            <br />
            Patterns & Solutions
          </h2>
          <p className="text-[#6B7280] mt-4 max-w-2xl mx-auto">
            Battle-tested architectures built with enterprise-grade reliability, guardrails, and observability from day one.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10">
          {services.map((service, index) => (
            <div key={index} className="group">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-[#A3E635]/20 transition-colors">
                  <service.icon className="w-6 h-6 text-[#6B7280] group-hover:text-[#1a1a1a] transition-colors" />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-2">{service.title}</h3>
                  <p className="text-[#6B7280] text-sm leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Tech Stack Badges */}
        <div className="mt-16 text-center">
          <p className="text-sm text-[#6B7280] mb-4">Built with modern, reliable tech stack</p>
          <div className="flex flex-wrap justify-center gap-3">
            {['TypeScript', 'Python', 'Next.js', 'PostgreSQL', 'pgvector', 'OpenAI', 'DSPy', 'Redis'].map((tech) => (
              <span
                key={tech}
                className="px-4 py-2 bg-white rounded-full text-sm font-medium text-[#6B7280] border border-gray-200"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
