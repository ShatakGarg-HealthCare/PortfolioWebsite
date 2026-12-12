/**
 * Portfolio Content Data — Shatak Garg
 *
 * All content is strictly sourced from Shatak Garg's uploaded CV (Shatak_Garg_CV.pdf).
 * Edit this single file to update text, add a profile photograph, add external certifications,
 * or populate personal interests without modifying component code.
 */

export const portfolioData = {
  personal: {
    fullName: 'Shatak Garg',
    initials: 'SG',
    designation: 'Hospital Operations & Quality Executive',
    qualificationLine: 'MBA, Hospital & Healthcare Management',
    location: 'Dehradun, Uttarakhand',
    phone: '+91-9520306350',
    phoneHref: 'tel:+919520306350',
    email: 'shatakgarg@gmail.com',
    linkedinUrl: 'https://www.linkedin.com/in/shatakgarg',
    linkedinDisplay: 'linkedin.com/in/shatakgarg',
    // Drop a portrait image into public/assets/images/profile.jpg and set to 'assets/images/profile.jpg'
    profilePhoto: null,
    profilePhotoAlt: 'Portrait of Shatak Garg, Hospital Operations & Quality Executive',
    resumeFile: 'assets/Shatak_Garg_CV.pdf',
    resumeDownloadName: 'Shatak_Garg_CV.pdf',
    resumePages: '2 Pages · PDF',
    resumeUpdatedLabel: 'Updated CV',
  },

  navigation: [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'education', label: 'Education' },
    { id: 'experience', label: 'Experience' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'certifications', label: 'Certifications' },
    { id: 'achievements', label: 'Achievements' },
    { id: 'contact', label: 'Contact' },
  ],

  hero: {
    kicker: 'Hospital Operations · Quality & Patient Safety · Healthcare Administration',
    headline: 'Strengthening hospital operations through clinical literacy and measurable quality systems.',
    summary:
      'MBA graduate in Hospital & Healthcare Management (8.78 CGPA) with a life-sciences foundation and hands-on Hospital Administration internship exposure at Shri Mahant Indiresh Hospital, a 1,250-bed NABH & NABL accredited multispecialty institution.',
    targetRoles: [
      'Hospital Operations Executive',
      'Quality Management Executive',
      'Patient Services Executive',
    ],
    keyMetrics: [
      {
        value: '8.78',
        unit: 'CGPA',
        label: 'MBA, Hospital & Healthcare Management',
        context: 'Dr. D. Y. Patil Vidyapeeth, Pune (2026)',
      },
      {
        value: '1,250',
        unit: 'Beds',
        label: 'Multispecialty Hospital Exposure',
        context: 'NABH & NABL accredited SMIH internship',
      },
      {
        value: '7',
        unit: 'Depts',
        label: 'Operational & Quality Rotations',
        context: 'OPD/IPD, Emergency, MRD, TPA, Quality, Nursing & Support',
      },
      {
        value: '50',
        unit: 'Patients',
        label: 'Primary Service Quality Study',
        context: 'Structured survey on wait time & communication gaps',
      },
    ],
  },

  about: {
    heading: 'Bridging clinical understanding with structured hospital systems.',
    lead:
      'My transition from life sciences (B.Sc. in Zoology, Botany, and Chemistry) into an MBA in Hospital & Healthcare Management gives me a grounded perspective on both patient-facing clinical environments and the administrative workflows that sustain them.',
    paragraphs: [
      'During my 2-month Hospital Administration internship at Shri Mahant Indiresh Hospital (SMIH)—a 1,250-bed NABH and NABL accredited multispecialty hospital in Dehradun—I worked across seven core operational domains: OPD and IPD patient flow, 24/7 Emergency operations, Medical Records and HIS management, TPA and government health scheme cashless billing, NABH quality and infection control, nursing and pharmacy administration, and diagnostic and support services.',
      'Across both hospital operations and academic research, my focus is practical problem-solving backed by structured documentation and KPI monitoring. Whether mapping cashless pre-authorization workflows to diagnose IRDAI turnaround time bottlenecks or leading a 50-patient primary service quality survey, I aim to turn operational observations into measurable improvements in service efficiency and patient safety.',
    ],
    attributes: [
      {
        title: 'Hospital Systems Thinking',
        detail:
          'Hands-on visibility across registration counters, IPD bed turnover, Emergency triage zones, MRD compliance, and ancillary departments.',
      },
      {
        title: 'Accreditation & Safety Rigor',
        detail:
          'Experience tracking monthly NABH mandatory KPIs, RCA/CAPA, FMEA, active HAI surveillance, BMW audits, and WHO safety checklists.',
      },
      {
        title: 'Revenue Cycle & TPA Discipline',
        detail:
          'Worked on BIS 2.0, TMS 2.0, and UTIITSL portals across Private TPAs and government schemes while monitoring IRDAI TAT benchmarks.',
      },
      {
        title: 'Career Focus',
        detail:
          'Seeking a Hospital Operations, Quality Management, or Patient Services Executive role in a structured healthcare organization.',
      },
    ],
  },

  education: [
    {
      id: 'mba-hhm',
      degree: 'MBA, Hospital & Healthcare Management',
      institution: 'Dr. D. Y. Patil Vidyapeeth',
      location: 'Pune, Maharashtra',
      year: '2026',
      scoreLabel: 'CGPA',
      scoreValue: '8.78',
      highlights: [
        'Completed MBA Pilot Research Project on Patient Satisfaction Surveys across 50 inpatients and recently discharged patients.',
        'Completed 2-month Hospital Administration internship at Shri Mahant Indiresh Hospital (1,250-bed NABH & NABL accredited facility).',
      ],
      coursework: [
        'Quality Management in Healthcare Services',
        'Hospital Safety & Risk Management',
        'Indoor & Outdoor Hospital Services',
        'Ancillary Hospital Services',
        'Legal Aspects of Hospital & Health Management',
        'Operations Management',
        'Management Information Systems',
        'Research Methodology',
      ],
    },
    {
      id: 'bsc-zbc',
      degree: 'B.Sc. (Zoology, Botany, Chemistry)',
      institution: 'Maharaja Agrasen Himalayan Garhwal University',
      location: 'Pauri, Uttarakhand',
      year: '2022',
      scoreLabel: 'CGPA',
      scoreValue: '7.68',
      highlights: [
        'Established a strong life-sciences foundation supporting clinical literacy, infection control understanding, and healthcare documentation.',
      ],
      coursework: ['Zoology', 'Botany', 'Chemistry'],
    },
  ],

  experience: [
    {
      id: 'smih-internship',
      role: 'Hospital Administration Intern',
      organization: 'Shri Mahant Indiresh Hospital (SMIH)',
      organizationDescriptor: '1,250-Bed NABH & NABL Accredited Multispecialty Hospital',
      organizationMonogram: 'SMIH',
      location: 'Dehradun, Uttarakhand',
      duration: 'Oct 2026 – Dec 2026',
      tenureNote: '2-Month Hospital Administration Internship',
      overview:
        'Rotated across clinical operations, patient records, cashless revenue cycle, NABH quality & infection control, nursing/pharmacy administration, and diagnostic support services in a high-volume tertiary care hospital.',
      domains: [
        {
          id: 'opd-ipd',
          title: 'OPD & IPD Operations',
          involvementType: 'Hands-on Execution',
          metrics: ['12 registration counters', '65%–75% BOR (60-bed ward)', 'UHID, ALOS & bed turnover'],
          responsibilities: [
            'Mapped outpatient flow across 12 registration counters and UHID generation processes.',
            'Tracked IPD admission-to-discharge workflows, daily bed census (65%–75% BOR in a 60-bed ward), ALOS, and bed turnover indicators.',
          ],
          observed: [],
          keyLearning:
            'Coordinated registration-to-ward handoffs and accurate real-time bed census tracking directly govern patient waiting times and discharge readiness.',
        },
        {
          id: 'emergency',
          title: 'Emergency & Critical Care',
          involvementType: 'Hands-on Support',
          metrics: ['~98 patients/day', 'Red / Yellow / Green triage', '15 BLS & 4 ALS ambulances'],
          responsibilities: [
            'Supported 24/7 Emergency operations averaging approximately 98 patients/day across Red, Yellow, and Green triage zones.',
            'Assisted with Medico-Legal Case (MLC) documentation, shift-wise crash-cart audits, and 15 BLS / 4 ALS ambulance coordination.',
          ],
          observed: [],
          keyLearning:
            'Shift-level crash-cart readiness, clear triage zoning, and disciplined MLC logging protect both patient safety and statutory compliance under high arrival pressure.',
        },
        {
          id: 'mrd-his',
          title: 'MRD & HIS Management',
          involvementType: 'Hands-on Execution',
          metrics: ['2,200–3,000 daily records', '150–250+ daily IPD discharges', '<10–15 min retrieval'],
          responsibilities: [
            'Assisted Medical Records handling 2,200–3,000 daily records and 150–250+ daily IPD discharges.',
            'Covered UHID/MPI deduplication, ICD-10 coding support, <10–15 minute record retrieval tracking, and NABH / DPDP Act 2023 compliance audits.',
          ],
          observed: [],
          keyLearning:
            'Master Patient Index hygiene, timely ICD-10 coding, and DPDP Act 2023 safeguards are foundational to clinical continuity, legal defensibility, and audit readiness.',
        },
        {
          id: 'tpa-billing',
          title: 'TPA, Billing & Government Health Schemes',
          involvementType: 'Hands-on Execution & Process Study',
          metrics: ['1-hr pre-auth / 3-hr discharge TAT', '70%–80% enhancements', '<15% query · 2%–3% deduction'],
          responsibilities: [
            'Processed cashless workflows across Private TPAs, PM-JAY, SGHS, CGHS, CAPF, and ECHS via BIS 2.0, TMS 2.0, and UTIITSL portals.',
            'Monitored IRDAI turnaround time benchmarks (1-hr pre-authorization, 3-hr discharge), 70%–80% enhancements, <15% query rates, and 2%–3% deduction benchmarks.',
            'Conducted an end-to-end process study on cashless pre-authorization and claim workflows to identify TAT bottlenecks and query triggers.',
          ],
          observed: [],
          keyLearning:
            'Complete clinical documentation at admission and proactive enhancement submissions are the primary levers for keeping claim queries below 15% and discharges within IRDAI timelines.',
        },
        {
          id: 'quality-nabh',
          title: 'Quality, NABH & Infection Control',
          involvementType: 'Hands-on Auditing',
          metrics: ['Monthly NABH KPIs', 'CAUTI / CLABSI / VAP / SSI', '4-color BMW & WHO 5 Moments'],
          responsibilities: [
            'Tracked monthly NABH mandatory KPIs, Root Cause Analysis (RCA/CAPA), FMEA, and WHO Surgical Safety checklists.',
            'Conducted active Healthcare-Associated Infection (HAI) surveillance (CAUTI, CLABSI, VAP, SSI), 4-color Bio-Medical Waste (BMW) audits, and WHO 5 Moments hand-hygiene checks.',
          ],
          observed: [],
          keyLearning:
            'Sustainable NABH compliance relies on daily floor-level surveillance and closed-loop CAPA rather than periodic pre-audit checklists.',
        },
        {
          id: 'nursing-pharmacy',
          title: 'Nursing & Pharmacy Administration',
          involvementType: 'Benchmarking & Auditing',
          metrics: ['1:1 ICU / 1:6 general ward', '20%–30% float pool', '2–8°C cold-chain logs'],
          responsibilities: [
            'Benchmarked NABH nurse-to-patient ratios (1:1 ICU/Red Zone, 1:6 general ward), monthly duty rosters, 20%–30% float-pool contingencies, and ISBAR clinical handovers.',
            'Audited ABC/VED/FSN inventory classification, FEFO stock rotation, NDPS/Schedule H1 statutory registers, and 2–8°C cold-chain temperature logs.',
          ],
          observed: [],
          keyLearning:
            'Float-pool staffing buffers and disciplined FEFO/cold-chain inventory controls prevent both shift fatigue and critical medication stock-outs.',
        },
        {
          id: 'diagnostics-support',
          title: 'Diagnostic & Support Services',
          involvementType: 'Workflow Review & Observation',
          metrics: ['NABL (IQC/EQAS)', 'AERB & PC-PNDT', 'CSSD & FSSAI compliance'],
          responsibilities: [],
          observed: [
            'Reviewed Laboratory Information System (LIS) barcoding and NABL Internal Quality Control / External Quality Assessment Scheme (IQC/EQAS) workflows.',
            'Reviewed RIS/PACS imaging operations alongside AERB radiation safety and PC-PNDT statutory compliance protocols.',
            'Observed unidirectional CSSD sterilization flow, terminal bed cleaning standards, dietary/FSSAI logs, and hospital security protocols.',
          ],
          keyLearning:
            'Non-clinical and diagnostic support units—from LIS sample traceability to unidirectional CSSD zoning—quietly anchor clinical turnaround times and infection safety.',
        },
      ],
    },
  ],

  skillGroups: [
    {
      id: 'hospital-operations',
      category: 'Hospital Operations',
      description: 'End-to-end outpatient, inpatient, emergency, records, and inventory workflows.',
      skills: [
        'OPD & IPD Workflow',
        'Bed Management (BOR, ALOS)',
        'Emergency Triage',
        'Medico-Legal Case (MLC)',
        'MRD & HIS Operations',
        'ICD-10 Coding',
        'Nursing Rosters & ISBAR',
        'ABC/VED/FSN & FEFO Inventory',
      ],
    },
    {
      id: 'tpa-revenue-cycle',
      category: 'TPA & Revenue Cycle',
      description: 'Cashless pre-authorization, government scheme portals, and claim compliance.',
      skills: [
        'Cashless Pre-Authorization',
        'IRDAI TAT Compliance',
        'PM-JAY / CGHS / ECHS / SGHS',
        'TMS 2.0 & BIS 2.0',
        'UTIITSL Portal Workflows',
        'Claim Audits',
        'A/R Aging & TDS Reconciliation',
      ],
    },
    {
      id: 'quality-patient-safety',
      category: 'Quality & Patient Safety',
      description: 'Accreditation standards, risk analysis, surveillance, and patient experience.',
      skills: [
        'NABH & NABL Standards',
        'Quality KPIs',
        'RCA / CAPA',
        'FMEA',
        'HAI Surveillance (CAUTI, CLABSI, VAP, SSI)',
        'BMW Management (4-Color Audit)',
        'WHO Safety & Hand Hygiene',
        'Patient Satisfaction Surveys',
      ],
    },
    {
      id: 'research-tools',
      category: 'Research, Compliance & Tools',
      description: 'Primary healthcare research, structured reporting, and cross-functional coordination.',
      skills: [
        'Survey Design',
        'Research Methodology',
        'MS Excel (Data Tabulation & Charts)',
        'Cross-Team Coordination',
        'Clinical Documentation',
        'DPDP Act 2023 Compliance',
      ],
    },
  ],

  projects: [
    {
      id: 'patient-satisfaction-study',
      title: 'Patient Satisfaction Surveys: A Tool for Improving Hospital Services',
      category: 'Quality & Research',
      type: 'MBA Pilot Research Study',
      institution: 'Dr. D. Y. Patil Vidyapeeth, Pune',
      timeframe: 'MBA Project',
      summary:
        'Primary research pilot study surveying 50 inpatients and recently discharged patients to evaluate hospital service quality and identify actionable continuous quality improvement interventions.',
      objective:
        'Measure patient perceptions across six core dimensions of hospital care—medical care, staff behaviour, doctor–patient communication, cleanliness, waiting time, and overall patient experience—and benchmark findings against peer-reviewed healthcare journals and WHO reports.',
      contribution: [
        'Designed and administered structured questionnaires across 50 inpatients and recently discharged patients.',
        'Integrated primary field findings with secondary research from healthcare management journals and World Health Organization (WHO) reports.',
        'Tabulated and analysed survey responses in MS Excel to surface clear satisfaction patterns and recurring service-delivery gaps.',
        'Formulated practical recommendations targeting waiting time reduction, staff communication quality, and overall service efficiency aligned with Continuous Quality Improvement (CQI).',
      ],
      tools: [
        'Survey Design',
        'Structured Questionnaires',
        'MS Excel (Tabulation & Charts)',
        'WHO & Journal Literature Synthesis',
        'Continuous Quality Improvement (CQI)',
      ],
      keyFigures: [
        { label: 'Sample Size', value: '50 Patients' },
        { label: 'Focus Areas', value: '6 Care Dimensions' },
        { label: 'Primary Gaps', value: 'Wait Time & Communication' },
      ],
    },
    {
      id: 'cashless-tat-study',
      title: 'Cashless Pre-Authorization & Claim Workflow Process Study',
      category: 'TPA & Revenue Cycle',
      type: 'Hospital Administration Operational Study',
      institution: 'Shri Mahant Indiresh Hospital (SMIH), Dehradun',
      timeframe: 'Oct 2026 – Dec 2026',
      summary:
        'End-to-end operational process study of cashless pre-authorization and discharge claim workflows across private TPAs and government health schemes to uncover TAT bottlenecks and query triggers.',
      objective:
        'Audit cashless claim lifecycles from pre-authorization through final discharge across BIS 2.0, TMS 2.0, and UTIITSL portals against IRDAI turnaround standards (1-hour pre-authorization and 3-hour final discharge).',
      contribution: [
        'Mapped cashless operational workflows spanning Private TPAs alongside PM-JAY, SGHS, CGHS, CAPF, and ECHS government health schemes.',
        'Monitored portal submissions and turnaround metrics across BIS 2.0, TMS 2.0, and UTIITSL portals against IRDAI TAT benchmarks.',
        'Tracked operational indicators including 70%–80% enhancement patterns, <15% query rates, and 2%–3% deduction benchmarks to isolate avoidable documentation delays and query triggers.',
      ],
      tools: [
        'BIS 2.0 & TMS 2.0',
        'UTIITSL Portal',
        'IRDAI TAT Monitoring',
        'Cashless Claim Audits',
        'Workflow Bottleneck Mapping',
      ],
      keyFigures: [
        { label: 'IRDAI Benchmarks', value: '1-hr Pre-Auth · 3-hr Discharge' },
        { label: 'Query Benchmark', value: '<15% Query Rate' },
        { label: 'Deduction Benchmark', value: '2%–3% Range' },
      ],
    },
  ],

  certifications: {
    // Verified academic modules from Shatak Garg's MBA curriculum (extracted directly from CV).
    academicModules: [
      {
        title: 'Quality Management in Healthcare Services',
        institution: 'Dr. D. Y. Patil Vidyapeeth, Pune',
        year: 'MBA Core Module · 2026',
        focus: 'NABH/NABL frameworks, clinical quality KPIs, RCA/CAPA, and patient safety systems.',
      },
      {
        title: 'Hospital Safety & Risk Management',
        institution: 'Dr. D. Y. Patil Vidyapeeth, Pune',
        year: 'MBA Core Module · 2026',
        focus: 'FMEA, HAI surveillance, bio-medical waste controls, and emergency preparedness.',
      },
      {
        title: 'Indoor & Outdoor Hospital Services',
        institution: 'Dr. D. Y. Patil Vidyapeeth, Pune',
        year: 'MBA Core Module · 2026',
        focus: 'OPD registration flow, IPD admission-to-discharge cycles, BOR, ALOS, and bed turnover.',
      },
      {
        title: 'Ancillary Hospital Services',
        institution: 'Dr. D. Y. Patil Vidyapeeth, Pune',
        year: 'MBA Core Module · 2026',
        focus: 'LIS/RIS diagnostics, CSSD sterilization, pharmacy cold-chain, dietary, and facility support.',
      },
      {
        title: 'Legal Aspects of Hospital & Health Management',
        institution: 'Dr. D. Y. Patil Vidyapeeth, Pune',
        year: 'MBA Core Module · 2026',
        focus: 'MLC protocols, DPDP Act 2023, AERB, PC-PNDT, NDPS/Schedule H1, and statutory records.',
      },
      {
        title: 'Operations Management & Management Information Systems',
        institution: 'Dr. D. Y. Patil Vidyapeeth, Pune',
        year: 'MBA Core Module · 2026',
        focus: 'HIS/MRD workflows, UHID/MPI integrity, TAT optimization, and operational reporting.',
      },
      {
        title: 'Research Methodology',
        institution: 'Dr. D. Y. Patil Vidyapeeth, Pune',
        year: 'MBA Core Module · 2026',
        focus: 'Primary survey design, structured data tabulation, and evidence-backed quality evaluation.',
      },
    ],
    // Add standalone external certifications here when earned (no unverified entries invented).
    // Example entry format:
    // {
    //   title: 'NABH 5th Edition Internal Auditor',
    //   issuer: 'Issuing Organization',
    //   date: 'Month Year',
    //   credentialId: 'ID-12345',
    //   credentialUrl: 'https://...',
    //   certificateFile: 'assets/certificates/certificate.pdf',
    // }
    externalCredentials: [],
  },

  achievements: [
    {
      id: 'mba-cgpa',
      metric: '8.78 CGPA',
      title: 'MBA Academic Distinction',
      context: 'Dr. D. Y. Patil Vidyapeeth, Pune · 2026',
      detail:
        'Graduated in Hospital & Healthcare Management with strong academic standing across quality management, risk management, hospital operations, and healthcare law.',
    },
    {
      id: 'smih-scale',
      metric: '1,250 Beds',
      title: 'Tertiary Multispecialty Hospital Internship',
      context: 'Shri Mahant Indiresh Hospital (SMIH) · NABH & NABL Accredited',
      detail:
        'Completed a 2-month Hospital Administration internship spanning 7 operational, quality, revenue cycle, and clinical support departments.',
    },
    {
      id: 'patient-study',
      metric: '50 Patients',
      title: 'Led Primary Hospital Service Quality Research',
      context: 'MBA Pilot Study · Continuous Quality Improvement',
      detail:
        'Designed and executed a structured patient satisfaction study across inpatients and recently discharged patients to address waiting time and staff communication gaps.',
    },
    {
      id: 'high-volume-ops',
      metric: '2,200–3,000',
      title: 'Daily Medical Records & High-Throughput Exposure',
      context: 'MRD/HIS & 24/7 Emergency Operations at SMIH',
      detail:
        'Assisted MRD workflows handling 2,200–3,000 daily records and 150–250+ daily IPD discharges with <10–15 min retrieval tracking, alongside Emergency operations (~98 patients/day).',
    },
  ],

  interests: {
    // Set showSection to true and populate items once personal interests are added to your CV.
    showSection: false,
    items: [],
  },
};
