"use client";

const qualifications = [
  { degree: "MBBS", institution: "Rajiv Gandhi University of Health Sciences", year: "2008" },
  { degree: "Diploma in Orthopaedics", institution: "Santosh University", year: "2015" },
  { degree: "DNB — Orthopaedics", institution: "National Board of Examinations", year: "2015" },
];

const highlights = [
  {
    icon: "🏥",
    title: "Two Premium Clinics",
    desc: "House of Care, Indirapuram & AVee Hospital, Vaishali",
  },
  {
    icon: "🤖",
    title: "Robotic Surgery",
    desc: "Advanced robotic-assisted knee replacement",
  },
  {
    icon: "🎓",
    title: "Teaching Faculty",
    desc: "Started career at VIMS Bellary in 2003",
  },
  {
    icon: "🤝",
    title: "Patient-First",
    desc: "Personalised care plans for every patient",
  },
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="inline-block text-sm font-semibold text-secondary uppercase tracking-widest mb-3">
            About the Doctor
          </span>
          <h2 className="text-[clamp(2rem,4vw,3rem)] font-[family-name:var(--font-heading)] font-bold text-slate-900">
            Meet{" "}
            <span className="text-gradient">Dr. Manu Gautam</span>
          </h2>
          <p className="mt-4 text-lg text-slate-500 max-w-2xl mx-auto">
            A dedicated orthopedic surgeon committed to restoring mobility and
            improving quality of life through advanced surgical techniques.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://lh3.googleusercontent.com/gps-cs-s/AHRPTWlANLh42L6KR9Zk1Km5oGJ4KRiJFJWu5un0SCA1HrP-pRYpYbx1A_gwMoI60TpzbX4jFI7-yLY60r2dQ1k0Uq4oc2pLr9TcBdCe0LqAvS7NJX21qrguFB1ZkpJCXdDNOCCrrxw2eSZJp5sq=s1360-w1360-h1020-rw"
                alt="Dr. Manu Gautam consulting with patient"
                className="w-full h-auto object-cover aspect-[4/3]"
              />
            </div>
            {/* Experience badge */}
            <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl p-5 shadow-xl border border-slate-100">
              <p className="text-4xl font-bold text-gradient font-[family-name:var(--font-heading)]">
                18+
              </p>
              <p className="text-sm text-slate-500 font-medium">
                Years of Excellence
              </p>
            </div>
          </div>

          {/* Content */}
          <div className="space-y-8">
            <p className="text-slate-600 leading-relaxed">
              Dr. Manu Gautam is a highly skilled orthopedic surgeon with extensive
              experience spanning over 18 years. He holds an MBBS degree from
              Rajiv Gandhi University of Health Sciences, a Diploma in Orthopaedics
              from Santosh University, and a DNB in Orthopaedic Surgery from the
              National Board of Examinations.
            </p>

            <p className="text-slate-600 leading-relaxed">
              He began his medical career in 2003 at the Government Faculty of
              Medicine in Bellary (VIMS), where he contributed significantly to
              patient care, education, and research. His special interest lies in
              robotic knee replacement surgeries, utilizing cutting-edge technology
              for precise and customized treatment.
            </p>

            {/* Qualifications */}
            <div className="space-y-3">
              <h3 className="text-lg font-semibold text-slate-900">
                Qualifications
              </h3>
              <div className="space-y-2">
                {qualifications.map((q) => (
                  <div
                    key={q.degree}
                    className="flex items-center gap-3 bg-slate-50 rounded-xl p-3"
                  >
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                      <svg
                        className="w-5 h-5 text-primary"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M12 14l9-5-9-5-9 5 9 5z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"
                        />
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-900">
                        {q.degree}
                      </p>
                      <p className="text-xs text-slate-500">
                        {q.institution} • {q.year}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Highlights grid */}
            <div className="grid grid-cols-2 gap-3">
              {highlights.map((h) => (
                <div
                  key={h.title}
                  className="bg-slate-50 rounded-xl p-4 hover:bg-primary/5 transition-colors"
                >
                  <span className="text-2xl">{h.icon}</span>
                  <p className="text-sm font-semibold text-slate-900 mt-2">
                    {h.title}
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">{h.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
