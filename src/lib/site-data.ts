export type Service = {
  slug: string;
  title: string;
  shortTitle: string;
  eyebrow: string;
  summary: string;
  description: string;
  image: string;
  tags: string[];
  conditions: string[];
  benefits: string[];
  treatments: string[];
  recovery: string;
  faqs: { question: string; answer: string }[];
};

export const services: Service[] = [
  {
    slug: "joint-replacement",
    title: "Joint Replacement Surgery",
    shortTitle: "Joint Replacement",
    eyebrow: "Move comfortably again",
    summary:
      "Modern knee, hip and shoulder replacement focused on pain relief, stability and a confident return to everyday life.",
    description:
      "Joint replacement may be considered when arthritis or joint damage causes persistent pain and limits daily activities despite medicines, physiotherapy and lifestyle changes. Dr. Manu Gautam uses careful pre-operative planning and contemporary surgical techniques to create a treatment plan around each patient’s anatomy, health and mobility goals.",
    image:
      "https://images.pexels.com/photos/11198237/pexels-photo-11198237.jpeg?cs=srgb&dl=pexels-carloscruz-artegrafia-172084181-11198237.jpg&fm=jpg",
    tags: ["Knee", "Hip", "Shoulder", "Patient-specific planning"],
    conditions: [
      "Advanced osteoarthritis",
      "Rheumatoid arthritis",
      "Avascular necrosis",
      "Post-traumatic joint damage",
      "Persistent pain and stiffness",
      "Reduced walking and daily function",
    ],
    benefits: [
      "Meaningful reduction in joint pain",
      "Improved movement and stability",
      "A structured, guided recovery plan",
      "Modern implants selected for individual needs",
    ],
    treatments: [
      "Total and partial knee replacement",
      "Hip replacement",
      "Shoulder replacement",
      "Revision joint replacement",
      "Pre-surgery assessment and optimisation",
      "Post-operative rehabilitation guidance",
    ],
    recovery:
      "Recovery varies by procedure and general health. Mobilisation commonly begins soon after surgery under supervision, followed by a progressive physiotherapy programme. Your individual milestones, precautions and return-to-activity plan are explained before discharge.",
    faqs: [
      {
        question: "When is joint replacement usually considered?",
        answer:
          "It may be considered when severe joint pain, stiffness or loss of function continues despite appropriate non-surgical treatment. A clinical examination and imaging help determine whether surgery is suitable.",
      },
      {
        question: "How long does a joint replacement last?",
        answer:
          "Implant longevity depends on the joint, implant, activity level, body weight and other factors. Modern implants can function well for many years, but your surgeon will discuss expectations for your specific case.",
      },
      {
        question: "Will I need physiotherapy?",
        answer:
          "Yes. Guided exercises are an important part of rebuilding strength, movement and confidence after joint replacement.",
      },
    ],
  },
  {
    slug: "arthroscopy",
    title: "Arthroscopy & Keyhole Surgery",
    shortTitle: "Arthroscopy",
    eyebrow: "Small incisions, focused treatment",
    summary:
      "Minimally invasive diagnosis and treatment of selected knee and shoulder problems using a tiny camera and specialised instruments.",
    description:
      "Arthroscopy allows the surgeon to inspect and treat the inside of a joint through small incisions. It is commonly used for selected ligament, meniscus, cartilage and shoulder conditions. Not every joint problem needs surgery, so treatment begins with a clear diagnosis and a discussion of both non-surgical and surgical options.",
    image:
      "https://images.pexels.com/photos/30964506/pexels-photo-30964506.jpeg?cs=srgb&dl=pexels-duksi-30964506.jpg&fm=jpg",
    tags: ["Keyhole surgery", "Knee", "Shoulder", "Focused recovery"],
    conditions: [
      "Meniscus tears",
      "ACL and other ligament injuries",
      "Loose bodies in a joint",
      "Cartilage injuries",
      "Rotator cuff tears",
      "Shoulder instability and impingement",
    ],
    benefits: [
      "Smaller incisions than open surgery",
      "Direct visual assessment of the joint",
      "Targeted treatment of damaged tissue",
      "Individual rehabilitation milestones",
    ],
    treatments: [
      "Knee arthroscopy",
      "Meniscus repair or treatment",
      "ACL reconstruction",
      "Cartilage procedures",
      "Shoulder arthroscopy",
      "Rotator cuff and instability procedures",
    ],
    recovery:
      "Recovery depends on what is treated; a simple diagnostic procedure differs greatly from ligament reconstruction or tissue repair. You receive written wound-care, exercise and weight-bearing guidance tailored to the procedure.",
    faqs: [
      {
        question: "Is arthroscopy always the first treatment?",
        answer:
          "No. Many conditions improve with activity changes, medicines, injections or physiotherapy. Arthroscopy is recommended only when the diagnosis, symptoms and expected benefit support it.",
      },
      {
        question: "How large are the incisions?",
        answer:
          "Arthroscopy is performed through small portals that allow a camera and instruments to enter the joint. The number and size vary by procedure.",
      },
      {
        question: "When can I return to work?",
        answer:
          "This depends on the exact procedure and the physical demands of your work. Your consultation includes a personalised estimate and phased return plan.",
      },
    ],
  },
  {
    slug: "sports-injury",
    title: "Sports Injury Treatment",
    shortTitle: "Sports Injury",
    eyebrow: "Return stronger and safer",
    summary:
      "Evidence-led care for ligament, tendon and cartilage injuries—from diagnosis and rehabilitation to surgery when needed.",
    description:
      "Sports injuries can affect competitive athletes and anyone who enjoys an active lifestyle. Care focuses on identifying the injured structure, understanding your activity goals and choosing the least invasive effective approach. The plan may include rehabilitation, bracing, medication, guided return to sport or surgery for selected injuries.",
    image:
      "https://images.pexels.com/photos/20860583/pexels-photo-20860583.jpeg?cs=srgb&dl=pexels-funkcines-terapijos-centras-927573878-20860583.jpg&fm=jpg",
    tags: ["ACL", "Meniscus", "Shoulder", "Return to sport"],
    conditions: [
      "ACL and ligament injuries",
      "Meniscus tears",
      "Ankle sprains and instability",
      "Rotator cuff injuries",
      "Tendon pain and tears",
      "Overuse and training-related pain",
    ],
    benefits: [
      "Diagnosis based on sport and movement demands",
      "Conservative treatment whenever appropriate",
      "Strength and movement-focused rehabilitation",
      "Criteria-based return-to-sport guidance",
    ],
    treatments: [
      "Clinical and movement assessment",
      "Imaging review",
      "Activity modification and bracing",
      "Physiotherapy coordination",
      "Arthroscopic repair or reconstruction",
      "Injury prevention guidance",
    ],
    recovery:
      "A safe return is based on healing, strength, control and sport-specific testing rather than time alone. Your plan progresses through pain control, movement, strength, agility and a gradual return to practice and competition.",
    faqs: [
      {
        question: "Does every ACL injury need surgery?",
        answer:
          "No. The decision depends on instability, associated injuries, age, activity goals and response to rehabilitation. Both operative and non-operative pathways are discussed.",
      },
      {
        question: "Should I stop all activity after an injury?",
        answer:
          "Not always. Relative rest and safe alternative activity may be useful, but the right approach depends on the injury. Seek assessment for severe pain, swelling, deformity or inability to bear weight.",
      },
      {
        question: "How is return to sport decided?",
        answer:
          "The decision considers symptoms, range of motion, strength, movement quality, confidence and sport-specific demands.",
      },
    ],
  },
  {
    slug: "spine-back-care",
    title: "Spine, Neck & Back Care",
    shortTitle: "Spine & Back Care",
    eyebrow: "Understand the cause of your pain",
    summary:
      "Structured assessment and conservative-first care for common back, neck and nerve-related symptoms.",
    description:
      "Back and neck pain can arise from muscles, joints, discs, nerves or lifestyle factors. Most episodes can be managed without surgery. Care starts with listening to your symptoms, checking movement and nerve function, and using imaging only when it can guide treatment. Red-flag symptoms are identified promptly and referred for appropriate specialist care.",
    image:
      "https://images.pexels.com/photos/4506110/pexels-photo-4506110.jpeg?cs=srgb&dl=pexels-karola-g-4506110.jpg&fm=jpg",
    tags: ["Back pain", "Neck pain", "Disc symptoms", "Non-surgical care"],
    conditions: [
      "Mechanical lower back pain",
      "Neck pain and stiffness",
      "Disc-related pain",
      "Sciatica and nerve irritation",
      "Posture and work-related symptoms",
      "Age-related spinal changes",
    ],
    benefits: [
      "Conservative-first treatment approach",
      "Clear explanation of findings",
      "Focus on movement and self-management",
      "Timely referral when specialist spine care is needed",
    ],
    treatments: [
      "Clinical and neurological assessment",
      "Medication guidance",
      "Physiotherapy and exercise planning",
      "Workplace and activity modification",
      "Imaging review when indicated",
      "Specialist referral for complex cases",
    ],
    recovery:
      "Many common back and neck conditions improve gradually with appropriate movement, exercise and symptom control. The plan focuses on restoring function while monitoring for symptoms that require further investigation.",
    faqs: [
      {
        question: "Do I always need an MRI for back pain?",
        answer:
          "No. Imaging is not routinely needed for every episode. It is considered when examination findings, persistent symptoms or warning signs suggest it will affect treatment.",
      },
      {
        question: "Is bed rest recommended?",
        answer:
          "Prolonged bed rest is generally not helpful for common mechanical back pain. Appropriate, gradual activity is often encouraged, depending on symptoms and diagnosis.",
      },
      {
        question: "When should back pain be assessed urgently?",
        answer:
          "Seek urgent medical care for new bladder or bowel problems, numbness around the groin, significant weakness, major trauma, fever, unexplained weight loss or rapidly worsening symptoms.",
      },
    ],
  },
  {
    slug: "trauma-fracture-care",
    title: "Trauma & Fracture Care",
    shortTitle: "Trauma & Fracture",
    eyebrow: "Timely care for safe healing",
    summary:
      "Assessment and management of simple and complex fractures with an emphasis on alignment, stability and functional recovery.",
    description:
      "Fracture care begins with prompt assessment of the injury, skin, circulation and nerve function. X-rays or other imaging help define the pattern. Treatment may involve a splint or cast, reduction, or surgical fixation depending on alignment, stability, soft-tissue injury and patient needs.",
    image:
      "https://images.pexels.com/photos/4497804/pexels-photo-4497804.jpeg?cs=srgb&dl=pexels-vika-glitter-392079-4497804.jpg&fm=jpg",
    tags: ["Fractures", "Fixation", "Follow-up", "Rehabilitation"],
    conditions: [
      "Upper and lower limb fractures",
      "Joint-adjacent fractures",
      "Sports and fall-related injuries",
      "Complex and displaced fractures",
      "Delayed healing",
      "Post-traumatic stiffness",
    ],
    benefits: [
      "Prompt assessment and stabilisation",
      "Treatment matched to fracture pattern",
      "Monitoring of alignment and healing",
      "Rehabilitation focused on useful function",
    ],
    treatments: [
      "Splinting and casting",
      "Closed reduction",
      "Internal or external fixation",
      "Complex fracture surgery",
      "Follow-up imaging",
      "Post-fracture mobility and strength guidance",
    ],
    recovery:
      "Bone healing takes time and varies by location, injury severity, age and health. Follow-up checks alignment and healing while activity and rehabilitation progress safely. Smoking cessation, nutrition and following weight-bearing advice can support recovery.",
    faqs: [
      {
        question: "Does every fracture require surgery?",
        answer:
          "No. Stable, well-aligned fractures can often be treated with a splint, cast or brace. Surgery may be advised for unstable, displaced, open or joint-involving fractures.",
      },
      {
        question: "What should I do immediately after an injury?",
        answer:
          "Avoid putting weight on a severely injured limb, support it in a comfortable position and seek medical assessment. Go to emergency care for deformity, open wounds, numbness, a cold limb or severe uncontrolled pain.",
      },
      {
        question: "Why are follow-up X-rays needed?",
        answer:
          "They help confirm that alignment is maintained and healing is progressing as expected, particularly during the early stages.",
      },
    ],
  },
  {
    slug: "robotic-knee-replacement",
    title: "Robotic Knee Replacement",
    shortTitle: "Robotic Knee Replacement",
    eyebrow: "Technology-guided surgical planning",
    summary:
      "Robot-assisted planning and bone preparation designed to support accurate implant positioning for suitable knee replacement patients.",
    description:
      "Robotic assistance gives the surgeon additional planning data and guidance during selected knee replacement procedures. The surgeon remains in control throughout. Suitability depends on the diagnosis, anatomy, health and the technology available at the treating hospital; a consultation clarifies whether robotic or conventional surgery is appropriate.",
    image:
      "https://images.pexels.com/photos/8439063/pexels-photo-8439063.jpeg?cs=srgb&dl=pexels-pavel-danilyuk-8439063.jpg&fm=jpg",
    tags: ["Planning", "Precision", "Surgeon controlled", "Knee arthritis"],
    conditions: [
      "Advanced knee osteoarthritis",
      "Persistent pain despite non-surgical care",
      "Knee stiffness and reduced walking",
      "Varus or valgus deformity",
      "Selected partial knee disease",
      "Reduced quality of life due to knee pain",
    ],
    benefits: [
      "Detailed patient-specific planning",
      "Intra-operative guidance for bone preparation",
      "Objective alignment and balance information",
      "Same structured rehabilitation principles as modern knee replacement",
    ],
    treatments: [
      "Clinical and X-ray assessment",
      "Patient-specific surgical planning",
      "Robot-assisted total knee replacement",
      "Selected partial knee replacement",
      "Pain-control and mobilisation pathway",
      "Post-operative rehabilitation guidance",
    ],
    recovery:
      "Robotic assistance changes how the operation is planned and guided, but recovery still depends on health, muscle strength, pain control and rehabilitation. Mobilisation and exercises begin under supervision, with goals adjusted to your progress.",
    faqs: [
      {
        question: "Does a robot perform the surgery by itself?",
        answer:
          "No. The surgeon plans and performs the operation and remains in control. The system provides data and guidance within the surgical plan.",
      },
      {
        question: "Is robotic replacement suitable for everyone?",
        answer:
          "Not necessarily. Suitability depends on your knee condition, anatomy, medical health and the system available. Conventional knee replacement remains an effective option for many patients.",
      },
      {
        question: "Does robotic surgery guarantee a better result?",
        answer:
          "No procedure can guarantee an outcome. Technology may support planning and accuracy, while the result also depends on diagnosis, surgical judgement, health, rehabilitation and other individual factors.",
      },
    ],
  },
];

export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}
