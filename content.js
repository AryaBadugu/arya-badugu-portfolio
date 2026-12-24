/* Edit the portfolio content here, then run: node tools/sync-content.cjs */
globalThis.PORTFOLIO_CONTENT = {
  person: {
    name: 'Arya Badugu',
    initials: 'AB',
    eyebrow: 'AI & Data Science student',
    tagline: 'Building reliable ML systems, data pipelines and agentic AI',
    pitch: 'I design systems that validate their inputs, handle failure and can be tested: a real-time fraud detection pipeline, an eye-controlled mouse for people with paralysis, and an agentic RAG app that finds government grants for startups.',
    description: 'Arya Badugu’s portfolio of machine learning, data pipelines and agentic AI projects.',
    socialDescription: 'Machine learning, data pipelines and agentic AI projects.',
    location: 'Navi Mumbai, India',
    education: 'B.E. AI & Data Science, SIES Graduate School of Technology, 2024–2028',
    cgpa: '9.3',
    about: 'I’m an AI & Data Science student at SIES Graduate School of Technology in Navi Mumbai, India. I’m pursuing a B.E. from 2024 to 2028 with a CGPA of 9.3. My work spans machine learning, data pipelines and agentic AI.',
    github: 'https://github.com/AryaBadugu',
    // TODO: Add the contact email and LinkedIn profile URL when available.
    email: 'aryabadugu@gmail.com',
    linkedin: 'https://linkedin.com/in/arya-badugu',
    resume: 'assets/Arya_Badugu_Resume.pdf',
    canonical: 'https://aryabadugu.github.io/'
  },
  sections: {
    work: { kicker: 'Selected projects', title: 'Featured work', intro: 'A closer look at streaming data, assistive ML and agentic RAG.' },
    projects: { kicker: 'Project index', title: 'More projects' },
    experience: { kicker: 'Career', title: 'Experience' },
    skills: { kicker: 'Toolkit', title: 'Skills', intro: 'Hover or select a skill to see the projects that use it.' },
    achievements: { kicker: 'Recognition', title: 'Achievements & certifications' },
    about: { kicker: 'Background', title: 'About me' },
    contact: { kicker: 'Get in touch', title: 'Contact' }
  },
  pipeline: {
    title: 'Data pipeline', meta: '4 stages', input: 'Input', output: 'Output',
    stages: ['Ingest', 'Stream', 'Model', 'Serve']
  },
  visualLabels: {
    architecture: { title: 'Stream architecture', caption: 'Architecture diagram', nodes: [['Ingest', 'NiFi'], ['Stream', 'Kafka'], ['Score', 'ML + rules'], ['Serve', 'FastAPI']] },
    cursor: { title: 'Cursor smoothing', caption: 'Illustration', raw: 'Raw', smooth: 'Smoothed' },
    grants: { title: 'Grant matching', caption: 'Flow diagram', nodes: ['Documents', 'Embeddings', 'Matches'] }
  },
  landing: {
    availability: 'Open to internships, 2027',
    pipelineCaption: 'Pipeline from NexusGuard',
    technologies: ['NiFi', 'Kafka', 'XGBoost / LSTM', 'FastAPI'],
    recognition: [
      { icon: '✧', label: 'Oracle Certified: Agentic AI Foundations Associate' },
      { icon: '☆', label: 'Second Prize: Cognition Project Presentation 2026' },
      { icon: '◇', label: 'Shortlisted: Amazon ML Summer School 2026' },
      { icon: '▧', label: 'Microsoft Fabric Lakehouse certified' }
    ],
    previewTitle: 'Selected work',
    explore: 'Explore',
    tech: ['Python', 'SQL', 'PyTorch', 'scikit-learn', 'PySpark', 'Kafka', 'FastAPI', 'Docker', 'LangChain', 'Azure']
  },
  stats: [
    { value: '9.3', label: 'CGPA' },
    { value: '9', label: 'Projects built' },
    { value: '2', label: 'Internships' },
    { value: '4', label: 'Credentials' }
  ],
  // TODO: Replace each GitHub profile link with a verified project repository URL.
  featured: [
    {
      id: 'nexusguard', name: 'NexusGuard', kind: 'architecture',
      category: 'Data', subtitle: 'Real-time fraud detection pipeline', previewStack: ['NiFi', 'Kafka', 'XGBoost'],
      problem: 'Continuous transaction streams need a consistent way to score potential fraud.',
      built: 'A streaming pipeline with rules, Random Forest, XGBoost and LSTM scoring. A replay harness evaluates synthetic data.',
      result: 'Precision, recall and F1 reporting, backed by 40+ pytest tests.',
      stack: ['NiFi', 'Kafka', 'RabbitMQ', 'MongoDB', 'FastAPI', 'Docker', 'React', 'scikit-learn', 'XGBoost', 'PyTorch', 'Python', 'Random Forest', 'LSTM'],
      url: 'https://github.com/AryaBadugu'
    },
    {
      id: 'neurocursor', name: 'NeuroCursor', kind: 'cursor',
      category: 'ML', subtitle: 'Webcam-based eye-controlled mouse', previewStack: ['OpenCV', 'MediaPipe FaceMesh', 'SciPy'],
      problem: 'People with paralysis can need a hands-free way to control a computer.',
      built: 'A webcam-only mouse with 25-point RBF Thin Plate Spline calibration, a 6-state Kalman filter and EAR blink detection.',
      result: 'Cursor jitter reduced by over 60% at 30 fps.',
      stack: ['OpenCV', 'MediaPipe FaceMesh', 'SciPy', 'PyAutoGUI', 'Python'],
      url: 'https://github.com/AryaBadugu/Neuro-Cursor'
    },
    {
      id: 'grantscout', name: 'GrantScout', kind: 'grants',
      category: 'GenAI', subtitle: 'Agentic RAG for Indian startup grants', previewStack: ['IBM Granite 4', 'Docling', 'ChromaDB'],
      problem: 'Indian startups need to find government grants that match their eligibility and needs.',
      built: 'An agentic RAG app that processes grant documents and uses hybrid matching to recommend relevant opportunities.',
      result: '41 passing automated tests.',
      stack: ['IBM Granite 4', 'watsonx.ai', 'Docling', 'ChromaDB', 'Pydantic', 'Streamlit', 'Python', 'RAG'],
      url: 'https://github.com/AryaBadugu/GrantScout', demo: 'https://grant-scout.streamlit.app'
    }
  ],
  projects: [
    {
      id: 'quakespark', name: 'QuakeSpark', category: 'Data',
      subtitle: 'Earthquake data analysis with PySpark',
      description: 'Analyzed about 10,000 live USGS earthquake records with PySpark, tuned shuffle partitions from 200 to 4 and exposed a Flask API.',
      stack: ['PySpark', 'Flask', 'Python'], url: 'https://github.com/AryaBadugu/QuakeSpark'
    },
    {
      id: 'regwatchx', name: 'RegWatchX', category: 'GenAI',
      subtitle: 'Tax compliance for micro-enterprises',
      description: 'A 7-agent tax-compliance pipeline built for OMNIKON National Hackathon 2026.',
      stack: ['Flask', 'Groq', 'Python'], url: 'https://github.com/AryaBadugu'
    },
    {
      id: 'regwatch', name: 'RegWatch', category: 'GenAI',
      subtitle: 'RBI compliance with three agents',
      description: 'A 3-agent RBI compliance system. I built the Parser Agent using Groq, LangChain and Streamlit.',
      stack: ['Groq', 'LangChain', 'Streamlit', 'Python'], url: 'https://github.com/AryaBadugu'
    },
    {
      id: 'researchcompass', name: 'ResearchCompass', category: 'GenAI',
      subtitle: 'Multi-agent research pipeline',
      description: 'A multi-agent research pipeline using Gemini 2.5 Flash, MCP and arXiv tools.',
      stack: ['Gemini 2.5 Flash', 'MCP', 'arXiv'], url: 'https://github.com/AryaBadugu'
    },
    {
      id: 'careercompass', name: 'CareerCompass AI', category: 'GenAI',
      subtitle: 'Reasoning agent on Azure',
      description: 'A reasoning agent built on Azure AI Foundry with Azure AI Search.',
      stack: ['Azure AI Foundry', 'Azure AI Search'], url: 'https://github.com/AryaBadugu/careercompass-ai'
    },
    {
      id: 'healthguardian', name: 'HealthGuardian AI', category: 'ML',
      subtitle: 'Disease risk prediction',
      description: 'A Streamlit app comparing Logistic Regression, Random Forest and Gradient Boosting for disease risk prediction.',
      stack: ['Logistic Regression', 'Random Forest', 'Gradient Boosting', 'Streamlit', 'Python'], url: 'https://github.com/AryaBadugu/HealthGuardian-AI'
    }
  ],
  experience: [
    {
      date: 'Oct–Nov 2026', role: 'Internship in Emerging Technologies (Agentic AI)',
      organization: 'Edunet Foundation & AICTE',
      detail: 'Built GrantScout in an IBM SkillsBuild program.'
    },
    {
      date: 'Jul–Aug 2025', role: 'AI & Data Analytics Virtual Intern',
      organization: 'AICTE, Shell India & Edunet Foundation',
      detail: 'Worked on data cleaning, feature engineering and predictive modeling using real-world datasets.'
    }
  ],
  skills: [
    { name: 'Languages', items: ['Python'] },
    { name: 'Data & ML', items: ['scikit-learn', 'Random Forest', 'XGBoost', 'LSTM', 'PyTorch', 'OpenCV', 'MediaPipe FaceMesh', 'SciPy', 'Logistic Regression', 'Gradient Boosting'] },
    { name: 'GenAI & Agents', items: ['RAG', 'IBM Granite 4', 'watsonx.ai', 'LangChain', 'Groq', 'Gemini 2.5 Flash', 'MCP', 'Azure AI Foundry', 'Azure AI Search'] },
    { name: 'Data Engineering', items: ['NiFi', 'Kafka', 'RabbitMQ', 'MongoDB', 'PySpark', 'ChromaDB', 'Docling'] },
    { name: 'Tools & Cloud', items: ['FastAPI', 'Flask', 'Streamlit', 'Docker', 'React', 'Pydantic', 'PyAutoGUI', 'arXiv'] }
  ],
  achievements: [
    { title: 'Second Prize', detail: 'Cognition Project Presentation Competition, SIES GST', date: 'Oct 2026' },
    { title: 'Amazon ML Summer School', detail: 'Shortlisted', date: '2026' },
    { title: 'Smart India Hackathon', detail: 'Shortlisted for the college round', date: '2026' },
    { title: 'LT HackFest', detail: 'Shortlisted', date: '2026' },
    { title: 'Oracle Certified Foundations Associate', detail: 'Agentic AI', date: '2026' },
    { title: 'Microsoft Fabric Lakehouse', detail: 'CloudThat and NASSCOM', date: '2026' },
    { title: 'AI Skills Passport', detail: 'EY and Microsoft', date: '2026' },
    { title: 'NPTEL Mobile Virtual Reality and AI', detail: 'Elite · 94% · Top 2%', date: '' }
  ]
};
if (typeof module !== 'undefined' && module.exports) module.exports = globalThis.PORTFOLIO_CONTENT;
