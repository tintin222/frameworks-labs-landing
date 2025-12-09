import {
  FileCheck,
  Phone,
  DollarSign,
  Users,
  Megaphone,
  Settings,
  ShoppingCart,
  Beaker,
  ArrowRight
} from 'lucide-react';

const projectCategories = [
  {
    category: 'HR & Recruitment',
    color: 'bg-[#A3E635]',
    icon: Users,
    projects: [
      {
        name: 'AI CV Analyzer',
        description: 'Smart AI-powered recruitment system analyzing and scoring candidate CVs for seamless talent matching.',
      },
      {
        name: 'Virtual Agent Interviewer',
        description: 'AI-powered virtual interviewer conducting automated candidate interviews with comprehensive scoring.',
      },
    ],
  },
  {
    category: 'Finance & Accounting',
    color: 'bg-[#818CF8]',
    icon: DollarSign,
    projects: [
      {
        name: 'AI Invoice OCR System',
        description: 'AI-powered OCR processing any invoice format with automatic backend system matching.',
      },
      {
        name: 'Budget Management System',
        description: 'Intelligent system for forecasting and tracking sales/marketing budgets and revenue performance.',
      },
    ],
  },
  {
    category: 'Sales & Marketing',
    color: 'bg-[#F97316]',
    icon: Megaphone,
    projects: [
      {
        name: 'Sales Proposal Agent',
        description: 'AI-powered agent generating, personalizing, and automating sales proposals and client responses.',
      },
      {
        name: 'Marketing Content Generator',
        description: 'AI content creation system generating on-brand, contextually relevant content across all channels.',
      },
    ],
  },
  {
    category: 'Customer Service',
    color: 'bg-[#06B6D4]',
    icon: Phone,
    projects: [
      {
        name: 'Call Center AI Analyzer',
        description: 'AI-based speech analytics for performance evaluation, sentiment detection, and agent scoring.',
      },
      {
        name: 'Multilingual Help Assistant',
        description: 'Instant answers from knowledge base with citations, supporting any language.',
      },
    ],
  },
  {
    category: 'Compliance & Legal',
    color: 'bg-[#EC4899]',
    icon: FileCheck,
    projects: [
      {
        name: 'Contract Analyzer',
        description: 'AI contract management and clause-checking tool for audit and compliance departments.',
      },
      {
        name: 'Certification Management',
        description: 'Comprehensive compliance management system with automated tracking and renewal alerts.',
      },
    ],
  },
  {
    category: 'Operations',
    color: 'bg-[#8B5CF6]',
    icon: Settings,
    projects: [
      {
        name: 'Quality Control System',
        description: 'AI-based quality tracking and reporting system for operational excellence.',
      },
      {
        name: 'Survey Management & Analyzer',
        description: 'AI-driven survey generator with voice input, speech-to-text, and response scoring.',
      },
    ],
  },
  {
    category: 'Procurement',
    color: 'bg-[#14B8A6]',
    icon: ShoppingCart,
    projects: [
      {
        name: 'Price Validation System',
        description: 'Automated validation comparing and verifying price lists across suppliers and markets.',
      },
      {
        name: 'Supplier Risk Radar',
        description: 'Flags news and events that may affect supply continuity across your vendor network.',
      },
    ],
  },
  {
    category: 'Product & R&D',
    color: 'bg-[#EAB308]',
    icon: Beaker,
    projects: [
      {
        name: 'Deep Research Solution',
        description: 'Advanced AI research platform accessing internet sources and enterprise knowledge bases.',
      },
      {
        name: 'Review Analyzer',
        description: 'AI-powered sentiment and feedback analyzer providing actionable product insights.',
      },
    ],
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-20 bg-[#FAF9F6]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Project Portfolio</h2>
          <p className="text-[#6B7280] max-w-2xl mx-auto">
            Explore our proven AI agent solutions deployed across various business departments.
            Each solution is tailored to specific operational needs and delivers measurable results.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {projectCategories.map((category, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl p-6 card-shadow hover:shadow-lg transition-all group"
            >
              {/* Category Header */}
              <div className="flex items-center gap-3 mb-5">
                <div className={`w-10 h-10 ${category.color} rounded-xl flex items-center justify-center`}>
                  <category.icon className="w-5 h-5 text-white" />
                </div>
                <h3 className="font-bold text-sm">{category.category}</h3>
              </div>

              {/* Projects List */}
              <div className="space-y-4">
                {category.projects.map((project, projectIndex) => (
                  <div key={projectIndex} className="border-l-2 border-gray-100 pl-4 group-hover:border-[#A3E635] transition-colors">
                    <h4 className="font-semibold text-sm mb-1">{project.name}</h4>
                    <p className="text-[#6B7280] text-xs leading-relaxed">
                      {project.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 btn-primary"
          >
            Discuss Your Project
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
