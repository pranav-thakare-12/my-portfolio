/**
 * ============================================================================
 * PORTFOLIO DATA CONFIGURATION
 * ============================================================================
 * Edit this file to update any text, metrics, projects, skills, or links on
 * the website. All data below comes directly from Pranav's resume.
 */

export const PERSONAL_INFO = {
  name: 'Pranav Dhananjay Thakare',
  shortName: 'Pranav Thakare',
  initials: 'PT',
  location: 'Jalgaon, Maharashtra, India',
  phone: '+91 8999050552',
  email: 'thakarepranav1234@gmail.com',
  linkedin: 'https://www.linkedin.com/in/pranav-thakare-7b20892b2',
  github: 'https://github.com/pranav-thakare-12',
  photoUrl: '/pranav-photo.jpg',
  resumeUrl: '/Pranav_Thakare_Resume.pdf',
  resumeFileName: 'Pranav_Dhananjay_Thakare_Resume.pdf',

  // Roles cycled in the Hero typing animation
  typingRoles: [
    'Data Analyst',
    'Data Science Intern',
    'Python & SQL Developer',
    'Power BI & ML Builder',
  ],

  tagline:
    'Turning raw datasets into clear stories, interactive dashboards, and decision-ready insights using Python, SQL, Machine Learning, and Power BI.',

  summary:
    'Final-year B.Tech student in Computer Science and Engineering (Data Science), looking for a Data Analyst role. Completed a data science internship and built projects in Python, SQL, machine learning, and Power BI, including interactive dashboards and a Streamlit app. Able to clean data, find patterns, and present them as clear stories and insights that support decisions.',

  // Optional: Add your Formspree endpoint or Web3Forms access key here to receive
  // contact form submissions directly in your inbox without opening an email client.
  // Leave blank to use Netlify Forms (if hosted on Netlify) + mailto fallback.
  formEndpoint: '',
};

/**
 * Animated metrics displayed in the Hero/About bento cards.
 * Every number is taken directly from the resume.
 */
export const KEY_METRICS = [
  {
    id: 'cgpa',
    label: 'B.Tech CGPA',
    value: 8.11,
    decimals: 2,
    suffix: '',
    detail: 'CSE (Data Science) · 2023–2027',
  },
  {
    id: 'records',
    label: 'Sales Records Analyzed',
    value: 1,
    decimals: 0,
    suffix: 'M',
    detail: 'E-Commerce Power BI Dashboard',
  },
  {
    id: 'projects',
    label: 'Data & BI Projects',
    value: 4,
    decimals: 0,
    suffix: '',
    detail: 'Python, SQL, ML, Power BI & Streamlit',
  },
  {
    id: 'nqt',
    label: 'TCS iON NQT Score',
    value: 68,
    decimals: 0,
    suffix: '/100',
    detail: 'National Qualifier Test Assessment',
  },
];

/**
 * Technical skills grouped into the exact 7 categories from the resume.
 * iconKey maps to Lucide icons inside SkillsSection.jsx.
 * projectCount reflects how many resume projects/internships utilize this group.
 */
export const SKILL_CATEGORIES = [
  {
    id: 'languages',
    title: 'Programming Languages',
    iconKey: 'Code2',
    accent: 'from-cyan-500 to-sky-500',
    items: ['Python', 'SQL'],
    barLabel: 'Core Foundation · Used across Internship & 4 Projects',
    barPercent: 100,
  },
  {
    id: 'python-libs',
    title: 'Python Libraries',
    iconKey: 'Layers',
    accent: 'from-sky-500 to-indigo-500',
    items: ['Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'scikit-learn'],
    barLabel: '5 Libraries · EDA, Modeling & Visualization',
    barPercent: 90,
  },
  {
    id: 'data-analysis',
    title: 'Data Analysis',
    iconKey: 'BarChart3',
    accent: 'from-cyan-400 to-teal-500',
    items: [
      'Data Cleaning',
      'Preprocessing',
      'Data Visualization',
      'Data Storytelling',
      'EDA',
      'Feature Engineering',
      'Statistical Analysis',
      'Data Modeling',
    ],
    barLabel: '8 Competencies · End-to-End Analytics Workflow',
    barPercent: 95,
  },
  {
    id: 'machine-learning',
    title: 'Machine Learning',
    iconKey: 'BrainCircuit',
    accent: 'from-indigo-500 to-cyan-500',
    items: [
      'Regression',
      'Classification',
      'Clustering',
      'Anomaly Detection',
      'Forecasting',
      'Model Evaluation',
    ],
    barLabel: '6 Techniques · TF-IDF, Logistic Regression, Isolation Forest',
    barPercent: 82,
  },
  {
    id: 'visualization',
    title: 'Visualization Tools',
    iconKey: 'PieChart',
    accent: 'from-teal-500 to-emerald-500',
    items: ['Power BI (DAX Measures, KPIs)', 'Tableau', 'Matplotlib', 'Seaborn'],
    barLabel: '4 BI & Plotting Tools · Multi-page Dashboards',
    barPercent: 92,
  },
  {
    id: 'database',
    title: 'Database & Query',
    iconKey: 'Database',
    accent: 'from-cyan-500 to-blue-600',
    items: [
      'PostgreSQL',
      'SQLite',
      'Joins',
      'Subqueries',
      'Aggregations',
      'Window Functions',
      'CTEs',
    ],
    barLabel: '7 SQL & RDBMS Skills · Relational Design & Analytics',
    barPercent: 88,
  },
  {
    id: 'tools',
    title: 'Tools & Technologies',
    iconKey: 'Wrench',
    accent: 'from-slate-500 to-cyan-500',
    items: ['Excel', 'Streamlit', 'GitHub', 'Jupyter Notebook', 'VS Code'],
    barLabel: '5 Workflow Tools · Deployment & Collaboration',
    barPercent: 90,
  },
];

/**
 * Core focus rings shown in the Skills overview strip (grounded in real resume facts).
 */
export const SKILL_RINGS = [
  {
    title: 'Data Analysis & EDA',
    subtitle: '8 Core Skills',
    value: 8,
    max: 8,
    display: '8/8',
  },
  {
    title: 'SQL & Relational DB',
    subtitle: '7 Query & DB Skills',
    value: 7,
    max: 8,
    display: '7 Skills',
  },
  {
    title: 'ML & Modeling',
    subtitle: '6 ML Methods',
    value: 6,
    max: 8,
    display: '6 Methods',
  },
  {
    title: 'BI & Python Visuals',
    subtitle: '4 Viz Platforms',
    value: 4,
    max: 4,
    display: '4 Tools',
  },
];

/**
 * Experience & Education timeline entries.
 */
export const TIMELINE_ITEMS = [
  {
    id: 'prodigy-internship',
    type: 'experience',
    badge: 'Internship',
    title: 'Data Science Intern',
    organization: 'Prodigy InfoTech',
    period: '15 Oct 2026 – 15 Nov 2026',
    highlights: [
      'Completed 4 data science tasks using Python and Jupyter Notebook: data visualization, exploratory data analysis (EDA) on the Titanic and Bank Marketing datasets, and sentiment analysis of Twitter data.',
      'Received an internship certificate and a Letter of Recommendation (LOR).',
    ],
    tags: ['Python', 'Jupyter Notebook', 'EDA', 'Sentiment Analysis', 'Data Visualization'],
    links: [
      {
        label: 'GitHub Repository',
        url: 'https://github.com/pranav-thakare-12/PRODIGY_DATA-SCIENCE_INTERNSHIP',
      },
    ],
  },
  {
    id: 'btech-education',
    type: 'education',
    badge: 'Education',
    title: 'B.Tech – Computer Science and Engineering (Data Science)',
    organization: 'G.H. Raisoni College of Engineering and Management, Jalgaon, Maharashtra, India',
    period: '2023 – Expected 2027',
    highlights: [
      'CGPA: 8.11',
      'Specializing in Data Science, building hands-on foundations in Python, SQL, Machine Learning, Statistical Analysis, and Business Intelligence.',
    ],
    tags: ['CGPA: 8.11', 'CSE (Data Science)', 'Jalgaon, Maharashtra'],
    links: [],
  },
];

/**
 * Featured projects directly from the resume.
 */
export const PROJECTS = [
  {
    id: 'personal-expense-analyzer',
    title: 'Personal Expense Analyzer',
    category: 'ML & Streamlit App',
    featured: true,
    metrics: ['~95% Auto-Label Accuracy', '12 Months Data', '5 App Tabs'],
    tools: [
      'Python',
      'SQL (SQLite)',
      'Pandas',
      'NumPy',
      'Seaborn',
      'scikit-learn',
      'Streamlit',
    ],
    bullets: [
      'Built an end-to-end expense analytics app on 12 months of synthetic bank/UPI transaction data, using SQL (CTEs, JOINs, window functions) with Pandas and NumPy to calculate KPIs, month-over-month change, weekend vs weekday spending, top merchants, and savings rate.',
      'Trained a TF-IDF + Logistic Regression model to auto-label transaction categories (about 95% accuracy vs about 30% baseline on sample data), and detected unusual spends using Isolation Forest.',
      'Built an interactive Streamlit app with Seaborn charts, date filters, CSV upload, and 5 tabs.',
    ],
    liveUrl: 'https://personal-expense-analyzer-pranav-thakare.streamlit.app/',
    githubUrl: 'https://github.com/pranav-thakare-12/personal-expense-analyzer',
  },
  {
    id: 'ecommerce-sales-dashboard',
    title: 'E-Commerce Sales Analytics Dashboard',
    category: 'Power BI & DAX',
    featured: true,
    metrics: ['1M Sales Records', '105.40M Revenue', '6M Units Sold'],
    tools: ['Power BI', 'Power Query', 'DAX'],
    bullets: [
      'Analyzed 1 million sales records covering 9,191 customers, 726 stores, and 264 products, with total revenue of 105.40M and 6M units sold.',
      'Built a 2-page interactive Power BI dashboard using DAX measures to track sales, quantity sold, average unit price, year-over-year growth, active and returning customers, and monthly customer trends.',
    ],
    liveUrl: null,
    githubUrl: 'https://github.com/pranav-thakare-12/Ecommerce-Sales-Analytics-PowerBI',
  },
  {
    id: 'zomato-restaurant-dashboard',
    title: 'Bangalore Zomato Restaurant Analytics Dashboard',
    category: 'Power BI & DAX',
    featured: false,
    metrics: ['8,923 Restaurants', '169 Areas', '27 Visuals · 3 Pages'],
    tools: ['Power BI', 'Power Query', 'DAX'],
    bullets: [
      'Built a 3-page interactive Power BI dashboard with 27 visuals, KPI cards, synced Area and Cuisine slicers, and custom DAX measures to analyze 8,923 restaurants across 169 areas.',
      'Cleaned the data in Power Query and compared areas, cuisines, ratings, cost, and reviews to find top-performing areas and restaurants.',
    ],
    liveUrl: null,
    githubUrl: 'https://github.com/pranav-thakare-12/Bangalore-Zomato-Restaurant-Analytics',
  },
  {
    id: 'smart-inventory-billing',
    title: 'Smart Inventory and Billing System',
    category: 'Python & PostgreSQL',
    featured: false,
    metrics: ['Relational Database', 'SQL Joins & Aggregates'],
    tools: ['Python', 'Streamlit', 'SQL', 'PostgreSQL'],
    bullets: [
      'Designed a relational database to store product, stock, customer, and billing records.',
      'Used SQL filtering, joins, and aggregate queries to retrieve inventory and billing information.',
    ],
    liveUrl: null,
    githubUrl: null,
  },
];

/**
 * Certifications from the resume.
 */
export const CERTIFICATIONS = [
  {
    id: 'deloitte-forage',
    title: 'Deloitte Data Analytics Job Simulation',
    issuer: 'Forage',
    date: 'Sep 2026',
    highlight: 'Practical data analytics simulation',
  },
  {
    id: 'microsoft-simplilearn',
    title: 'Business Analytics with Excel',
    issuer: 'Powered by Microsoft, Simplilearn',
    date: 'Sep 2026',
    highlight: 'Spreadsheet analytics & business reporting',
  },
  {
    id: 'advanced-python',
    title: 'Advanced Python',
    issuer: 'Data Planet',
    date: 'Sep 2025',
    highlight: 'Python programming foundations & workflows',
  },
];

/**
 * Achievements & Assessments from the resume.
 */
export const ACHIEVEMENT = {
  title: 'TCS ION NQT',
  score: 68,
  maxScore: 100,
  label: 'Score: 68/100',
  description: 'National Qualifier Test assessment score verified on resume.',
};

/**
 * Navigation links matching page sections.
 */
export const NAV_LINKS = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'timeline', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
];
