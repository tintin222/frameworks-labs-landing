'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight, Star, Heart } from 'lucide-react';

const testimonials = [
  {
    quote: "Working with Frameworks Labs was the best decision for our digital transformation journey. We saw a significant improvement in our productivity, and customer response times decreased by 200%. Their professional approach and strategic AI solutions took our brand to the top.",
    author: 'James Wilson',
    role: 'CTO, TechFlow Inc.',
    rating: 5,
  },
  {
    quote: "The AI agents implemented by Frameworks Labs transformed our HR department completely. What used to take our team days now happens automatically. The ROI was visible within the first month.",
    author: 'Maria Santos',
    role: 'HR Director, GlobalCorp',
    rating: 5,
  },
  {
    quote: "Frameworks Labs understood our unique needs and delivered custom AI solutions that exceeded our expectations. Our sales team is now 3x more productive with their intelligent lead qualification system.",
    author: 'David Kim',
    role: 'Sales VP, InnovateCo',
    rating: 5,
  },
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const current = testimonials[currentIndex];

  return (
    <section className="py-20 bg-[#FAF9F6]">
      <div className="max-w-4xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold">
            Our clients <Heart className="inline-block w-10 h-10 text-[#F97316] fill-[#F97316] mx-2" /> love us!
          </h2>
          <p className="text-[#6B7280] mt-4">
            Listen to the success stories of our clients with Frameworks Labs.
          </p>
        </div>

        {/* Testimonial Card */}
        <div className="bg-white rounded-3xl p-8 md:p-12 card-shadow-lg text-center">
          <p className="text-lg md:text-xl leading-relaxed mb-8 text-[#1a1a1a]">
            &ldquo;{current.quote}&rdquo;
          </p>

          {/* Rating */}
          <div className="flex justify-center gap-1 mb-4">
            {[...Array(current.rating)].map((_, i) => (
              <Star key={i} className="w-5 h-5 text-[#F97316] fill-[#F97316]" />
            ))}
          </div>

          {/* Author */}
          <div className="mb-8">
            <p className="font-bold text-lg">{current.author}</p>
            <p className="text-[#6B7280] text-sm">{current.role}</p>
          </div>

          {/* Navigation */}
          <div className="flex justify-center gap-4">
            <button
              onClick={prevTestimonial}
              className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-colors"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={nextTestimonial}
              className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-colors"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
