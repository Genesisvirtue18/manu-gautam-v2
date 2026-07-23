export type BlogPost = {
  slug: string;
  title: string;
  summary: string;
  date: string;
  readTime: string;
  category: string;
  coverImage: string;
  author: string;
  content: React.ReactNode;
};

export const blogPosts: BlogPost[] = [
  {
    slug: "understanding-knee-replacement",
    title: "Understanding Knee Replacement Surgery: What You Need to Know",
    summary: "A patient-friendly overview of modern knee replacement — what it involves, what to expect before and after, and how recovery works.",
    date: "2025-08-15",
    readTime: "7 min read",
    category: "Joint Replacement",
    coverImage:
      "https://images.pexels.com/photos/11198237/pexels-photo-11198237.jpeg?cs=srgb&dl=pexels-carloscruz-artegrafia-172084181-11198237.jpg&fm=jpg",
    author: "Dr. Manu Gautam",
    content: (
      <div className="space-y-6">
        <p>Knee replacement is one of the most common orthopaedic procedures worldwide. It is considered when arthritis or joint damage causes persistent pain that does not improve with conservative treatment such as medication, physiotherapy or lifestyle changes.</p>

        <h2>Who may be a candidate?</h2>
        <p>The typical candidate has advanced osteoarthritis, rheumatoid arthritis or post-traumatic joint damage that significantly limits daily activities. The decision is based on symptoms, physical examination, imaging and the patient's overall health — not age alone.</p>

        <h2>The procedure</h2>
        <p>During total knee replacement, the damaged surfaces of the knee joint are removed and replaced with metal and plastic components. Modern implants and techniques have reduced the size of the incision, blood loss and recovery time compared to earlier decades.</p>

        <h2>Recovery at a glance</h2>
        <ul className="list-inside list-disc pl-4">
          <li>Walking with support begins on the day of surgery or the next morning</li>
          <li>Most patients stay in hospital for 2–4 days</li>
          <li>Physiotherapy continues at home and in outpatient visits</li>
          <li>Driving usually resumes after 4–6 weeks</li>
          <li>Full recovery — including strength and endurance — may take 6–12 months</li>
        </ul>

        <div className="rounded-2xl bg-amber-50 border border-amber-200 p-5">
          <p className="text-sm font-semibold text-amber-800">Important note</p>
          <p className="mt-1 text-sm text-amber-700">Individual recovery depends on age, fitness, medical conditions and rehabilitation commitment. Discuss your specific expectations with your surgeon before the procedure.</p>
        </div>
      </div>
    ),
  },
  {
    slug: "arthroscopy-vs-open-surgery",
    title: "Arthroscopy vs Open Surgery: Which Approach Is Right?",
    summary: "An explanation of the keyhole approach to joint surgery, its advantages, limitations and how the surgeon chooses between arthroscopic and open techniques.",
    date: "2025-07-22",
    readTime: "6 min read",
    category: "Arthroscopy",
    coverImage:
      "https://images.pexels.com/photos/30964506/pexels-photo-30964506.jpeg?cs=srgb&dl=pexels-duksi-30964506.jpg&fm=jpg",
    author: "Dr. Manu Gautam",
    content: (
      <div className="space-y-6">
        <p>Arthroscopy uses a small camera and instruments inserted through incisions of only a few millimetres. It has become the standard approach for many knee and shoulder procedures. But it is not a one-size-fits-all solution.</p>

        <h2>Advantages of arthroscopy</h2>
        <ul className="list-inside list-disc pl-4">
          <li>Smaller incisions and less soft-tissue disruption</li>
          <li>Reduced post-operative pain</li>
          <li>Shorter hospital stay</li>
          <li>Earlier mobilisation</li>
          <li>Direct visualisation of the joint interior</li>
        </ul>

        <h2>When open surgery is preferred</h2>
        <p>Complex fractures, certain revisions, large tumours and some infections still require a traditional open approach. The surgeon's priority is the quality and durability of the result, not the size of the incision.</p>

        <h2>What the choice does not change</h2>
        <p>Both approaches follow the same principles of diagnosis, consent, anaesthesia, sterility and post-operative rehabilitation. The decision is driven by the pathology, anatomy and surgeon judgement — not marketing.</p>
      </div>
    ),
  },
  {
    slug: "sports-injuries-younger-patients",
    title: "Sports Injuries in Younger Patients: Diagnosis and Recovery",
    summary: "How common sports injuries in teenagers and young adults are assessed, treated and managed with a focus on safe return to sport.",
    date: "2025-06-18",
    readTime: "8 min read",
    category: "Sports Injury",
    coverImage:
      "https://images.pexels.com/photos/20860583/pexels-photo-20860583.jpeg?cs=srgb&dl=pexels-funkcines-terapijos-centras-927573878-20860583.jpg&fm=jpg",
    author: "Dr. Manu Gautam",
    content: (
      <div className="space-y-6">
        <p>Young athletes represent a unique group — they demand high performance but are still growing. This combination means that assessment, treatment and rehabilitation require careful planning.</p>

        <h2>The most common injuries</h2>
        <p>ACL tears, meniscus injuries, ankle sprains and shoulder dislocations dominate the orthopaedic sports clinic. Overuse injuries — Osgood-Schlatter, Sever's disease, little-leaguer's elbow — are common in adolescents.</p>

        <h2>Conservative first</h2>
        <p>Where safe, rehabilitation is the first line. Many ankle sprains and muscle injuries heal without surgery. When ligament reconstruction is required, the timing, graft choice and rehabilitation programme are tailored to the athlete's age, sport and position.</p>

        <h2>Return to sport</h2>
        <p>The decision is based on strength, range of movement, neuromuscular control, psychological readiness and sport-specific testing — not a calendar date. Returning early increases the risk of re-injury.</p>

        <div className="rounded-2xl bg-primary/5 border border-primary/15 p-5">
          <p className="text-sm font-semibold text-primary">Prevention matters</p>
          <p className="mt-1 text-sm text-slate-600">Warm-up routines, strength training, technique coaching and adequate rest are the most effective strategies to prevent sports injuries in young athletes.</p>
        </div>
      </div>
    ),
  },
  {
    slug: "back-pain-when-to-worry",
    title: "Back Pain: When to Monitor at Home and When to Seek Care",
    summary: "A practical guide to understanding back pain, its common causes, safe self-management and the warning signs that require urgent medical attention.",
    date: "2025-05-30",
    readTime: "6 min read",
    category: "Spine & Back",
    coverImage:
      "https://images.pexels.com/photos/4506110/pexels-photo-4506110.jpeg?cs=srgb&dl=pexels-karola-g-4506110.jpg&fm=jpg",
    author: "Dr. Manu Gautam",
    content: (
      <div className="space-y-6">
        <p>Most back pain is mechanical and improves with time. Understanding what is common and what is serious helps patients avoid unnecessary worry while recognising genuinely concerning symptoms.</p>

        <h2>Common causes</h2>
        <ul className="list-inside list-disc pl-4">
          <li> Muscle strain from lifting, twisting or prolonged sitting</li>
          <li> Age-related disc changes</li>
          <li> Facet joint stiffness</li>
          <li> Nerve irritation from disc bulge or narrowing</li>
        </ul>

        <h2>Red flags — seek urgent care</h2>
        <ul className="list-inside list-disc pl-4">
          <li> New loss of bladder or bowel control</li>
          <li> Numbness around the groin or inner thighs (saddle anaesthesia)</li>
          <li> Progressive leg weakness</li>
          <li> Severe pain after major trauma</li>
          <li> Unexplained weight loss, fever or night pain</li>
        </ul>

        <h2>What you can do</h2>
        <p>Gentle movement, avoiding prolonged bed rest, heat or cold therapy and over-the-counter pain relief are reasonable first steps. If pain does not improve within a few weeks, or it interferes with daily life, seek orthopaedic assessment.</p>
      </div>
    ),
  },
  {
    slug: "fracture-care-what-expect",
    title: "Fracture Care: What to Expect from Assessment to Recovery",
    summary: "How fractures are assessed, treated and monitored — from splinting and casting to surgical fixation and rehabilitation milestones.",
    date: "2025-04-12",
    readTime: "7 min read",
    category: "Fracture Care",
    coverImage:
      "https://images.pexels.com/photos/4497804/pexels-photo-4497804.jpeg?cs=srgb&dl=pexels-vika-glitter-392079-4497804.jpg&fm=jpg",
    author: "Dr. Manu Gautam",
    content: (
      <div className="space-y-6">
        <p>Fracture care follows a clear pathway: assessment, stabilisation, treatment and rehabilitation. The exact approach depends on the bone, fracture pattern, soft-tissue injury and patient factors.</p>

        <h2>Initial assessment</h2>
        <p>The first priority is checking the skin, circulation and nerve function of the injured limb. X-rays define the fracture pattern. CT scans are used for joint and complex fractures.</p>

        <h2>Treatment options</h2>
        <ul className="list-inside list-disc pl-4">
          <li><strong>Non-operative:</strong> Splint, cast or brace for stable, well-aligned fractures</li>
          <li><strong>Reduction:</strong> Manually realigning the bone fragments without opening the skin</li>
          <li><strong>Internal fixation:</strong> Plates, screws or intramedullary nails placed surgically</li>
          <li><strong>External fixation:</strong> Metal pins and a frame used for severe or open fractures</li>
        </ul>

        <h2>Recovery</h2>
        <p>Bone healing takes weeks to months. Follow-up X-rays confirm that alignment is maintained. Physiotherapy restores movement and strength once the bone is stable enough.</p>

        <div className="rounded-2xl bg-slate-50 border border-slate-200 p-5">
          <p className="text-sm font-semibold text-slate-800">Tips for better healing</p>
          <p className="mt-1 text-sm text-slate-600">Do not smoke, maintain a protein-rich diet, follow weight-bearing instructions carefully and keep all follow-up appointments.</p>
        </div>
      </div>
    ),
  },
  {
    slug: "robotic-knee-replacement-explained",
    title: "Robotic Knee Replacement Explained: What It Is and What It Is Not",
    summary: "An honest, patient-focused look at robot-assisted knee surgery — its real benefits, its limitations and how it differs from conventional replacement.",
    date: "2025-03-25",
    readTime: "6 min read",
    category: "Robotic Surgery",
    coverImage:
      "https://images.pexels.com/photos/11198237/pexels-photo-11198237.jpeg?cs=srgb&dl=pexels-carloscruz-artegrafia-172084181-11198237.jpg&fm=jpg",
    author: "Dr. Manu Gautam",
    content: (
      <div className="space-y-6">
        <p>Robotic knee replacement is an evolving area of orthopaedics. The technology provides additional planning data and intra-operative guidance, but the surgeon remains in control throughout.</p>

        <h2>How it works</h2>
        <p>Before surgery, a 3D model of your knee is created from a CT scan. During the operation, the robotic arm provides feedback on bone removal, implant positioning and joint balance within the parameters set by the surgeon.</p>

        <h2>What it is not</h2>
        <ul className="list-inside list-disc pl-4">
          <li>The robot does not perform the surgery independently</li>
          <li>It does not guarantee a better outcome</li>
          <li>It is not suitable for every patient or every hospital</li>
        </ul>

        <h2>When it may help</h2>
        <p>The additional data can be useful in complex deformities, revision cases or when the surgeon wants objective confirmation of alignment and balance. Conventional knee replacement remains an excellent option for many patients.</p>

        <div className="rounded-2xl bg-secondary/5 border border-secondary/15 p-5">
          <p className="text-sm font-semibold text-secondary">The bottom line</p>
          <p className="mt-1 text-sm text-slate-600">Technology supports surgical planning, but the result depends on your condition, surgical judgement, health and rehabilitation. Both robotic and conventional approaches have their place in modern knee replacement.</p>
        </div>
      </div>
    ),
  },
];

export function getPostBySlug(slug: string) {
  return blogPosts.find((post) => post.slug === slug);
}

export const getBlogPost = getPostBySlug;

export const BLOG_CATEGORIES = Array.from(
  new Set(blogPosts.map((post) => post.category))
);

export function formatBlogDate(date: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(new Date(`${date}T00:00:00`));
}
