const prisma = require('../src/config/db');
const bcrypt = require('bcryptjs');

async function main() {
  console.log("🌱 Starting Database Seeding...");

  // 1. Seed Users (resets password to 'wadia@1951')
  console.log("Seeding Users...");
  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash("wadia@1951", salt);

  const users = [
    { id: "cmrd0th500000hawsaqcloixs", email: "admin@example.com", name: "Administrator", role: "admin", password: hashedPassword },
    { id: "cmrd0th510001hawsnls8xwrh", email: "admin@wadia.edu", name: "Super Administrator", role: "admin", password: hashedPassword },
    { id: "cmrd0th510002hawsx3hp8xpj", email: "admin@vidyamandir.edu", name: "Administrator", role: "admin", password: hashedPassword }
  ];

  for (const u of users) {
    await prisma.user.upsert({
      where: { email: u.email },
      update: { password: hashedPassword, role: 'admin', name: u.name },
      create: u
    });
  }

  // 2. Seed Global Settings
  console.log("Seeding Global Settings...");
  await prisma.globalSetting.upsert({
    where: { id: 'default' },
    update: {},
    create: {
      id: 'default',
      collegeName: "Vidyamandir Society",
      subtitle: "Est. 1951 | Surat",
      logoUrl: "/logo.jpg",
      phone: "+91-261-2345678",
      email: "info@vidyamandir.edu",
      address: "Athwalines, Surat - 395001, Gujarat",
      officeHours: "Mon-Fri: 9AM - 5PM",
      facebookUrl: "#",
      twitterUrl: "#",
      instagramUrl: "#",
      youtubeUrl: "#",
      linkedinUrl: "#",
      admissionStatus: "Apply Now 2026-27",
      seoTitle: "Z.F. Wadia Women's College & N.K. Jhota College",
      seoDescription: "Empowering women through quality education since 1951. Premier commerce and arts college in South Gujarat.",
      seoKeywords: "women college, wadia college, jhota college, surat, commerce, arts, education, vidyamandir"
    }
  });

  // 3. Seed Welcome Popup
  console.log("Seeding Welcome Popup...");
  await prisma.welcomePopup.upsert({
    where: { id: 'default' },
    update: {},
    create: {
      id: 'default',
      title: "Z.F. Wadia Women's College & N.K. Jhota College of Commerce",
      subtitle: "Empowering Women Through Quality Education Since 1951",
      imageUrl: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1100&q=85",
      isActive: true,
      admissionYear: "Admission Open 2026-27",
      linkText1: "Admission Form Link (GCAS)",
      linkUrl1: "https://share.google/8muDWlzgmTTh6vbC9",
      linkText2: "Admission Process & Guidelines",
      linkUrl2: "#student-corner",
      linkText3: "Scholarships Guide Circular",
      linkUrl3: "/student-corner",
      linkText4: "Vocational Skills Center Details",
      linkUrl4: "/vocational",
      ctaText: "Apply Now via GCAS",
      ctaUrl: "https://share.google/8muDWlzgmTTh6vbC9"
    }
  });

  // 4. Seed Navigation Items
  console.log("Seeding Navigation Items...");
  await prisma.navigationItem.deleteMany({}); // Reset navigation items to prevent duplicate key constraint issues
  
  const navData = [
    { id: "home", title: "Home", href: "/", order: 0 },
    { id: "about", title: "About Us", href: "/about", order: 1 },
    { id: "about-1", title: "Vision, Mission & Motto", href: "/about#vision", order: 0, parentId: "about" },
    { id: "about-2", title: "Leadership & Governing Council", href: "/about#leadership", order: 1, parentId: "about" },
    { id: "about-3", title: "Safety & Security Console", href: "/about#security", order: 2, parentId: "about" },
    { id: "about-4", title: "Core Values", href: "/about#values", order: 3, parentId: "about" },
    
    { id: "academics", title: "Academics", href: "/academics", order: 2 },
    { id: "academics-1", title: "Faculty of Commerce (N.K. Jhota)", href: "/academics#commerce", order: 0, parentId: "academics" },
    { id: "academics-2", title: "Faculty of Arts (Z.F. Wadia)", href: "/academics#arts", order: 1, parentId: "academics" },
    { id: "academics-3", title: "NEP Implementation Guidelines", href: "/academics#nep", order: 2, parentId: "academics" },
    { id: "academics-4", title: "Ad-hoc & Visiting Faculty", href: "/academics", order: 3, parentId: "academics" },
    
    { id: "vocational", title: "Vocational", href: "/vocational", order: 3 },
    { id: "vocational-1", title: "Fashion Designing Studio", href: "/vocational#fashion", order: 0, parentId: "vocational" },
    { id: "vocational-2", title: "Beauty Culture & Grooming", href: "/vocational#beauty", order: 1, parentId: "vocational" },
    { id: "vocational-3", title: "Computer Lab", href: "/vocational#computer", order: 2, parentId: "vocational" },
    
    { id: "student-life", title: "Student Life", href: "/student-life", order: 4 },
    { id: "student-life-1", title: "National Service Scheme (NSS)", href: "/student-life#nss", order: 0, parentId: "student-life" },
    { id: "student-life-2", title: "Cultural Committee & Fests", href: "/student-life#cultural", order: 1, parentId: "student-life" },
    { id: "student-life-3", title: "Sports, Yoga & Wellness", href: "/student-life#sports", order: 2, parentId: "student-life" },
    
    { id: "student-corner", title: "Student Corner", href: "/student-corner", order: 5 },
    { id: "student-corner-1", title: "Fees & Payment Gateways", href: "/student-corner/fees", order: 0, parentId: "student-corner" },
    { id: "student-corner-2", title: "Scholarship Portals", href: "/student-corner/scholarships", order: 1, parentId: "student-corner" },
    { id: "student-corner-3", title: "Remedial Assistance Cells", href: "/student-corner/remedial", order: 2, parentId: "student-corner" },
    { id: "student-corner-4", title: "Placement Cell", href: "/student-corner/placement", order: 3, parentId: "student-corner" },
    
    { id: "infrastructure", title: "Infrastructure", href: "/infrastructure", order: 6 },
    { id: "infrastructure-1", title: "Campus CCTV Security", href: "/infrastructure#cctv", order: 0, parentId: "infrastructure" },
    { id: "infrastructure-2", title: "Digital Libraries", href: "/infrastructure#library", order: 1, parentId: "infrastructure" },
    { id: "infrastructure-3", title: "IT Computer Labs", href: "/infrastructure#labs", order: 2, parentId: "infrastructure" },
    
    { id: "contact", title: "Contact", href: "/contact", order: 7 }
  ];

  // Insert parents first
  for (const item of navData.filter(i => !i.parentId)) {
    await prisma.navigationItem.create({ data: item });
  }
  // Insert children next
  for (const item of navData.filter(i => i.parentId)) {
    await prisma.navigationItem.create({ data: item });
  }

  // 5. Seed Hero Slides
  console.log("Seeding Hero Slides...");
  await prisma.heroSlide.deleteMany({});
  const slides = [
    {
      id: "slide1",
      slogan: "BETTER EDUCATION FOR A BETTER",
      word: "WORLD",
      title1: "Z.F. Wadia",
      title2: "Women's College",
      title3: "N.K. Jhota College of Commerce & Arts",
      motto: "સ્ત્રીશિક્ષા જગતારિણી",
      description: "Empowering women through quality education since 1951. Premier institution in South Gujarat dedicated to academic excellence.",
      imageUrl: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1200&q=80",
      order: 0
    },
    {
      id: "slide2",
      slogan: "NAAC ACCREDITED EXCELLENCE",
      word: "GRADE A",
      title1: "Recognized",
      title2: "Institutional Pride",
      title3: "Highest Academic Standards Certified",
      motto: "QUALITY & CHARACTER",
      description: "Vidyamandir Society has maintained a stellar track record of high academic standards, quality infrastructure, and outstanding student outcomes since 1951.",
      imageUrl: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=1200&q=80",
      order: 1
    },
    {
      id: "slide3",
      slogan: "PRACTICAL TRAINING LABS",
      word: "SKILLS",
      title1: "Fashion Designing",
      title2: "Beauty & Cosmetology",
      title3: "Computer Labs and Career Development",
      motto: "EMPLOYABILITY FIRST",
      description: "Learn garment construction, cosmetology sciences, IT basics and prepare for recruitment drives through our industry-vetted vocational streams.",
      imageUrl: "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=1200&q=80",
      order: 2
    }
  ];

  for (const s of slides) {
    await prisma.heroSlide.create({ data: s });
  }

  // 6. Seed Quick Stats
  console.log("Seeding Quick Stats...");
  await prisma.quickStat.deleteMany({});
  const stats = [
    { id: "stat-years", icon: "GraduationCap", value: 75, suffix: "+", label: "Years of Excellence", description: "Shaping futures since 1951", featured: true, order: 0 },
    { id: "stat-students", icon: "Users", value: 5000, suffix: "+", label: "Students Enrolled", description: "Growing community of learners", featured: false, order: 1 },
    { id: "stat-colleges", icon: "Building", value: 2, suffix: "", label: "Premier Colleges", description: "Z.F. Wadia & N.K. Jhota", featured: false, order: 2 },
    { id: "stat-awards", icon: "Trophy", value: 150, suffix: "+", label: "Awards Won", description: "Excellence recognized", featured: false, order: 3 },
    { id: "stat-courses", icon: "BookOpen", value: 50, suffix: "+", label: "Courses Offered", description: "Diverse academic programs", featured: false, order: 4 },
    { id: "stat-placements", icon: "Globe", value: 98, suffix: "%", label: "Placement Rate", description: "Career success stories", featured: false, order: 5 }
  ];
  for (const st of stats) {
    await prisma.quickStat.create({ data: st });
  }

  // 7. Seed Ticker Notifications
  console.log("Seeding Notifications...");
  await prisma.notification.deleteMany({});
  const alerts = [
    { id: "notif1", text: "Admissions Open for Academic Year 2026-27 - Apply Now!", type: "admission", color: "text-emerald-400", isActive: true, order: 0 },
    { id: "notif2", text: "NAAC Re-accreditation with Grade A - Congratulations to all!", type: "achievement", color: "text-[#D4AF37]", isActive: true, order: 1 },
    { id: "notif3", text: "Annual Cultural Festival 'Utsav' - Registrations Open", type: "event", color: "text-pink-400", isActive: true, order: 2 },
    { id: "notif4", text: "Mid-Semester Examinations Schedule Released - Check Portal", type: "alert", color: "text-blue-400", isActive: true, order: 3 },
    { id: "notif5", text: "Career Fair 2026 - 50+ Companies Participating in Campus Recruitment", type: "event", color: "text-purple-400", isActive: true, order: 4 }
  ];
  for (const a of alerts) {
    await prisma.notification.create({ data: a });
  }

  // 8. Seed About Tabs (Leadership profiles)
  console.log("Seeding About Tabs...");
  await prisma.aboutTab.deleteMany({});
  const tabs = [
    {
      id: "tab-chairman",
      key: "chairman",
      title: "Shri. Harshvardhan R. Wadia",
      icon: "/avatars/chairman.png",
      content: JSON.stringify({
        id: 'chairman',
        role: 'Chairman',
        name: 'Shri. Harshvardhan R. Wadia',
        title: 'President, Governing Council',
        quote: "Education is the cornerstone of progress. At Vidyamandir Society, we do not just teach—we empower. Our mission is to nurture young women with character, resilience, and the intellect required to lead and transform a global society. By cultivating a culture of innovation, equity, and moral strength, we prepare our students to step forward as anchors of positive change in their communities.",
        stats: [
          { label: 'Philanthropy Legacy', value: '30+ Yrs' },
          { label: 'Institutions Led', value: '10+' }
        ],
        avatarUrl: '/avatars/chairman.png'
      }),
      highlights: "Chairman, President, Governing Council",
      order: 0
    },
    {
      id: "tab-vp",
      key: "vp",
      title: "Smt. Devayani H. Jhota",
      icon: "/avatars/vp.png",
      content: JSON.stringify({
        id: 'vp',
        role: 'Vice President',
        name: 'Smt. Devayani H. Jhota',
        title: 'Vice President, Vidyamandir Society',
        quote: "Empowering women is the single most effective tool for societal advancement. Our colleges are dedicated to creating a secure, supportive, and intellectually stimulating ecosystem where every female student can discover her voice, refine her skills, and step confidently into any professional arena. We believe in leadership without boundaries.",
        stats: [
          { label: 'Leadership Tenure', value: '20+ Yrs' },
          { label: 'Alumni Mentored', value: '15k+' }
        ],
        avatarUrl: '/avatars/vp.png'
      }),
      highlights: "Vice President, Vidyamandir Society",
      order: 1
    },
    {
      id: "tab-secretary",
      key: "secretary",
      title: "Dr. Rameshwar J. Jhota",
      icon: "/avatars/secretary.png",
      content: JSON.stringify({
        id: 'secretary',
        role: 'Secretary',
        name: 'Dr. Rameshwar J. Jhota',
        title: 'Secretary, Governing Council',
        quote: "Modern education requires a harmonious blend of bleeding-edge digital infrastructure and timeless cultural values. We are continuously investing in advanced laboratories, libraries, and security features to ensure that our campus remains a sanctuary of learning. We equip our students to excel in the competitive global economy while keeping them grounded.",
        stats: [
          { label: 'Education Admin', value: '22+ Yrs' },
          { label: 'Academic Councils', value: '5+' }
        ],
        avatarUrl: '/avatars/secretary.png'
      }),
      highlights: "Secretary, Governing Council",
      order: 2
    },
    {
      id: "tab-principal",
      key: "principal",
      title: "Dr. Jayesh N. Chuhan",
      icon: "/avatars/principal.png",
      content: JSON.stringify({
        id: 'principal',
        role: 'Principal',
        name: 'Dr. Jayesh N. Chuhan',
        title: 'Principal, Z.F. Wadia & N.K. Jhota College',
        quote: "As educators, our primary duty is to trigger curiosity and build critical thinking. We encourage our students to look beyond textbook definitions, participate in active research, engage in national initiatives like NCC/NSS, and pursue vocational excellence. Our academic programs are designed to turn potential into performance.",
        stats: [
          { label: 'Academic Experience', value: '25+ Yrs' },
          { label: 'Research Publications', value: '50+' }
        ],
        avatarUrl: '/avatars/principal.png'
      }),
      highlights: "Principal, Z.F. Wadia & N.K. Jhota College",
      order: 3
    }
  ];
  for (const t of tabs) {
    await prisma.aboutTab.create({ data: t });
  }

  // 9. Seed Core Values
  console.log("Seeding Core Values...");
  await prisma.coreValue.deleteMany({});
  const values = [
    { id: "val1", title: "Excellence", description: "Striving for the highest standards in education, teaching methodologies, and research outcomes.", icon: "Award", order: 0 },
    { id: "val2", title: "Knowledge", description: "Fostering intellectual curiosity, critical logic, and lifelong learning behaviors in our students.", icon: "BookOpen", order: 1 },
    { id: "val3", title: "Integrity", description: "Upholding complete moral ethics, honesty, and professional values in all endeavors.", icon: "Heart", order: 2 },
    { id: "val4", title: "Inclusivity", description: "Welcoming students from all cultural backgrounds and offering equal learning spaces.", icon: "Users", order: 3 }
  ];
  for (const v of values) {
    await prisma.coreValue.create({ data: v });
  }

  // 10. Seed Safety Measures
  console.log("Seeding Safety Measures...");
  await prisma.safetyMeasure.deleteMany({});
  const safety = [
    { id: "saf1", text: "Real-time AI CCTV monitoring of all entry and exit nodes", icon: "Eye", highlight: "24/7 Active Monitoring", order: 0 },
    { id: "saf2", text: "Dedicated institutional emergency hotline: 1800-233-5678", icon: "Phone", highlight: "24/7 Active Hotline", order: 1 },
    { id: "saf3", text: "Anti-ragging panel, internal complaints cell & grievance redressal cells", icon: "CheckCircle2", highlight: "Zero Tolerance Policy", order: 2 }
  ];
  for (const sf of safety) {
    await prisma.safetyMeasure.create({ data: sf });
  }

  // 11. Seed Security Features
  console.log("Seeding Security Features...");
  await prisma.securityFeature.deleteMany({});
  const security = [
    { id: "sec1", title: "CCTV Surveillance", description: "Over 150 high-definition cameras strategically placed across campus with AI-powered analytics and recording backups.", icon: "Video", highlight: "AI Motion Detection", stat: "150+", statLabel: "Cameras Active", color: "#800020", order: 0 },
    { id: "sec2", title: "Trained Guard Personnel", description: "Professional security guards providing round-the-clock protection, perimeter security patrols, and emergency assistance.", icon: "UserCheck", highlight: "24/7 Patrols", stat: "30+", statLabel: "Guards Assigned", color: "#008080", order: 1 },
    { id: "sec3", title: "Biometric Access Controls", description: "Advanced biometric access gates at entry and exit nodes providing automated verification log records of student entries.", icon: "Fingerprint", highlight: "ID Verification", stat: "100%", statLabel: "Secure Gateway", color: "#1B365D", order: 2 },
    { id: "sec4", title: "Fire Safety Systems", description: "Advanced smoke detectors, automated wet-riser sprinklers, chemical fire extinguishers, and regular student evacuation drills.", icon: "Flame", highlight: "Fire Code Compliant", stat: "100%", statLabel: "Safety Audited", color: "#D4AF37", order: 3 }
  ];
  for (const sc of security) {
    await prisma.securityFeature.create({ data: sc });
  }

  // 12. Seed Student Corner Services
  console.log("Seeding Student Services...");
  await prisma.studentCornerService.deleteMany({});
  const services = [
    {
      id: "fees",
      title: "Fees & Online Payment",
      description: "Transparent fee structures with direct digital gateways for instant validation.",
      icon: "CreditCard",
      color: "from-[#800020] via-[#A02030] to-[#800020]",
      features: "Direct NetBanking, UGC Installment Plans, Receipt History",
      order: 0,
      details: JSON.stringify({
        feeStructure: [
          { course: 'B.Com Regular', sem: '₹ 4,500 / sem', annual: '₹ 9,000 / yr' },
          { course: 'B.A. Regular', sem: '₹ 3,800 / sem', annual: '₹ 7,600 / yr' },
          { course: 'M.Com Post-Grad', sem: '₹ 6,500 / sem', annual: '₹ 13,000 / yr' },
          { course: 'B.Com (Vocational)', sem: '₹ 5,200 / sem', annual: '₹ 10,400 / yr' }
        ],
        deadlines: [
          { label: 'Semester I Due Date', date: '31 July 2026', status: 'urgent' },
          { label: 'Semester II Due Date', date: '15 January 2027', status: 'upcoming' },
          { label: 'Late Fee Waiver Cutoff', date: '10 August 2026', status: 'note' }
        ],
        contact: {
          room: 'Room 104, Admin Block, Ground Floor',
          phone: '+91 261-222-4455 (Ext. 14)',
          email: 'accounts@zfwadiacollege.ac.in',
          hours: 'Mon–Sat, 10:00 AM – 4:00 PM'
        }
      })
    },
    {
      id: "scholarships",
      title: "Scholarship Portals",
      description: "Direct institutional pathways for state, central, and minority support programs.",
      icon: "Award",
      color: "from-[#1B365D] via-[#2A4A7F] to-[#1B365D]",
      features: "MYSY Scholarship, Digital Gujarat, EBC Concessions",
      order: 1,
      details: JSON.stringify({
        schemes: [
          { name: 'MYSY Scheme', coverage: '50% Tuition Waiver', criteria: '≥ 80% marks + Income ≤ ₹6L/yr', color: 'bg-blue-50 text-blue-700' },
          { name: 'Digital Gujarat SEBC', coverage: '100% Tuition Waiver', criteria: 'Income ≤ ₹2.5L/yr (SC/ST/OBC)', color: 'bg-emerald-50 text-emerald-700' },
          { name: 'ZF Wadia Endowment', coverage: '100% Book & Lab Grant', criteria: '≥ 90% Board marks (Merit)', color: 'bg-amber-50 text-amber-700' }
        ],
        deadlines: [
          { label: 'MYSY Online Application', date: '25 Aug 2026' },
          { label: 'Digital Gujarat Portal', date: '10 Sep 2026' },
          { label: 'Wadia Endowment (Internal)', date: '1 Oct 2026' }
        ],
        coordinator: {
          name: 'Mrs. Seema Pandya',
          phone: '+91 261-222-4455 (Ext. 22)',
          email: 'scholarships@zfwadiacollege.ac.in'
        }
      })
    },
    {
      id: "remedial",
      title: "Remedial Support",
      description: "Dedicated mentorship cells for continuous course reviews and doubt assistance.",
      icon: "BookOpen",
      color: "from-[#008080] via-[#20B2AA] to-[#008080]",
      features: "Doubt Workshops, Extra Mock Tests, Personal Mentoring",
      order: 2,
      details: JSON.stringify({
        faculty: [
          { initials: 'DP', name: 'Dr. Devayani Patel', dept: 'Arts & Humanities', subjects: 'English Literature, Sociology', slots: '3 slots/week' },
          { initials: 'SS', name: 'Prof. Suresh Shah', dept: 'Commerce', subjects: 'Financial Accounting, Business Law', slots: '4 slots/week' },
          { initials: 'NJ', name: 'Dr. Nila Jhota', dept: 'Vocational Studies', subjects: 'Business Stats, Micro-Economics', slots: '2 slots/week' }
        ],
        policies: [
          'Sessions are 45 minutes, held in Room 201–204 (Academic Block B).',
          'Maximum 2 bookings per student per week.',
          'Cancellations must be made 24 hours in advance.',
          'Attendance will be marked and forwarded to your HOD.',
          'Study materials provided after each session (PDF via email).'
        ],
        wellness: {
          name: 'Ms. Priya Desai',
          room: 'Room 110',
          hours: 'Mon–Fri, 11 AM–1 PM'
        }
      })
    },
    {
      id: "placement",
      title: "Placement Cell",
      description: "Active corporate recruitment desks connecting graduates with national companies.",
      icon: "Briefcase",
      color: "from-[#D4AF37] via-[#C5A028] to-[#D4AF37]",
      features: "TCS & Wipro Drives, Mock Resumes & GDs, Placement Statistics",
      order: 3,
      details: JSON.stringify({
        stats: [
          { value: '84%', label: 'Placement Rate' },
          { value: '₹3.6L', label: 'Avg. Package' },
          { value: '27+', label: 'Hiring Partners' },
          { value: '312', label: 'Students Placed' }
        ],
        drives: [
          { company: 'TCS Corporate Drive', date: '22 Aug 2026', eligibility: 'CGPA ≥ 7.0 | B.Com / B.A.', status: 'open' },
          { company: 'Wipro IT Allies', date: '5 Sep 2026', eligibility: 'CGPA ≥ 6.5 | Any Stream', status: 'open' },
          { company: 'L&T Finance', date: '20 Sep 2026', eligibility: 'CGPA ≥ 7.5 | Commerce Only', status: 'upcoming' },
          { company: 'Infosys BPM', date: '8 Oct 2026', eligibility: 'CGPA ≥ 6.0 | All Streams', status: 'upcoming' }
        ],
        officer: {
          name: 'Mr. Rahul Mehta',
          phone: '+91 261-222-4455 (Ext. 31)',
          email: 'placement@zfwadiacollege.ac.in'
        }
      })
    }
  ];
  for (const s of services) {
    await prisma.studentCornerService.create({ data: s });
  }

  // 13. Seed FAQs
  console.log("Seeding FAQs...");
  await prisma.faq.deleteMany({});
  const faqsList = [
    { id: "faq1", question: "How is the admission merit calculated?", answer: "Admissions are processed through the centralized online registration of the GCAS portal. Merit is evaluated based on board exam scores in relevant subjects, following Gujarat University guidelines. Document verification and merit list updates are published here real-time.", order: 0 },
    { id: "faq2", question: "Can I apply for multiple scholarships simultaneously?", answer: "Yes! Students can apply for both governmental schemes (MYSY/Digital Gujarat) and private merit scholarships. Our dedicated scholarship desk assists in compiling documentation to prevent duplicate scheme rejections.", order: 1 },
    { id: "faq3", question: "Is hostel facility available on campus?", answer: "No, the college does not currently provide hostel facilities on campus. However, our student assistance desk helps out-of-town students find safe, verified private hostels and paying guest (PG) accommodations located within walking distance of the campus.", order: 2 },
    { id: "faq4", question: "Are coaching cells available for career competitive exams?", answer: "Yes, our Competitive Exam Cell offers structured coaching and review sessions for GPSC, UPSC, and Banking examinations. These cells host regular guest lectures by civil service officers.", order: 3 }
  ];
  for (const f of faqsList) {
    await prisma.faq.create({ data: f });
  }

  // 14. Seed Downloads / circulars
  console.log("Seeding Downloads...");
  await prisma.download.deleteMany({});
  const downloadsList = [
    { id: "calendar", title: "Academic Calendar 2026-27", type: "PDF Document", size: "1.4 MB", fileUrl: "/documents/academic_calendar.pdf", order: 0 },
    { id: "brochure", title: "Official College Brochure", type: "PDF Document", size: "9.2 MB", fileUrl: "/documents/information_brochure.pdf", order: 1 },
    { id: "fees", title: "B.Com & B.A. Fee Circular", type: "PDF Document", size: "1.1 MB", fileUrl: "/documents/fee_circular.pdf", order: 2 },
    { id: "nep", title: "NEP Implementation Map", type: "PDF Document", size: "3.5 MB", fileUrl: "/documents/nep_plan.pdf", order: 3 },
    { id: "admissions", title: "Admissions Prospectus 2026-27", type: "PDF Document", size: "2.4 MB", fileUrl: "/documents/admissions_prospectus.pdf", order: 4 },
    { id: "vocational", title: "Vocational Studio Brochure 2026", type: "PDF Document", size: "3.1 MB", fileUrl: "/documents/vocational_brochure.pdf", order: 5 },
    { id: "scholarships", title: "Scholarship Schemes Guide 2026-27", type: "PDF Document", size: "1.8 MB", fileUrl: "/documents/scholarship_guide.pdf", order: 6 }
  ];
  for (const d of downloadsList) {
    await prisma.download.create({ data: d });
  }

  // 15. Seed Academic Programs
  console.log("Seeding Academic Programs...");
  await prisma.academicProgram.deleteMany({});
  const programs = [
    { id: "bcom", faculty: "Faculty of Commerce", college: "N.K. Jhota College of Commerce & Arts", name: "Bachelor of Commerce (B.Com)", duration: "3 Years", level: "Undergraduate", color: "from-[#800020] via-[#A02030] to-[#800020]", order: 0 },
    { id: "mcom", faculty: "Faculty of Commerce", college: "N.K. Jhota College of Commerce & Arts", name: "Master of Commerce (M.Com)", duration: "2 Years", level: "Postgraduate", color: "from-[#800020] via-[#A02030] to-[#800020]", order: 1 },
    { id: "bcom-ca", faculty: "Faculty of Commerce", college: "N.K. Jhota College of Commerce & Arts", name: "B.Com with Computer Applications", duration: "3 Years", level: "Undergraduate", color: "from-[#800020] via-[#A02030] to-[#800020]", order: 2 },
    { id: "ba", faculty: "Faculty of Arts", college: "Z.F. Wadia Women's College", name: "Bachelor of Arts (B.A)", duration: "3 Years", level: "Undergraduate", color: "from-[#1B365D] via-[#2A4A7F] to-[#1B365D]", order: 3 },
    { id: "ma-english", faculty: "Faculty of Arts", college: "Z.F. Wadia Women's College", name: "Master of Arts (M.A) - English", duration: "2 Years", level: "Postgraduate", color: "from-[#1B365D] via-[#2A4A7F] to-[#1B365D]", order: 4 }
  ];
  for (const p of programs) {
    await prisma.academicProgram.create({ data: p });
  }

  // 15.1 Seed Faculty Members
  console.log("Seeding Faculty Members...");
  await prisma.facultyMember.deleteMany({});
  const facultyMembers = [
    // B.Com
    {
      id: "fac-anjali-desai",
      programId: "bcom",
      name: "Dr. Anjali Desai",
      designation: "Head of Department & Professor",
      teaching: "Financial Accounting, Auditing & Financial Reporting",
      experience: "22 Years of Mentorship",
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80",
      education: "Ph.D in Finance, M.Com (Gold Medalist)",
      type: "regular",
      order: 0
    },
    {
      id: "fac-rajesh-mehta",
      programId: "bcom",
      name: "Prof. Rajesh Mehta",
      designation: "Assistant Professor",
      teaching: "Business Economics & Strategic Management",
      experience: "14 Years of Mentorship",
      avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80",
      education: "M.Phil in Economics, NET Qualified",
      type: "regular",
      order: 1
    },
    // M.Com
    {
      id: "fac-smita-patel",
      programId: "mcom",
      name: "Dr. Smita Patel",
      designation: "Associate Professor",
      teaching: "Quantitative Techniques & Financial Markets",
      experience: "18 Years of Mentorship",
      avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80",
      education: "Ph.D in Statistics, MBA in Finance",
      type: "regular",
      order: 0
    },
    {
      id: "fac-vikram-shah",
      programId: "mcom",
      name: "Dr. Vikram Shah",
      designation: "Senior Professor",
      teaching: "Advanced Corporate Tax & Accounting",
      experience: "25 Years of Mentorship",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80",
      education: "Ph.D in Commerce, Chartered Accountant (FCA)",
      type: "regular",
      order: 1
    },
    // B.Com CA
    {
      id: "fac-neha-shah",
      programId: "bcom-ca",
      name: "Prof. Neha Shah",
      designation: "Head of IT & Associate Professor",
      teaching: "Database Management Systems & E-Commerce",
      experience: "16 Years of Mentorship",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&q=80",
      education: "M.Tech in Computer Science, MCA",
      type: "regular",
      order: 0
    },
    {
      id: "fac-keyur-patel",
      programId: "bcom-ca",
      name: "Prof. Keyur Patel",
      designation: "Assistant Professor",
      teaching: "Web Development & Computerised Accounting",
      experience: "10 Years of Mentorship",
      avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&q=80",
      education: "M.Sc in IT, Tally Certified Professional",
      type: "regular",
      order: 1
    },
    // BA
    {
      id: "fac-devayani-singh",
      programId: "ba",
      name: "Dr. Devayani Singh",
      designation: "Professor & Head of Humanities",
      teaching: "Ancient Indian Culture, History & Sociology",
      experience: "20 Years of Mentorship",
      avatar: "/uploads/devayani_singh.png",
      education: "Ph.D in Ancient Indian History, M.A. in Sociology",
      type: "regular",
      order: 0
    },
    {
      id: "fac-rameshwar-jha",
      programId: "ba",
      name: "Dr. Rameshwar Jha",
      designation: "Professor",
      teaching: "Sanskrit Literature & Vedic Philosophy",
      experience: "24 Years of Mentorship",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
      education: "Ph.D in Sanskrit Literature, Acharya (Sanskrit)",
      type: "regular",
      order: 1
    },
    // MA English
    {
      id: "fac-sarah-williams",
      programId: "ma-english",
      name: "Dr. Sarah Williams",
      designation: "Head of English Department & Professor",
      teaching: "Shakespearean Drama & Literary Criticism",
      experience: "21 Years of Mentorship",
      avatar: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=400&q=80",
      education: "Ph.D in English Literature, MA in Literature",
      type: "regular",
      order: 0
    },
    {
      id: "fac-aarav-mehta",
      programId: "ma-english",
      name: "Prof. Aarav Mehta",
      designation: "Assistant Professor",
      teaching: "Romantic Poetry & Modern Communication English",
      experience: "12 Years of Mentorship",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80",
      education: "MA in English Literature, NET & SLET Certified",
      type: "regular",
      order: 1
    },
    // Ad-hoc Faculty members (2)
    {
      id: "fac-adhoc1",
      programId: "bcom",
      name: "Prof. Kirit Patel",
      designation: "Ad-hoc Assistant Professor",
      teaching: "Business Mathematics & Statistics",
      experience: "3 Years of Mentorship",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&q=80",
      education: "M.Sc. in Applied Statistics",
      type: "adhoc",
      order: 2
    },
    {
      id: "fac-adhoc2",
      programId: "ba",
      name: "Prof. Nisha Trivedi",
      designation: "Ad-hoc Lecturer",
      teaching: "English Poetry & Composition",
      experience: "4 Years of Mentorship",
      avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80",
      education: "MA in English Literature",
      type: "adhoc",
      order: 2
    },
    // Visiting Faculty members (5)
    {
      id: "fac-visit1",
      programId: "bcom",
      name: "Dr. Harish Vyas",
      designation: "Visiting Professor",
      teaching: "Corporate Auditing Practices",
      experience: "15 Years of Experience",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
      education: "Ph.D., Fellow CA",
      type: "visiting",
      order: 3
    },
    {
      id: "fac-visit2",
      programId: "bcom-ca",
      name: "Prof. Jayesh Dave",
      designation: "Visiting Faculty",
      teaching: "Web Technology Security",
      experience: "8 Years of Experience",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80",
      education: "MCA, Certified Ethical Hacker",
      type: "visiting",
      order: 2
    },
    {
      id: "fac-visit3",
      programId: "ba",
      name: "Dr. Bina Sandesara",
      designation: "Visiting Lecturer",
      teaching: "Sociology & Social Welfare",
      experience: "12 Years of Mentorship",
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80",
      education: "Ph.D. in Sociology",
      type: "visiting",
      order: 3
    },
    {
      id: "fac-visit4",
      programId: "ma-english",
      name: "Prof. Sonal Joshi",
      designation: "Visiting Faculty",
      teaching: "Post-Colonial Novels",
      experience: "6 Years of Mentorship",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&q=80",
      education: "MA, NET Qualified",
      type: "visiting",
      order: 2
    },
    {
      id: "fac-visit5",
      programId: "mcom",
      name: "Prof. Manish Mehta",
      designation: "Visiting Instructor",
      teaching: "Strategic Cost Management",
      experience: "10 Years of Experience",
      avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&q=80",
      education: "M.Com, AICWA",
      type: "visiting",
      order: 2
    }
  ];

  for (const f of facultyMembers) {
    await prisma.facultyMember.create({ data: f });
  }

  // 16. Seed Vocational Courses
  console.log("Seeding Vocational Courses...");
  await prisma.vocationalCourse.deleteMany({});
  const courses = [
    { id: "fashion", title: "Fashion Designing Studio", description: "Learn garment construction, design principles, pattern drafting, and textile science in our state-of-the-art apparel design labs.", icon: "👗", features: "Creative Arts", order: 0 },
    { id: "beauty", title: "Beauty Culture & Cosmetology", description: "Professional certification covering skincare formulations, hair styling art, personal grooming, and salon business management.", icon: "💄", features: "Wellness", order: 1 },
    { id: "computer", title: "Computer Lab", description: "Interactive computer courses teaching web development, database concepts, office suites, and Tally ERP accounting software.", icon: "💻", features: "Technology", order: 2 }
  ];
  for (const c of courses) {
    await prisma.vocationalCourse.create({ data: c });
  }

  // 17. Seed Student Life Achievements
  console.log("Seeding Student Life Achievements...");
  await prisma.studentLifeAchievement.deleteMany({});
  const achievementsList = [
    { id: "ach1", title: "State Cricket Gold Champions", year: "2024", category: "Sports", order: 0 },
    { id: "ach2", title: "Best NSS University Unit Award", year: "2024", category: "Community", order: 1 },
    { id: "ach3", title: "Gujarat Youth Debate Winner", year: "2024", category: "Academic", order: 2 },
    { id: "ach4", title: "Inter-College Fashion Shield", year: "2023", category: "Design", order: 3 }
  ];
  for (const a of achievementsList) {
    await prisma.studentLifeAchievement.create({ data: a });
  }

  // 18. Seed Student Life Activities
  console.log("Seeding Student Life Activities...");
  await prisma.studentLifeActivity.deleteMany({});
  const activitiesList = [
    { id: "nss", title: "National Service Scheme (NSS)", description: "Engage in vital community service, social welfare camps, blood donation drives, and rural development workshops.", icon: "Flag", stats: "200+ Active Volunteers", color: "from-orange-500 via-amber-500 to-orange-500", order: 0 },
    { id: "cultural", title: "Cultural Arts Committee", description: "Exhibit talents in drama, literature, classical dance, fine arts, and vocal music on state and national festival stages.", icon: "Music", stats: "50+ Major Fests / Year", color: "from-purple-500 via-pink-500 to-purple-500", order: 1 },
    { id: "sports", title: "Sports & Athletic Cell", description: "Compete in inter-college and state-level tournaments of cricket, volleyball, track and field, yoga, and self-defense.", icon: "Dumbbell", stats: "30+ State Trophies Won", color: "from-blue-500 via-cyan-500 to-blue-500", order: 2 }
  ];
  for (const a of activitiesList) {
    await prisma.studentLifeActivity.create({ data: a });
  }

  // 19. Seed Student Life Facilities
  console.log("Seeding Student Life Facilities...");
  await prisma.studentLifeFacility.deleteMany({});
  const facilitiesList = [
    { id: "fac-smart", icon: "🏫", title: "Smart Classrooms", description: "Fully air-conditioned lecture rooms equipped with smart digital display projectors and interactive sound systems.", order: 0 },
    { id: "fac-comp", icon: "💻", title: "Computer Lab", description: "High-speed desktop computing rigs connected via LAN, offering vocational coding and accounting software platforms.", order: 1 },
    { id: "fac-sports", icon: "🏟️", title: "Sports Ground", description: "Indoor yoga centers, outdoor fields for volleyball/athletics, and specialized coaches for competitive university meets.", order: 2 },
    { id: "fac-cctv", icon: "🛡️", title: "CCTV Secure Campus", description: "150+ high-definition security cameras with active patrol guards monitoring perimeter security round-the-clock.", order: 3 },
    { id: "fac-parking", icon: "🚗", title: "Vehicle Parking Area", description: "Dedicated parking sheds for student and staff two-wheelers and cars under active surveillance.", order: 4 }
  ];
  for (const f of facilitiesList) {
    await prisma.studentLifeFacility.create({ data: f });
  }

  // 20. Seed Gallery Items
  console.log("Seeding Gallery Items...");
  await prisma.galleryItem.deleteMany({});
  const galleryList = [
    { id: "gal1", category: "Campus", title: "College Main Plaque Gateway", imageUrl: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=800&q=80", description: "Front view of our historic college campus entrance.", order: 0 },
    { id: "gal2", category: "Academics", title: "IT Computer Laboratory", imageUrl: "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=800&q=80", description: "Upgraded computer lab with high-speed internet coding terminals.", order: 1 },
    { id: "gal3", category: "Vocational", title: "Fashion Design Drafting Studio", imageUrl: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&q=80", description: "Students drafting apparel patterns in the vocational design studio.", order: 2 },
    { id: "gal4", category: "Student Life", title: "NSS Rural Camp Volunteers", imageUrl: "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=800&q=80", description: "Student volunteers at a village sanitation camp program.", order: 3 }
  ];
  for (const g of galleryList) {
    await prisma.galleryItem.create({ data: g });
  }

  // 21. Seed News Events
  console.log("Seeding News Events...");
  await prisma.newsEvent.deleteMany({});
  const newsList = [
    { id: "news1", type: "news", title: "GCAS Admission Registrations Commence", date: "June 05, 2026", description: "The centralized registration for B.Com and B.A. programs for the academic year 2026-27 has commenced via Gujarat Common Admission portal. Students are advised to lock their preferences before deadline.", order: 0 },
    { id: "news2", type: "event", title: "Vidyamandir Annual Fest 'Utsav' Scheduled", date: "Jan 12, 2027", description: "Mark your calendars! The annual Wadia inter-college cultural competition is scheduled to run from January 12 to 15, featuring drama, classical music, dance, and fashion shows.", order: 1 },
    { id: "news3", type: "news", title: "Placement Registration Cell Active", date: "July 01, 2026", description: "Recruitment drives for final year B.Com and B.A. students by TCS and Wipro will start this month. Register online under student corner to reserve mock interview schedules.", order: 2 }
  ];
  for (const n of newsList) {
    await prisma.newsEvent.create({ data: n });
  }

  // 22. Seed NEP Guidelines
  console.log("Seeding NEP Guidelines...");
  await prisma.nepGuideline.deleteMany({});
  const nepList = [
    { id: "nep1", title: "Multidisciplinary Credit System", description: "Allows students to blend arts, commerce, and vocational fields. Students can select minor streams from across faculties dynamically.", order: 0 },
    { id: "nep2", title: "Multiple Entry and Exit Options", description: "Students earn an Undergraduate Certificate after Year 1, a Diploma after Year 2, a Bachelor Degree after Year 3, and Honors with Research after Year 4.", order: 1 },
    { id: "nep3", title: "Choice Based Credit System (CBCS)", description: "Academic Bank of Credits (ABC) logs all credits generated. Students can transfer credits across recognized national universities.", order: 2 }
  ];
  for (const n of nepList) {
    await prisma.nepGuideline.create({ data: n });
  }

  // 23. Seed Testimonials (defaults)
  console.log("Seeding Testimonials...");
  await prisma.testimonial.deleteMany({});
  const defaultTestimonials = [
    {
      id: "test1",
      name: "Pooja R. Shah",
      role: "B.Com Graduate (2020)",
      company: "Financial Analyst at EY India",
      quote: "The rigorous commerce academics at N.K. Jhota combined with career counseling prepared me for the corporate environment. Fostering independence was their priority.",
      avatar: "👩‍💼"
    },
    {
      id: "test2",
      name: "Dr. Neha J. Mehta",
      role: "B.A. English Graduate (2018)",
      company: "Assistant Professor, MSU Baroda",
      quote: "The literary exposure and leadership opportunities as student coordinators in Z.F. Wadia College laid the foundation of my career in higher academics.",
      avatar: "👩‍🏫"
    },
    {
      id: "test3",
      name: "Anjali D. Parmar",
      role: "Fashion Studio Alumna (2021)",
      company: "Founder, AESTHETE Design Studio",
      quote: "The vocational skill center gave me practical studio access and business planning mentorship. I launched my design label right after college.",
      avatar: "👗"
    }
  ];
  for (const t of defaultTestimonials) {
    await prisma.testimonial.create({ data: t });
  }

  
  // 24. Seed Chatbot Q&A Suggested Questions
  console.log("Seeding Chatbot Q&A Suggested Questions...");
  await prisma.chatbotQA.deleteMany({});
  const defaultQas = [
    { id: "qa1", question: "What is the B.Com cutoff?", answer: "The B.Com Regular cutoff for 2026 admissions is expected to be 78% for General category and 72% for reserved streams.", order: 0 },
    { id: "qa2", question: "When is the next admissions cycle?", answer: "Registration is open now via the centralized GCAS portal. Round 1 allocation begins on July 15, 2026.", order: 1 },
    { id: "qa3", question: "Is PG/Hostel housing available?", answer: "While we do not provide housing on campus, our student desk maintains a list of verified private hostels for girls within 500m.", order: 2 }
  ];
  for (const q of defaultQas) {
    await prisma.chatbotQA.create({ data: q });
  }

  // 25. Add Map & Virtual Tour settings defaults to GlobalSetting if missing
  console.log("Checking Global Settings map & virtual tour details...");
  const settings = await prisma.globalSetting.findUnique({ where: { id: "default" } });
  if (settings) {
    await prisma.globalSetting.update({
      where: { id: "default" },
      data: {
        mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3720.0!2d72.83!3d21.19!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjHCsDExJzI0LjAiTiA3MsKwNDknNDguMCJF!5e0!3m2!1sen!2sin!4v1",
        virtualTourUrl: "https://cdn.pannellum.org/2.5/pannellum.htm?panorama=https://pannellum.org/images/alma.jpg&autoLoad=true",
        virtualTourDesc: "Explore our corridors, lawns, and facilities interactively in high-definition."
      }
    });
  }

  console.log("✅ Database Seeding Complete!");
}

main()
  .catch((e) => {
    console.error("❌ Seeding failed with error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
