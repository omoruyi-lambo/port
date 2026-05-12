const students = [
  {
    id: "isaiah",
    name: "Isaiah Okonkwo",
    role: "Full-Stack Web Developer",
    track: "Full-Stack Development",
    cohort: "Cohort 07",
    available: true,
    image: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=400&h=400&fit=crop&crop=face",
    coverImage: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1200&h=400&fit=crop",
    bio: "Passionate full-stack developer who loves building scalable web applications and beautiful user interfaces. Currently exploring cloud architecture and advanced React patterns.",
    careerGoal: "To become a Senior Software Engineer at a top Nigerian tech company and eventually build my own startup that solves real problems for Africans.",
    interests: ["Web Development", "Cloud Infrastructure", "UI/UX Design", "Open Source"],
    email: "isaiah@deskon.academy",
    linkedin: "https://linkedin.com/in/isaiah",
    github: "https://github.com/isaiah",
    portfolio: "https://isaiah.dev",
    cv: "#",
    skills: [
      { name: "JavaScript", level: 90, icon: "fab fa-js" },
      { name: "React.js", level: 85, icon: "fab fa-react" },
      { name: "Node.js", level: 80, icon: "fab fa-node-js" },
      { name: "HTML & CSS", level: 95, icon: "fab fa-html5" },
      { name: "MongoDB", level: 75, icon: "fas fa-database" },
      { name: "Git & GitHub", level: 88, icon: "fab fa-github" }
    ],
    projects: [
      {
        title: "Versatile Pub Platform",
        description: "A full-stack restaurant and nightlife platform with real-time ordering, push notifications, and Paystack payment integration.",
        tech: ["Node.js", "MongoDB", "Socket.IO", "Paystack"],
        image: "https://images.unsplash.com/photo-1514190051997-0f6f39ca5cde?w=600&h=350&fit=crop",
        live: "#",
        github: "#"
      },
      {
        title: "The Crave Restaurant",
        description: "A premium restaurant website with authenticated ordering, interactive menu with cart, and seamless checkout experience.",
        tech: ["React", "Node.js", "Express", "Paystack"],
        image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&h=350&fit=crop",
        live: "#",
        github: "#"
      },
      {
        title: "Lambo Code Portfolio",
        description: "Personal developer portfolio showcasing web development projects with smooth animations and modern UI.",
        tech: ["HTML", "CSS", "JavaScript"],
        image: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=600&h=350&fit=crop",
        live: "#",
        github: "#"
      }
    ],
    certificates: [
      { title: "Full-Stack Web Development", issuer: "Deskon Academy", date: "March 2024", image: "https://images.unsplash.com/photo-1523289333742-be1143f6b766?w=400&h=280&fit=crop" },
      { title: "JavaScript Algorithms", issuer: "freeCodeCamp", date: "January 2024", image: "https://images.unsplash.com/photo-1523289333742-be1143f6b766?w=400&h=280&fit=crop" }
    ],
    timeline: [
      { date: "Jan 2024", event: "Enrolled at Deskon Academy", icon: "fas fa-graduation-cap" },
      { date: "Mar 2024", event: "Completed HTML/CSS Bootcamp", icon: "fab fa-html5" },
      { date: "May 2024", event: "Built first full-stack project", icon: "fas fa-rocket" },
      { date: "Aug 2024", event: "Earned JavaScript Certificate", icon: "fas fa-certificate" },
      { date: "Oct 2024", event: "Started Freelance Projects", icon: "fas fa-briefcase" },
      { date: "Dec 2024", event: "Graduated Cohort 07", icon: "fas fa-star" }
    ]
  },
  {
    id: "amara",
    name: "Amara Nwosu",
    role: "UI/UX Designer & Frontend Dev",
    track: "UI/UX Design",
    cohort: "Cohort 07",
    available: true,
    image: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=400&h=400&fit=crop&crop=face",
    coverImage: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=1200&h=400&fit=crop",
    bio: "Creative UI/UX designer passionate about crafting intuitive, beautiful digital experiences that solve real user problems. I bridge the gap between design and development.",
    careerGoal: "To lead the design team at a top African fintech company, building products that are both beautiful and accessible to all Africans.",
    interests: ["User Research", "Motion Design", "Design Systems", "Accessibility"],
    email: "amara@deskon.academy",
    linkedin: "https://linkedin.com/in/amara",
    github: "https://github.com/amara",
    portfolio: "https://amara.design",
    cv: "#",
    skills: [
      { name: "Figma", level: 95, icon: "fab fa-figma" },
      { name: "HTML & CSS", level: 88, icon: "fab fa-html5" },
      { name: "JavaScript", level: 72, icon: "fab fa-js" },
      { name: "Adobe XD", level: 85, icon: "fas fa-pen-nib" },
      { name: "Prototyping", level: 90, icon: "fas fa-vector-square" },
      { name: "React", level: 65, icon: "fab fa-react" }
    ],
    projects: [
      {
        title: "FinEase Banking App",
        description: "Complete UI/UX design for a mobile banking application with focus on accessibility and simplicity for first-time digital banking users.",
        tech: ["Figma", "Prototyping", "User Research"],
        image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=600&h=350&fit=crop",
        live: "#",
        github: "#"
      },
      {
        title: "Agro Connect Platform",
        description: "A web platform connecting Nigerian farmers directly to buyers, designed with rural user accessibility in mind.",
        tech: ["Figma", "HTML", "CSS", "JavaScript"],
        image: "https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=600&h=350&fit=crop",
        live: "#",
        github: "#"
      }
    ],
    certificates: [
      { title: "UI/UX Design Fundamentals", issuer: "Deskon Academy", date: "April 2024", image: "https://images.unsplash.com/photo-1523289333742-be1143f6b766?w=400&h=280&fit=crop" },
      { title: "Google UX Design", issuer: "Google / Coursera", date: "June 2024", image: "https://images.unsplash.com/photo-1523289333742-be1143f6b766?w=400&h=280&fit=crop" }
    ],
    timeline: [
      { date: "Jan 2024", event: "Enrolled at Deskon Academy", icon: "fas fa-graduation-cap" },
      { date: "Apr 2024", event: "Completed Design Fundamentals", icon: "fas fa-paint-brush" },
      { date: "Jun 2024", event: "Google UX Certificate earned", icon: "fas fa-certificate" },
      { date: "Sep 2024", event: "FinEase project launched", icon: "fas fa-rocket" },
      { date: "Dec 2024", event: "Graduated Cohort 07", icon: "fas fa-star" }
    ]
  },
  {
    id: "chukwuemeka",
    name: "Chukwuemeka Eze",
    role: "Backend Engineer",
    track: "Backend Development",
    cohort: "Cohort 06",
    available: false,
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop&crop=face",
    coverImage: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1200&h=400&fit=crop",
    bio: "Backend engineer obsessed with performance, scalability, and clean architecture. I love designing APIs that are a joy to work with and systems that scale to millions.",
    careerGoal: "To architect distributed systems at scale and contribute to Africa's growing cloud infrastructure ecosystem.",
    interests: ["Distributed Systems", "API Design", "DevOps", "Open Source"],
    email: "emeka@deskon.academy",
    linkedin: "https://linkedin.com/in/emeka",
    github: "https://github.com/emeka",
    portfolio: "https://emeka.dev",
    cv: "#",
    skills: [
      { name: "Node.js", level: 93, icon: "fab fa-node-js" },
      { name: "Python", level: 85, icon: "fab fa-python" },
      { name: "PostgreSQL", level: 80, icon: "fas fa-database" },
      { name: "Docker", level: 78, icon: "fab fa-docker" },
      { name: "REST APIs", level: 92, icon: "fas fa-plug" },
      { name: "AWS", level: 70, icon: "fab fa-aws" }
    ],
    projects: [
      {
        title: "NaijaPayAPI",
        description: "A unified payment gateway API that integrates Paystack, Flutterwave, and Interswitch into one elegant REST API for Nigerian developers.",
        tech: ["Node.js", "PostgreSQL", "Redis", "Docker"],
        image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=350&fit=crop",
        live: "#",
        github: "#"
      },
      {
        title: "Realtime Chat Engine",
        description: "Scalable WebSocket-based chat backend handling 10,000+ concurrent connections with message persistence and delivery guarantees.",
        tech: ["Node.js", "Socket.IO", "Redis", "MongoDB"],
        image: "https://images.unsplash.com/photo-1577563908411-5077b6dc7624?w=600&h=350&fit=crop",
        live: "#",
        github: "#"
      }
    ],
    certificates: [
      { title: "Backend Development", issuer: "Deskon Academy", date: "November 2023", image: "https://images.unsplash.com/photo-1523289333742-be1143f6b766?w=400&h=280&fit=crop" },
      { title: "AWS Cloud Practitioner", issuer: "Amazon Web Services", date: "February 2024", image: "https://images.unsplash.com/photo-1523289333742-be1143f6b766?w=400&h=280&fit=crop" }
    ],
    timeline: [
      { date: "Sep 2023", event: "Enrolled at Deskon Academy", icon: "fas fa-graduation-cap" },
      { date: "Nov 2023", event: "Graduated Backend Track", icon: "fas fa-server" },
      { date: "Feb 2024", event: "AWS Certificate earned", icon: "fab fa-aws" },
      { date: "May 2024", event: "NaijaPayAPI goes live", icon: "fas fa-rocket" },
      { date: "Aug 2024", event: "Joined Startup as CTO", icon: "fas fa-briefcase" }
    ]
  },
  {
    id: "zainab",
    name: "Zainab Musa",
    role: "Mobile Developer",
    track: "Mobile Development",
    cohort: "Cohort 07",
    available: true,
    image: "https://images.unsplash.com/photo-1589156280159-27698a70f29e?w=400&h=400&fit=crop&crop=face",
    coverImage: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=1200&h=400&fit=crop",
    bio: "Mobile developer building cross-platform apps that feel native and perform beautifully. Obsessed with smooth animations and intuitive UX patterns on mobile.",
    careerGoal: "To build the next great African super-app that millions of people use daily.",
    interests: ["React Native", "Flutter", "Mobile UX", "Performance Optimization"],
    email: "zainab@deskon.academy",
    linkedin: "https://linkedin.com/in/zainab",
    github: "https://github.com/zainab",
    portfolio: "https://zainab.dev",
    cv: "#",
    skills: [
      { name: "React Native", level: 88, icon: "fab fa-react" },
      { name: "Flutter", level: 75, icon: "fas fa-mobile-alt" },
      { name: "JavaScript", level: 85, icon: "fab fa-js" },
      { name: "Dart", level: 72, icon: "fas fa-code" },
      { name: "Firebase", level: 80, icon: "fas fa-fire" },
      { name: "App Store Deploy", level: 78, icon: "fab fa-apple" }
    ],
    projects: [
      {
        title: "Abuja Ride App",
        description: "A React Native ride-hailing app for Abuja featuring real-time driver tracking, in-app payments, and ride history.",
        tech: ["React Native", "Firebase", "Google Maps API"],
        image: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=600&h=350&fit=crop",
        live: "#",
        github: "#"
      },
      {
        title: "Learn Hausa App",
        description: "A gamified language learning app for Hausa with audio pronunciation, spaced repetition, and offline mode.",
        tech: ["Flutter", "Dart", "SQLite", "Firebase"],
        image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=600&h=350&fit=crop",
        live: "#",
        github: "#"
      }
    ],
    certificates: [
      { title: "Mobile App Development", issuer: "Deskon Academy", date: "May 2024", image: "https://images.unsplash.com/photo-1523289333742-be1143f6b766?w=400&h=280&fit=crop" },
      { title: "React Native Mastery", issuer: "Udemy", date: "July 2024", image: "https://images.unsplash.com/photo-1523289333742-be1143f6b766?w=400&h=280&fit=crop" }
    ],
    timeline: [
      { date: "Jan 2024", event: "Enrolled at Deskon Academy", icon: "fas fa-graduation-cap" },
      { date: "May 2024", event: "Completed Mobile Track", icon: "fas fa-mobile-alt" },
      { date: "Jul 2024", event: "React Native Certificate", icon: "fas fa-certificate" },
      { date: "Sep 2024", event: "Abuja Ride App launched", icon: "fas fa-rocket" },
      { date: "Dec 2024", event: "Graduated Cohort 07", icon: "fas fa-star" }
    ]
  },
  {
    id: "obiora",
    name: "Obiora Adeleke",
    role: "Data Scientist",
    track: "Data Science & AI",
    cohort: "Cohort 06",
    available: false,
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop&crop=face",
    coverImage: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&h=400&fit=crop",
    bio: "Data scientist turning raw data into actionable insights and building ML models that solve real-world African problems. Python enthusiast and chart addict.",
    careerGoal: "To use machine learning to solve agricultural and healthcare challenges across sub-Saharan Africa.",
    interests: ["Machine Learning", "Data Visualization", "NLP", "Computer Vision"],
    email: "obiora@deskon.academy",
    linkedin: "https://linkedin.com/in/obiora",
    github: "https://github.com/obiora",
    portfolio: "https://obiora.ai",
    cv: "#",
    skills: [
      { name: "Python", level: 92, icon: "fab fa-python" },
      { name: "TensorFlow", level: 80, icon: "fas fa-brain" },
      { name: "Pandas/NumPy", level: 90, icon: "fas fa-table" },
      { name: "SQL", level: 85, icon: "fas fa-database" },
      { name: "Data Visualization", level: 88, icon: "fas fa-chart-bar" },
      { name: "Scikit-learn", level: 82, icon: "fas fa-cogs" }
    ],
    projects: [
      {
        title: "Crop Disease Detector",
        description: "A TensorFlow computer vision model that identifies crop diseases from smartphone photos with 94% accuracy, helping Nigerian farmers.",
        tech: ["Python", "TensorFlow", "Computer Vision", "Flask"],
        image: "https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=600&h=350&fit=crop",
        live: "#",
        github: "#"
      },
      {
        title: "Naira Exchange Predictor",
        description: "An LSTM neural network that predicts USD/NGN exchange rate trends using historical data and economic indicators.",
        tech: ["Python", "LSTM", "Pandas", "Matplotlib"],
        image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=600&h=350&fit=crop",
        live: "#",
        github: "#"
      }
    ],
    certificates: [
      { title: "Data Science & AI", issuer: "Deskon Academy", date: "December 2023", image: "https://images.unsplash.com/photo-1523289333742-be1143f6b766?w=400&h=280&fit=crop" },
      { title: "Deep Learning Specialization", issuer: "Coursera / DeepLearning.AI", date: "March 2024", image: "https://images.unsplash.com/photo-1523289333742-be1143f6b766?w=400&h=280&fit=crop" }
    ],
    timeline: [
      { date: "Sep 2023", event: "Enrolled at Deskon Academy", icon: "fas fa-graduation-cap" },
      { date: "Dec 2023", event: "Graduated Data Science Track", icon: "fas fa-brain" },
      { date: "Mar 2024", event: "Deep Learning Specialization", icon: "fas fa-certificate" },
      { date: "Jun 2024", event: "Crop Disease Detector published", icon: "fas fa-rocket" },
      { date: "Sep 2024", event: "Joined AI Startup", icon: "fas fa-briefcase" }
    ]
  },
  {
    id: "fatima",
    name: "Fatima Al-Hassan",
    role: "Cybersecurity Analyst",
    track: "Cybersecurity",
    cohort: "Cohort 07",
    available: true,
    image: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=400&h=400&fit=crop&crop=face",
    coverImage: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=1200&h=400&fit=crop",
    bio: "Cybersecurity analyst passionate about protecting African businesses from digital threats. I specialize in penetration testing, threat analysis, and security awareness.",
    careerGoal: "To establish a cybersecurity consulting firm that safeguards Nigerian government and enterprise systems.",
    interests: ["Penetration Testing", "Threat Intelligence", "Network Security", "CTF Challenges"],
    email: "fatima@deskon.academy",
    linkedin: "https://linkedin.com/in/fatima",
    github: "https://github.com/fatima",
    portfolio: "https://fatima.security",
    cv: "#",
    skills: [
      { name: "Ethical Hacking", level: 85, icon: "fas fa-user-secret" },
      { name: "Network Security", level: 88, icon: "fas fa-shield-alt" },
      { name: "Linux/Kali", level: 90, icon: "fab fa-linux" },
      { name: "Python Scripting", level: 78, icon: "fab fa-python" },
      { name: "SIEM Tools", level: 75, icon: "fas fa-eye" },
      { name: "Cryptography", level: 72, icon: "fas fa-lock" }
    ],
    projects: [
      {
        title: "SME Vulnerability Scanner",
        description: "An automated web vulnerability scanner built for Nigerian small businesses to identify common security flaws before attackers do.",
        tech: ["Python", "Kali Linux", "OWASP ZAP", "Nmap"],
        image: "https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?w=600&h=350&fit=crop",
        live: "#",
        github: "#"
      },
      {
        title: "Phishing Awareness Platform",
        description: "A simulated phishing training platform for corporate teams to test and improve security awareness through realistic scenarios.",
        tech: ["Python", "Flask", "JavaScript", "Email APIs"],
        image: "https://images.unsplash.com/photo-1614064641938-3bbee52942c7?w=600&h=350&fit=crop",
        live: "#",
        github: "#"
      }
    ],
    certificates: [
      { title: "Cybersecurity Fundamentals", issuer: "Deskon Academy", date: "June 2024", image: "https://images.unsplash.com/photo-1523289333742-be1143f6b766?w=400&h=280&fit=crop" },
      { title: "CompTIA Security+", issuer: "CompTIA", date: "September 2024", image: "https://images.unsplash.com/photo-1523289333742-be1143f6b766?w=400&h=280&fit=crop" }
    ],
    timeline: [
      { date: "Jan 2024", event: "Enrolled at Deskon Academy", icon: "fas fa-graduation-cap" },
      { date: "Jun 2024", event: "Completed Cybersecurity Track", icon: "fas fa-shield-alt" },
      { date: "Sep 2024", event: "CompTIA Security+ earned", icon: "fas fa-certificate" },
      { date: "Nov 2024", event: "Launched SME Scanner tool", icon: "fas fa-rocket" },
      { date: "Dec 2024", event: "Graduated Cohort 07", icon: "fas fa-star" }
    ]
  }
];
