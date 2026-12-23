/* AaRr Global Educare — single source of approved content (browser + Node) */
(function (root, factory) {
  var data = {
    brand: 'AaRr Global Educare',
    legal: 'AaRr Global Educare',
    founded: '2020',
    city: 'Kolkata, India',
    tagline: 'Wheel of Relationships',
    tagline2: 'Bringing Global Academic Excellence to Your Doorstep.',
    hero: {
      eyebrow: 'Personalized online tutoring',
      headline: 'Global Learning. Personal Attention. Endless Possibilities.',
      support: 'Personalized one-to-one online tutoring for Cambridge, IGCSE, IB and A Levels, with academic guidance tailored to each student\'s individual learning needs.',
      description:
        'Personalized one-to-one online tutoring for Cambridge, IGCSE, IB and A Levels, with academic guidance tailored to each student\'s individual learning needs.',
      rotate: ['One-to-One Learning', 'Cambridge', 'IB Programmes', 'IGCSE & A Levels', 'Concept Clarity', 'Global Access'],
      primaryCta: 'Book a Complimentary Consultation',
      secondaryCta: 'Explore Our Programs'
    },
    /* Client-supplied homepage hero video, copied without recompression. */
    heroVideo: '/__brand/video/aarr-home-whatsapp.mp4',
    contact: {
      phone: '+919830419916',
      phoneDisplay: '+91 98304 19916',
      email: 'educare.aarrglobal@gmail.com',
      whatsapp:
        'https://wa.me/919830419916?text=Hello%20AaRr%20Global%20Educare%2C%20I%27d%20like%20to%20book%20a%20complimentary%20consultation.',
      hours: 'Online classes scheduled around each learner\u2019s school timetable and family routine'
    },
    facts: {
      model: 'Premium personalised online tutoring',
      format: 'Interactive one-to-one online classes',
      grades: 'Grades 3–12',
      tutors: '50+ tutors',
      countries: ['India', 'Singapore', 'Japan', 'UAE', 'USA', 'Canada', 'South Africa'],
      approach:
        'Every learning plan is tailored to the student\u2019s curriculum, pace and personal goals, delivered virtually at the student\u2019s desk.'
    },
    /* Single source of truth for geographical reach information (homepage +
       FAQ + any other reach statements). */
    reach: {
      regions: ['Pan India', 'The Americas', 'East and Southeast Asia', 'GCC Countries', 'and more']
    },
    nav: [
      { label: 'Home', href: '/' },
      { label: 'About Us', href: '/about-us/' },
      {
        label: 'Subjects',
        href: '/subjects/',
        drop: [
          {
            title: '',
            links: [
              ['MATHEMATICS', '/subjects/#mathematics'],
              ['SCIENCE SUBJECTS', '/subjects/#science-subjects'],
              ['ENGLISH', '/subjects/#english'],
              ['ICT & COMPUTER SCIENCE', '/subjects/#technology-computing'],
              ['ECONOMICS', '/subjects/#economics'],
              ['BUSINESS STUDIES', '/subjects/#business'],
              ['FOREIGN LANGUAGES', '/subjects/#foreign-language-learning']
            ]
          }
        ]
      },
      { label: 'Our Faculty', href: '/faculty/' },
      { label: 'Testimonial', href: '/testimonial/' },
      { label: 'FAQs', href: '/faqs/' },
      { label: 'Contact Us', href: '/contact-us/' }
    ],
    curricula: {
      cambridge: [
        ['cambridge-primary', 'Cambridge Primary', 'A strong foundation in literacy, numeracy and enquiry for younger learners.'],
        ['cambridge-lower-secondary', 'Cambridge Lower Secondary', 'Bridging years that build subject depth and independent study habits.'],
        ['cambridge-igcse', 'Cambridge IGCSE', 'Internationally recognised qualifications with a broad subject choice.'],
        ['cambridge-as', 'Cambridge International AS Level', 'First half of the advanced pathway, with focused subject specialisation.'],
        ['cambridge-a-level', 'Cambridge International A Level', 'In-depth preparation for university admissions and independent thinking.']
      ],
      ib: [
        ['ib-pyp', 'IB Primary Years Programme (PYP)', 'Concept-driven learning that nurtures curiosity in young students.'],
        ['ib-myp', 'IB Middle Years Programme (MYP)', 'Interdisciplinary study that connects academics with the real world.'],
        ['ibdp', 'IB Diploma Programme (IBDP)', 'Rigorous two-year preparation for university and beyond.'],
        ['ibdp-core', 'IBDP Core — Extended Essay & TOK', 'Mentored guidance for the two core components of the IBDP.']
      ],
      boards: [
        ['IB', 'International Baccalaureate programmes — PYP, MYP and IBDP including SL and HL subjects.'],
        ['Cambridge', 'Cambridge Primary through Lower Secondary, IGCSE, AS and A Level.'],
        ['IGCSE', 'Core and Extended IGCSE Mathematics (0580), English (0500/8021) and more.'],
        ['A Levels', 'Cambridge (9709, 9231) A Level preparation with past-paper mastery.']
      ].map(function (b) { return b; }),
      boardsList: [
        ['IB', 'International Baccalaureate programmes — PYP, MYP and IBDP including SL and HL subjects.'],
        ['Cambridge', 'Cambridge Primary through Lower Secondary, IGCSE, AS and A Level.'],
        ['IGCSE', 'Core and Extended IGCSE subjects including Mathematics (0580) and English (0500/8021).'],
        ['A Levels', 'Cambridge A Level preparation with past-paper mastery.']
      ]
    },
    subjects: [
      ['english', 'English Language & Literature', 'Reading, writing, analysis and exam technique — from primary literacy to IGCSE and IBDP essays. Documented coverage includes Cambridge English 0500 and 8021 (First Language English).'],
      ['mathematics', 'Mathematics', 'Pure Mathematics, Statistics and Mechanics across Cambridge 9709/9231, IGCSE 0580/0606 and IB Mathematics AA & AI.'],
      ['science', 'General Science', 'Coordinated science foundations with practical reasoning and application for primary through IGCSE levels.'],
      ['physics', 'Physics', 'Concept-first physics teaching with structured problem solving and examination technique.'],
      ['chemistry', 'Chemistry', 'Atomic structure, bonding, organic and physical chemistry taught with clear worked practice.'],
      ['biology', 'Biology', 'Cell biology, genetics, physiology and ecology explained with diagrams and applied examples.'],
      ['spanish', 'Spanish', 'Taught by a DELE C1-qualified educator (Ministry of Education, Spain) with 9+ years of experience across CAIE, IB and IGCSE — Ab Initio, SL and HL.'],
      ['french', 'French', 'Grammar, conversation and written accuracy for school and board examinations.'],
      ['economics', 'Economics', 'Micro and macroeconomic concepts taught alongside diagram-based examination practice.'],
      ['business-studies', 'Business Studies', 'Business operations, finance and strategy with case-study based learning.'],
      ['history', 'History', 'Source analysis and essay technique for Cambridge History 0470 and 9489.'],
      ['geography', 'Geography', 'Physical and human geography with map and fieldwork skills, aligned to Cambridge Geography 0460.'],
      ['ict', 'ICT', 'Digital literacy, productivity tools, data handling and online safety for school and board assessments.'],
      ['computer-science', 'Computer Science', 'Programming fundamentals, algorithms and computational thinking, taught by an educator with an M.Tech in Computer Science.']
    ],
    mathsTopics: [
      'Algebra, Polynomials and Functions',
      'Coordinate Geometry and Vectors',
      'Trigonometry',
      'Calculus and Differential Equations',
      'Probability and Statistics',
      'Matrices and Complex Numbers',
      'Mechanics and Mathematical Modelling'
    ],
    teachers: {
      headline: 'Exceptional Educators. Proven Experience. Personalised Learning.',
      support:
        'Our teaching team comprises experienced Heads of Departments, Academic Coordinators and certified educators with years of teaching experience. With strong subject knowledge and curriculum expertise, they deliver personalised one-to-one learning that builds understanding, confidence and academic success.',
      categories: [
        ['Academic Leadership', 'Educators with experience in senior academic and departmental roles, including Heads of Departments.'],
        ['Certified Educators', 'Qualified and trained teachers, including DELE C1 (Ministry of Education, Spain) and Cambridge-trained specialists.'],
        ['Curriculum Specialists', 'Deep familiarity with the requirements of Cambridge, IB and IGCSE curriculum.'],
        ['Experienced Educators', 'Educators with 9–14+ years of classroom and board-examination teaching experience.'],
        ['Personalised Instruction', 'One-to-one learning tailored to the student\u2019s needs, pace and goals.']
      ],
      expertise: [
        ['Mathematics & Further Mathematics', 'Cambridge A Level Mathematics (9709) and Further Mathematics (9231), IGCSE Mathematics (0580) and Additional Mathematics (0606), taught by a Head of Department and former IB Examiner and Cambridge Coordinator.'],
        ['IB Mathematics', 'IB Diploma Programme Mathematics: Analysis & Approaches (AA) and Applications & Interpretation (AI) at both HL and SL, plus IB MYP Mathematics.'],
        ['Spanish Language', 'Spanish for board-level CAIE, IB and IGCSE students at Ab Initio, SL and HL, by a DELE C1 qualified educator with a Postgraduate in Hispanic Studies.'],
        ['English, History & Geography', 'Cambridge English 0500/8021 (FLE), History 0470/9489 and Geography 0460 (IGCSE), taught by a Cambridge-trained Head of Humanities with 14+ years of experience.'],
        ['Examination Preparation', 'Past-paper walkthroughs, mark-scheme analysis, revision courses and exam-oriented problem-solving strategies for May/June and Oct/Nov exam series.']
      ]
    },
    testimonial: {
      author: 'Sugandha Dugar Surana',
      role: 'Parent, AaRr Global Educare',
      paragraphs: [
        'Since joining AaRr Global Educare, we have noticed a remarkable improvement in our child\u2019s confidence, understanding, and overall approach to learning. Our child is now more focused, independent, and willing to ask questions and explore concepts in greater depth.',
        'The experience with the tutor has been wonderful. The tutor is patient, encouraging, and genuinely understands our child\u2019s learning style. Lessons are explained clearly, and concepts are revisited whenever necessary, which has helped build a strong foundation and greater confidence.',
        'We especially appreciate that the one-to-one classes are truly personalized. The pace, teaching methods, and level of difficulty are adapted according to our child\u2019s individual needs, strengths, and areas that require improvement.',
        'What we value most about AaRr Global Educare is the individual attention, consistent guidance, and genuine commitment to the child\u2019s progress. It is not just about completing the syllabus but about ensuring that the child actually understands and enjoys learning.',
        'We would definitely recommend AaRr Global Educare to other parents. The personalized attention, dedicated tutors, and noticeable improvement in our child make it a wonderful learning experience. We are extremely happy with the progress and support our child has received.'
      ]
    },
    mission:
      'To make high-quality, personalised education accessible to every learner, regardless of location, through expert educators, thoughtfully designed one-to-one learning and the thoughtful use of technology.',
    vision:
      'To build a global learning community where every student receives the attention, guidance and confidence needed to succeed in an international curriculum and beyond.',
    founders: [
      { name: 'Ramnik Sethi Basu', role: 'Co-Founder', img: '/__brand/img/founder-ramnik.jpg' },
      { name: 'Jyoti Sethi', role: 'Co-Founder', img: '/__brand/img/founder-jyoti.jpg' }
    ],
    web3formsKey: '',
    web3formsEndpoint: 'https://api.web3forms.com/submit',
    footer: {
      description:
        'AaRr Global Educare offers personalized one-to-one online tutoring for international curriculum, connecting students in Grades 3\u201312 with experienced educators across Cambridge, IB and IGCSE pathways.',
      cta: { label: 'Book a Complimentary Consultation', href: '/contact-us/' },
      quick: [
        ['Home', '/'],
        ['About Us', '/about-us/'],
        ['Subjects', '/subjects/'],
        ['Our Faculty', '/faculty/'],
        ['Testimonial', '/testimonial/'],
        ['FAQs', '/faqs/'],
        ['Contact Us', '/contact-us/']
      ],
      curricula: [
        ['Cambridge Primary', '/curriculum/cambridge-primary/'],
        ['Cambridge Lower Secondary', '/curriculum/cambridge-lower-secondary/'],
        ['Cambridge IGCSE', '/curriculum/cambridge-igcse/'],
        ['AS–A2', '/curriculum/cambridge-as-a-levels/'],
        ['IB PYP', '/curriculum/ib-pyp/'],
        ['IB MYP', '/curriculum/ib-myp/'],
        ['IBDP', '/curriculum/ibdp/']
      ],
      subjects: [
        ['Mathematics', '/subjects/mathematics/'],
        ['English Language & Literature', '/subjects/english/'],
        ['Physics', '/subjects/physics/'],
        ['Chemistry', '/subjects/chemistry/'],
        ['Biology', '/subjects/biology/'],
        ['Economics', '/subjects/economics/'],
        ['Business Studies', '/subjects/business-studies/'],
        ['ICT', '/subjects/ict/'],
        ['Computer Science', '/subjects/computer-science/'],
        ['Spanish', '/subjects/spanish/'],
        ['French', '/subjects/french/'],
        ['History', '/subjects/history/'],
        ['Geography', '/subjects/geography/']
      ],
      legal: [
        ['Privacy Policy', '/privacy-policy/'],
        ['Terms & Conditions', '/terms-and-conditions/'],
        ['Cancellation & Refund Policy', '/cancellation-refund-policy/']
      ],
      socials: []
    },
    img: {
      logo: '/__brand/img/aarr-logo-transparent.png',
      heroFallback: '/__brand/img/hero-fallback.svg',
      avatar: '/__brand/img/avatar.svg',
      tile: '/__brand/img/tile.svg'
    },
    seo: {
      '/': {
        title: 'AaRr Global Educare | Online Tutoring for Cambridge & IB',
        description:
          'Elite learning, personal attention, global access. One-to-one online tutoring for Cambridge, IB and IGCSE students in Grades 3–12, by experienced international curriculum educators.'
      },
      '/about-us/': {
        title: 'About Us',
        description:
          'AaRr Global Educare is a women-led education initiative founded in 2020 in Kolkata by parents, delivering personalised online tutoring worldwide.'
      },
      '/subjects/': {
        title: 'Subjects We Support',
        description:
          'Personalised tutoring in Mathematics, English, Sciences, Spanish, French, ICT, Economics, Business Studies, History and Geography across international curriculum.'
      },
      '/faculty/': {
        title: 'Our Faculty',
        description:
          'Experienced Heads of Departments, certified educators and curriculum specialists delivering personalised one-to-one online learning for international curriculum.'
      },
      '/testimonial/': {
        title: 'Testimonial',
        description:
          'Parent experiences with AaRr Global Educare — personalised one-to-one tutoring that builds confidence, understanding and independent learning.'
      },
      '/faqs/': {
        title: 'FAQs',
        description:
          'Answers about one-to-one online tutoring, supported international curriculum, subjects, scheduling, assessments and consultations at AaRr Global Educare.'
      },
      '/contact-us/': {
        title: 'Contact Us',
        description:
          'Book a complimentary consultation with AaRr Global Educare. Call +91 98304 19916 or email educare.aarrglobal@gmail.com.'
      },
      '/privacy-policy/': {
        title: 'Privacy Policy',
        description:
          'How AaRr Global Educare collects, uses, shares and protects personal information for students, parents and educators.'
      },
      '/terms-and-conditions/': {
        title: 'Terms & Conditions',
        description:
          'Terms and Conditions governing the use of the AaRr Global Educare website and enrolment in personalised online tutoring services.'
      },
      '/cancellation-refund-policy/': {
        title: 'Cancellation & Refund Policy',
        description:
          'The Cancellation & Refund Policy of AaRr Global Educare covering class cancellations, rescheduling, refund eligibility and processing.'
      },
      // Legacy routes kept as working redirects to the updated legal pages.
      '/privacy/': { title: 'Privacy Policy', description: 'How AaRr Global Educare collects, uses and protects personal information.' },
      '/terms/': { title: 'Terms of Service', description: 'Terms governing the use of the AaRr Global Educare website and services.' }
    }
  };
  return factory(data);
})(typeof self !== 'undefined' ? self : this, function (data) {
  if (typeof module !== 'undefined' && module.exports) module.exports = data;
  else if (typeof self !== 'undefined') self.AaRr = data;
  return data;
});
