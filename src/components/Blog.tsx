import { ArrowRight } from 'lucide-react';

const articles = [
  {
    tag: 'Article',
    date: '08 December 2024',
    title: 'How AI agents are revolutionizing business operations in 2024',
    excerpt: 'Discover the transformative power of AI agents and how they are reshaping the way businesses operate.',
  },
  {
    tag: 'Article',
    date: '05 December 2024',
    title: 'AI & Automation: Why They Work Better Together?',
    excerpt: 'Learn why combining AI with traditional automation creates more powerful and effective solutions.',
  },
];

export default function Blog() {
  return (
    <section id="blog" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left - Section Header */}
          <div>
            <div className="badge badge-dark mb-4">
              <span>Blog</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Check-out our
              <br />
              latest AI insights!
            </h2>
            <a
              href="#"
              className="inline-flex items-center gap-2 text-[#1a1a1a] font-medium hover:text-[#6B7280] transition-colors"
            >
              All articles
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          {/* Right - Article Cards */}
          {articles.map((article, index) => (
            <div
              key={index}
              className="bg-[#FAF9F6] rounded-3xl p-8 hover:shadow-lg transition-shadow"
            >
              <div className="flex items-center gap-4 mb-4">
                <span className="badge badge-primary text-sm">{article.tag}</span>
                <span className="text-sm text-[#6B7280]">{article.date}</span>
              </div>
              <h3 className="text-xl font-bold mb-4 leading-tight">
                {article.title}
              </h3>
              <p className="text-[#6B7280] text-sm mb-6">
                {article.excerpt}
              </p>
              <a
                href="#"
                className="inline-flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-full text-sm font-medium hover:bg-white transition-colors"
              >
                Read
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
