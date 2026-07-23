"use client";

const testimonials = [
  {
    name: "Rajesh Kumar",
    location: "Ghaziabad",
    rating: 5,
    text: "Dr. Gautam performed my knee replacement surgery with robotic assistance. The precision was incredible, and I was walking within 2 days. Best decision I ever made!",
    procedure: "Robotic Knee Replacement",
    initials: "RK",
  },
  {
    name: "Priya Sharma",
    location: "Noida",
    rating: 5,
    text: "After my ACL tear, I was worried about my sports career. Dr. Gautam not only fixed my knee but guided me through rehabilitation. I'm back on the field stronger than before!",
    procedure: "ACL Reconstruction",
    initials: "PS",
  },
  {
    name: "Amit Verma",
    location: "Indirapuram",
    rating: 5,
    text: "Suffered from chronic back pain for years. Dr. Gautam's diagnosis was spot-on and the treatment plan worked wonders. His patience and expertise are truly remarkable.",
    procedure: "Spine Treatment",
    initials: "AV",
  },
  {
    name: "Sunita Devi",
    location: "Vaishali",
    rating: 5,
    text: "My hip replacement surgery was smooth and recovery was faster than expected. Dr. Gautam's compassionate approach made the entire journey comfortable. Highly recommended!",
    procedure: "Hip Replacement",
    initials: "SD",
  },
  {
    name: "Mohit Gupta",
    location: "Raj Nagar",
    rating: 5,
    text: "Got my meniscus tear treated through arthroscopy. The keyhole surgery was amazing — minimal pain, tiny scar, and I was back to work in a week. Excellent doctor!",
    procedure: "Arthroscopy",
    initials: "MG",
  },
  {
    name: "Kavita Singh",
    location: "Crossings Republik",
    rating: 5,
    text: "Dr. Gautam treated my mother's complex fracture with utmost care. The surgical outcome was perfect and the follow-up care was exceptional. A truly dedicated surgeon.",
    procedure: "Fracture Fixation",
    initials: "KS",
  },
];

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="py-24 bg-gradient-to-b from-slate-50 to-white relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="inline-block text-sm font-semibold text-secondary uppercase tracking-widest mb-3">
            Patient Stories
          </span>
          <h2 className="text-[clamp(2rem,4vw,3rem)] font-[family-name:var(--font-heading)] font-bold text-slate-900">
            What Our{" "}
            <span className="text-gradient">Patients Say</span>
          </h2>
          <p className="mt-4 text-lg text-slate-500 max-w-2xl mx-auto">
            Real stories from patients whose lives were transformed through expert
            orthopedic care.
          </p>
        </div>

        {/* Testimonials grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="group bg-white rounded-2xl p-7 shadow-sm hover:shadow-xl hover:shadow-primary/5 border border-slate-100 hover:border-primary/20 transition-all duration-500 relative"
            >
              {/* Quote icon */}
              <div className="absolute top-6 right-6 text-primary/10 group-hover:text-primary/20 transition-colors">
                <svg
                  className="w-10 h-10"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10H14.017zM0 21v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151C7.563 6.068 6 8.789 6 11h4v10H0z" />
                </svg>
              </div>

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(t.rating)].map((_, i) => (
                  <svg
                    key={i}
                    className="w-4 h-4 text-amber-400"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              {/* Text */}
              <p className="text-sm text-slate-600 leading-relaxed mb-5">
                &ldquo;{t.text}&rdquo;
              </p>

              {/* Procedure tag */}
              <div className="mb-4">
                <span className="text-xs font-medium text-secondary bg-secondary/10 px-3 py-1 rounded-full">
                  {t.procedure}
                </span>
              </div>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white text-sm font-bold">
                  {t.initials}
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-900">
                    {t.name}
                  </p>
                  <p className="text-xs text-slate-500">{t.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
