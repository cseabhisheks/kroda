export const COMPANY_INFO = {
  name: 'Kroda Infotech Services Pvt. Ltd.',
  shortName: 'KRODA INFOTECH',
  tagline: 'Grow together',
  heroSubtitle: 'Outsourcing, verification and logistics services across India',
  cin: 'U63114HR2024PTC125782',
  phones: ['7011331270', '9599821949'],
  email: 'info@krodainfotech.com',
  careersEmail: 'careers@krodainfotech.com',
  grievanceEmail: 'grievance@krodainfotech.com',
  website: 'https://www.krodainfotech.com',
  registeredOffice:
    'Plot No. 133, 2nd Floor, Sector 9A, near Railway Shuraksha Apartment, Gurgaon, Haryana 122006',
  adminOffice:
    'B6, Hartron Complex, Electronic City, Sector 18, Gurgaon, Haryana 122015',
};

export const HOME_STATS = [
  { value: '5,500+', label: 'people, direct and indirect' },
  { value: '2,500+', label: 'field executives' },
  { value: '8,000+', label: 'pin codes' },
  { value: '2,00,000', label: 'sq. ft. of 3PL warehousing' },
];

export const NETWORK_STATS = [
  { value: '29', label: 'states of operation' },
  { value: '13', label: 'states with warehouses' },
  { value: '300+', label: 'contact centre seats' },
];

export const SERVICE_DIVISIONS = [
  {

    slug: 'contact-centre-solutions',
    title: 'Contact Centre Solutions',
    shortTitle: 'Contact Centre Solutions',
    photoLabel: 'Photo: Contact Centre Operations',
    summary:
      '300+ seat multi-location voice, chat, and email operations converting customer support from a cost centre into a value driver.',
    overview:
      'Kroda Infotech operates scalable inbound and outbound contact centre solutions across multiple Indian locations and regional languages, backed by enterprise firewall/router infrastructure and customizable CRM workflows.',
    highlights: [
      '300+ operational seats across multiple hubs',
      'Multilingual voice, chat, and email coverage',
      'Customizable CRM & real-time MIS reporting',
      'Dedicated QA, compliance, and call monitoring',
    ],
    subServices: [
      {
        slug: 'inbound-support',
        title: 'Inbound Support',
        summary: '24/7 customer care, query resolution, order tracking, and complaint handling.',
        deliverables: ['Dedicated toll-free & helpline desks', 'First-call resolution workflows', 'SLA-backed TAT & CSAT tracking'],
      },
      {
        slug: 'outbound-support',
        title: 'Outbound Support',
        summary: 'Proactive customer outreach, feedback surveys, welcome calls, and renewals.',
        deliverables: ['Automated dialer campaigns', 'Structured call scripting', 'Outcome tagging in client CRM'],
      },
      {
        slug: 'tele-sales',
        title: 'Tele Sales',
        summary: 'High-conversion outbound sales teams for BFSI, telecom, and consumer products.',
        deliverables: ['Lead qualification & pitching', 'Cross-sell and up-sell campaigns', 'Daily conversion & pipeline MIS'],
      },
      {
        slug: 'tele-verification',
        title: 'Tele Verification',
        summary: 'Pre-disbursement and KYC confirmation calls to validate applicant details.',
        deliverables: ['Identity & address confirmation', 'Recorded audit trail', 'Instant discrepancy flagging'],
      },
      {
        slug: 'emi-collection',
        title: 'EMI Collection',
        summary: 'Compliant soft-bucket and reminder calling to improve repayment discipline.',
        deliverables: ['Due-date reminder campaigns', 'Promise-to-pay (PTP) tracking', 'RBI-aligned communication etiquette'],
      },
      {
        slug: 'chat-email-support',
        title: 'Chat & Email Support',
        summary: 'Non-voice omnichannel ticketing for rapid digital customer assistance.',
        deliverables: ['Structured ticket triage', 'SLA response templates', 'Escalation matrix integration'],
      },
      {
        slug: 'customer-retention',
        title: 'Customer Retention',
        summary: 'Win-back and churn-prevention desks proven with leading telecom & DTH brands.',
        deliverables: ['Churn-risk outreach', 'Plan upgrade & loyalty offers', 'Retention analytics reporting'],
      },
    ],
  },
  {

    slug: 'field-verification-collection',
    title: 'Field Verification & Collection',
    shortTitle: 'Field Verification & Collection',
    photoLabel: 'Photo: Field Verification',
    summary:
      'Contact point verification, field investigation, and compliant field collections across 8,000+ pin codes with GPS-stamped app evidence.',
    overview:
      'Our flagship Feet-on-Street (FOS) network of 2,500+ field executives executes residence/business CPV, secured/unsecured loan Field Investigation, and document/EMI pickups through our anti-fraud Android verification platform.',
    highlights: [
      '2,500+ trained field executives across 8,000+ pin codes',
      'In-house Android app with GPS & timestamp watermarks',
      'Fake GPS, gallery lock & camera-tamper protection',
      'Offline submission for low-network regions',
    ],
    subServices: [
      {
        slug: 'address-verification',
        title: 'Address Verification',
        summary: 'Physical residence and business Contact Point Verification (CPV) with geo-tagged photos.',
        deliverables: ['GPS-stamped site photographs', 'Neighbour & landmark checks', 'Same-day / 24-hour TAT reporting'],
      },
      {
        slug: 'field-investigation',
        title: 'Field Investigation',
        summary: 'In-depth FI for secured, unsecured, mortgage, and auto loan underwriting.',
        deliverables: ['Employment & business premise checks', 'Asset & collateral existence checks', 'Backend QC cross-validation'],
      },
      {
        slug: 'document-collection',
        title: 'Document Collection',
        summary: 'Secure doorstep pickup of KYC, loan agreements, NACH mandates, and originals.',
        deliverables: ['Barcoded docket tracking', 'Digital receipt acknowledgement', 'Safe branch handover'],
      },
      {
        slug: 'customer-visit',
        title: 'Customer Visit',
        summary: 'Pre-sanction, post-sanction, and periodic compliance or solar-pump site inspections.',
        deliverables: ['Structured inspection checklists', 'Live visit status on client portal', 'Revisit reminders for locked premises'],
      },
      {
        slug: 'emi-collection',
        title: 'EMI Collection',
        summary: 'Doorstep recovery support, payment link/receipt capture, and asset pickup.',
        deliverables: ['Trained collection executives', 'Instant digital receipting', 'Daily reconciliation MIS'],
      },
    ],
  },
  {

    slug: 'risk-fraud-control',
    title: 'Risk & Fraud Control',
    shortTitle: 'Risk & Fraud Control',
    photoLabel: 'Photo: Risk & Fraud Control',
    summary:
      'Risk Containment Unit (RCU) screening, statutory document validation, and background verification for banks, NBFCs, and enterprises.',
    overview:
      'Our specialized KPO and RCU analysts validate financial and identity documents to help lenders and employers detect misrepresentation before onboarding or disbursement.',
    highlights: [
      'Dedicated Risk Containment Unit (RCU) desks',
      'Multi-layer maker-checker quality control',
      'Identity, financial, and criminal-record screening',
      'Audit-ready discrepancy & fraud-alert reports',
    ],
    subServices: [
      {
        slug: 'pan-verification',
        title: 'PAN Verification',
        summary: 'Authenticity and name-match validation of Permanent Account Number records.',
        deliverables: ['Status & format validation', 'Applicant cross-matching', 'Bulk & real-time case handling'],
      },
      {
        slug: 'aadhaar-validation',
        title: 'Aadhaar Validation',
        summary: 'Compliant identity and demographic verification for KYC and employee onboarding.',
        deliverables: ['Masked Aadhaar handling controls', 'Demographic consistency checks', 'Strict data-privacy compliance'],
      },
      {
        slug: 'bank-statement-validation',
        title: 'Bank Statement Validation',
        summary: 'Forensic review of bank statements for tampering, balance consistency, and cash-flow health.',
        deliverables: ['Font & metadata anomaly checks', 'Salary & EMI bounce pattern review', 'Summary credit-readiness note'],
      },
      {
        slug: 'gst-validation',
        title: 'GST Validation',
        summary: 'Verification of GSTIN status, filing regularity, and business turnover alignment.',
        deliverables: ['Active registration check', 'Filing history verification', 'Address & trade-name match'],
      },
      {
        slug: 'itr-validation',
        title: 'ITR Validation',
        summary: 'Income Tax Return, Form 16, and Form 26AS cross-verification for loan underwriting.',
        deliverables: ['Acknowledgement & income cross-check', 'TDS & Form 26AS reconciliation', 'Flagging altered returns'],
      },
      {
        slug: 'background-verification',
        title: 'Background Verification',
        summary: 'Comprehensive employee and vendor BGV including address, education, and court-record checks.',
        deliverables: ['Prior employment & reference checks', 'Criminal & court-record screening', 'Consolidated green/amber/red report'],
      },
    ],
  },
  {

    slug: 'hrms-payroll-management',
    title: 'HRMS & Payroll Management',
    shortTitle: 'HRMS & Payroll Management',
    photoLabel: 'Photo: HRMS & Payroll',
    summary:
      'End-to-end recruitment, employee lifecycle management, payroll processing, and statutory labour-law compliance.',
    overview:
      'From executive search and turnkey hiring to monthly salary runs and PF/ESIC compliance, Kroda helps organizations scale teams cleanly without administrative overhead.',
    highlights: [
      'Executive search, RPO, and bulk staffing',
      'Automated payroll & reimbursement runs',
      'Full statutory & labour-law compliance',
      'Dedicated HR MIS and grievance support',
    ],
    subServices: [
      {
        slug: 'recruitment',
        title: 'Recruitment',
        summary: 'Candidate sourcing, screening, interview coordination, and permanent/contractual hiring.',
        deliverables: ['Role profiling & talent sourcing', 'Multi-stage screening', 'Turnkey & RPO hiring models'],
      },
      {
        slug: 'employee-management',
        title: 'Employee Management',
        summary: 'Onboarding, attendance tracking, leave administration, and employee records.',
        deliverables: ['Digital onboarding & KYC', 'Attendance & shift integration', 'Exit & full-and-final settlement'],
      },
      {
        slug: 'payroll-processing',
        title: 'Payroll Processing',
        summary: 'Accurate monthly payroll computation, tax deductions, and payslip generation.',
        deliverables: ['Variable pay & overtime calculation', 'TDS & investment declaration checks', 'Bank advice & payslip distribution'],
      },
      {
        slug: 'salary-management',
        title: 'Salary Management',
        summary: 'Structured compensation administration, reimbursements, and arrears processing.',
        deliverables: ['CTC structuring & revisions', 'Expense & claim verification', 'Payroll variance audits'],
      },
      {
        slug: 'compliance-management',
        title: 'Compliance Management',
        summary: 'PF, ESIC, PT, LWF, and labour-law consultancy, audits, and statutory filings.',
        deliverables: ['Monthly statutory challan filings', 'Register maintenance & audits', 'Regulatory liaison support'],
      },
    ],
  },
  {

    slug: 'data-processing-digitization',
    title: 'Data Processing & Digitization',
    shortTitle: 'Data Processing & Digitization',
    photoLabel: 'Photo: Data Processing',
    summary:
      'High-accuracy online/image data entry, database management, document scanning, and structured data processing.',
    overview:
      'We transform high-volume paper forms, scanned images, and unstructured files into clean, searchable, and validated enterprise databases.',
    highlights: [
      'Double-entry & automated quality validation',
      'High-speed OCR & manual indexing',
      'Secure encrypted data transfer protocols',
      'Scalable batch processing for peak loads',
    ],
    subServices: [
      {
        slug: 'online-data-entry',
        title: 'Online Data Entry',
        summary: 'Direct portal and web-application data capture with strict SLA turnaround.',
        deliverables: ['Web-form & CRM population', 'Real-time validation rules', 'Audit-logged accuracy checks'],
      },
      {
        slug: 'image-data-entry',
        title: 'Image Data Entry',
        summary: 'Extracting structured fields from scanned KYC forms, invoices, and cheques.',
        deliverables: ['Handwritten & printed text capture', 'Exception flagging for blurry scans', 'CSV/JSON/XML output formats'],
      },
      {
        slug: 'database-management',
        title: 'Database Management',
        summary: 'Data cleansing, deduplication, enrichment, and master-record maintenance.',
        deliverables: ['Duplicate detection & merging', 'Standardized schema formatting', 'Periodic database hygiene audits'],
      },
      {
        slug: 'document-scanning',
        title: 'Document Scanning',
        summary: 'High-resolution bulk scanning of loan files, medical records, and corporate archives.',
        deliverables: ['Staple removal & document prep', '300+ DPI colour/grayscale scanning', 'OCR text-layer generation'],
      },
      {
        slug: 'data-processing',
        title: 'Data Processing',
        summary: 'Forms processing, catalogue management, e-Book conversion, and MIS compilation.',
        deliverables: ['End-to-end batch transformation', 'Multi-tier QC sampling', 'Scheduled client delivery'],
      },
    ],
  },
  {

    slug: 'document-records-management',
    title: 'Document & Records Management',
    shortTitle: 'Document & Records Management',
    photoLabel: 'Photo: Records Management',
    summary:
      'End-to-end physical and digital records lifecycle: collection, indexing, digitization, Bhiwandi warehouse storage, and retrieval.',
    overview:
      'Our 20,000 sq. ft. dedicated records facility in Bhiwandi (1,25,000 box capacity) features VESDA smoke detection, biometric access control, and barcoded retrieval SLAs.',
    highlights: [
      '1,25,000+ box storage capacity in Bhiwandi, Maharashtra',
      'VESDA early-warning smoke detection & fire suppression',
      'Biometric access control & 24/7 CCTV monitoring',
      'Scan-on-demand & physical retrieval SLAs',
    ],
    subServices: [
      {
        slug: 'document-collection',
        title: 'Document Collection',
        summary: 'Scheduled pickup of physical files and cartons from client branches with chain-of-custody.',
        deliverables: ['Tamper-evident barcoded cartons', 'Signed manifest handover', 'GPS-tracked transit'],
      },
      {
        slug: 'indexing',
        title: 'Indexing',
        summary: 'Metadata tagging by customer ID, loan number, document type, and retention date.',
        deliverables: ['Barcode & box-level mapping', 'Searchable digital catalogue', 'Retention schedule tagging'],
      },
      {
        slug: 'digitization',
        title: 'Digitization',
        summary: 'Converting archived paper records into indexed, searchable digital repositories.',
        deliverables: ['6-step prep-scan-QC workflow', 'Secure DMS-ready PDFs', 'Instant digital access'],
      },
      {
        slug: 'warehouse-storage',
        title: 'Warehouse Storage',
        summary: 'Climate-conscious, pest-controlled, biometric-secured archival racking.',
        deliverables: ['High-density steel racking', 'VESDA & fire-safety compliance', 'Certified shredding on expiry'],
      },
      {
        slug: 'document-retrieval',
        title: 'Document Retrieval',
        summary: 'Rapid physical delivery or scan-on-demand retrieval for audits and legal requests.',
        deliverables: ['Portal-based retrieval requests', 'Express physical dispatch', 'Scan-on-demand within hours'],
      },
    ],
  },
  {

    slug: 'third-party-logistics',
    title: 'Third Party Logistics (3PL)',
    shortTitle: 'Third Party Logistics (3PL)',
    photoLabel: 'Photo: 3PL Warehousing & Delivery',
    summary:
      '2,00,000 sq. ft. of 3PL warehousing across 13 states, last-mile delivery, device reverse logistics, and procurement support.',
    overview:
      'Kroda manages warehousing, inventory handling, route optimization, and doorstep last-mile execution for e-commerce, telecom, and enterprise clients.',
    highlights: [
      '2,00,000 sq. ft. warehousing across 13 states',
      'GPS-tracked fleet & route optimization',
      'Same-day and next-day delivery capabilities',
      'Device pickup & reverse logistics (SoundBox, STB)',
    ],
    subServices: [
      {
        slug: 'warehouse-management',
        title: 'Storage & Operations Warehouse Management',
        summary: 'Inventory inwarding, bin-level storage, pick-pack-dispatch, and WMS integration.',
        deliverables: ['Real-time stock visibility', 'Cycle counts & shrinkage control', 'Cross-docking & staging'],
      },
      {
        slug: 'last-mile-delivery',
        title: 'Last Mile Delivery',
        summary: 'Doorstep B2B and B2C delivery with OTP/photo proof of delivery (POD).',
        deliverables: ['Same-day & next-day urban runs', 'Digital POD & COD reconciliation', 'Route-optimized rider allocation'],
      },
      {
        slug: 'logistics-management',
        title: 'Logistics Management',
        summary: 'End-to-end fleet coordination, reverse logistics, and device-box recovery.',
        deliverables: ['Hub-to-hub linehaul coordination', 'Telecom & fintech device pickup', 'SLA & cost-per-shipment tracking'],
      },
      {
        slug: 'procurement-support',
        title: 'Procurement Support',
        summary: 'Vendor coordination, packaging supply, and regional material distribution.',
        deliverables: ['Vendor sourcing & rate benchmarking', 'Order fulfilment tracking', 'Inventory replenishment alerts'],
      },
    ],
  },
  {

    slug: 'it-financial-services',
    title: 'IT & Financial Services',
    shortTitle: 'IT & Financial Services',
    photoLabel: 'Photo: IT & Financial Services',
    summary:
      'Custom software development, IT infrastructure outsourcing, accounting & bookkeeping, taxation, and financial consulting.',
    overview:
      'We combine technology engineering with disciplined finance and accounting operations—building enterprise portals and managing day-to-day books, tax compliance, and FP&A.',
    highlights: [
      'Custom web portals, CRMs & mobile apps',
      'IT infrastructure, networking & cybersecurity',
      'End-to-end accounting & statutory taxation',
      'Budgeting, forecasting & CFO advisory support',
    ],
    subServices: [
      {
        slug: 'software-development',
        title: 'Software Development',
        summary: 'Custom web applications, client verification portals, CRMs, and API integrations.',
        deliverables: ['Full-stack web & mobile apps', 'Role-based client dashboards', 'Automated reporting pipelines'],
      },
      {
        slug: 'it-outsourcing',
        title: 'IT Outsourcing',
        summary: 'Dedicated IT engineers, helpdesk, network/firewall setup, and cybersecurity support.',
        deliverables: ['L1/L2/L3 infrastructure support', 'Firewall & endpoint security', 'Staff augmentation'],
      },
      {
        slug: 'accounting-bookkeeping',
        title: 'Accounting & Bookkeeping',
        summary: 'Day-to-day ledger maintenance, AP/AR, bank reconciliation, and financial statements.',
        deliverables: ['Monthly trial balance & P&L', 'Vendor & customer reconciliation', 'Audit-ready schedules'],
      },
      {
        slug: 'taxation-services',
        title: 'Taxation Services',
        summary: 'GST returns, TDS filings, corporate tax preparation, and regulatory compliance.',
        deliverables: ['GSTR-1 / GSTR-3B reconciliation', 'Quarterly TDS returns', 'Tax audit documentation'],
      },
      {
        slug: 'financial-consulting',
        title: 'Financial Consulting',
        summary: 'Budgeting, cash-flow forecasting, unit-economics modelling, and process controls.',
        deliverables: ['Annual operating budgets', 'Variance & margin analysis', 'Internal control frameworks'],
      },
    ],
  },
];

export const INDUSTRIES = [
  {
    id: 'financial-services',
    title: 'Financial Services & BFSI',
    summary: 'Banks, NBFCs, fintechs, and housing finance companies.',
    needs: 'High-volume CPV, Field Investigation, RCU fraud screening, EMI collections, and KYC digitization.',
    relevantDivisions: ['Field Verification & Collection', 'Risk & Fraud Control', 'Contact Centre Solutions'],
  },
  {
    id: 'healthcare',
    title: 'Healthcare',
    summary: 'Hospitals, diagnostics chains, and health-tech platforms.',
    needs: 'Patient support desks, medical records digitization, claims data processing, and HR staffing.',
    relevantDivisions: ['Data Processing & Digitization', 'Document & Records Management', 'HRMS & Payroll Management'],
  },
  {
    id: 'ecommerce',
    title: 'E-Commerce & Retail',
    summary: 'Marketplaces, D2C brands, and omnichannel retailers.',
    needs: '3PL warehousing, last-mile delivery, reverse logistics, seller onboarding, and chat/email support.',
    relevantDivisions: ['Third Party Logistics (3PL)', 'Contact Centre Solutions', 'Data Processing & Digitization'],
  },
  {
    id: 'government',
    title: 'Government & Public Sector',
    summary: 'Public utilities, solar/infrastructure programs, and civic agencies.',
    needs: 'Physical site inspections (e.g., solar pumps), large-scale record archiving, and citizen helplines.',
    relevantDivisions: ['Field Verification & Collection', 'Document & Records Management', 'Contact Centre Solutions'],
  },
  {
    id: 'technology',
    title: 'Technology & Telecom',
    summary: 'Telecom operators, payment-device providers, and SaaS firms.',
    needs: 'SoundBox/STB device pickup, customer retention, periodic KYC audits, and IT outsourcing.',
    relevantDivisions: ['Third Party Logistics (3PL)', 'Contact Centre Solutions', 'IT & Financial Services'],
  },
  {
    id: 'manufacturing',
    title: 'Manufacturing & Industrial',
    summary: 'Distribution-heavy manufacturers and B2B suppliers.',
    needs: 'Regional warehousing, procurement support, contract workforce payroll, and financial bookkeeping.',
    relevantDivisions: ['Third Party Logistics (3PL)', 'HRMS & Payroll Management', 'IT & Financial Services'],
  },
];

export const CLIENTS = [
  { name: 'SBI', category: 'Verification & Risk', work: 'CPV and RCU operations across retail lending portfolios.' },
  { name: 'Yes Bank', category: 'Verification & Risk', work: 'Field Investigation across secured, unsecured, and mortgage loans.' },
  { name: 'IDFC FIRST Bank', category: 'Verification & Risk', work: 'Field Investigation across secured, unsecured, and mortgage loans.' },
  { name: 'Airtel', category: 'Verification & Risk', work: 'Periodic verification and subscriber address verification.' },
  { name: 'Reliance Jio', category: 'Logistics & 3PL', work: 'Device box pickup and regional reverse logistics support.' },
  { name: 'TATA Play', category: 'Contact Centre & Logistics', work: 'Customer retention calling and DTH device box pickup.' },
  { name: 'Paytm', category: 'Logistics & Verification', work: 'SoundBox pickup and merchant KYC verification.' },
  { name: 'Ongrid', category: 'Verification & Risk', work: 'Pan-India CPV and Background Verification (BGV) delivery.' },
  { name: 'IDfy', category: 'Verification & Risk', work: 'Physical CPV and BGV execution with digital evidence.' },
  { name: 'AuthBridge', category: 'Verification & Risk', work: 'Field CPV and Background Verification workflows.' },
  { name: 'Adroit – Shriram Finance', category: 'Verification & Risk', work: 'CPV, BGV, and RCU verification support.' },
  { name: 'Muthoot Capital', category: 'Verification & Risk', work: 'Auto-loan Field Investigation and residence checks.' },
  { name: 'Kogta Financial', category: 'Verification & Risk', work: 'Commercial vehicle & auto-loan Field Investigation.' },
  { name: 'ESAF Small Finance Bank', category: 'Verification & Risk', work: 'Field Investigation and RCU for auto loans.' },
  { name: 'Agrim Finance', category: 'Verification & Risk', work: 'Post-disbursement verification and RCU checks.' },
  { name: 'Aspire Finance', category: 'Verification & Risk', work: 'Post-verification and Risk Containment Unit checks.' },
  { name: 'Beetel Teletech', category: 'Logistics & 3PL', work: 'Device box pickup and logistics coordination.' },
  { name: 'Sadbhav Futuretech', category: 'Field Inspection', work: 'On-ground solar-pump site inspection and reporting.' },
  { name: 'Parishram', category: 'Verification & Risk', work: 'CPV and Background Verification field execution.' },
];

export const BUILTIN_TECHNOLOGIES = [
  {
    id: 'android-verification',
    title: 'Android Verification Platform',
    homeLabel: 'In-house apps with anti-fraud features',
    description:
      'Purpose-built mobile app for our 2,500+ field executives with GPS watermarking, gallery lock, and anti-spoofing controls.',
    linkLabel: 'View 10-step workflow',
    linkTo: '/technology/verification-platform',
  },
  {
    id: 'client-portals',
    title: 'In-House Client Portals',
    homeLabel: 'In-house portals with client visibility',
    description:
      'Real-time case allocation, live visit tracking, SLA/TAT dashboards, and instant PDF/Excel report downloads for banks and NBFCs.',
    linkLabel: 'Request portal demo',
    linkTo: '/request-a-quote',
  },
  {
    id: 'contact-centre-crm',
    title: 'Contact Centre IT & CRM',
    homeLabel: 'Customizable CRM development',
    description:
      'Customizable CRM workflows, enterprise firewall/router architecture, and dialer integrations for 300+ contact centre seats.',
    linkLabel: 'Explore Contact Centre',
    linkTo: '/services/contact-centre-solutions',
  },
];

export const LEADERSHIP = [
  { name: 'Rakhi Kumari', role: 'Founder & Director', focus: 'Corporate governance, strategic partnerships, and national expansion.' },
  { name: 'Ashish Gupta', role: 'Chief Executive Officer (CEO)', focus: 'Overall business strategy, enterprise client relationships, and service delivery.' },
  { name: 'Dilip Kumar', role: 'Chief Operating Officer (COO)', focus: 'Pan-India field operations, 3PL warehousing, and SLA performance.' },
  { name: 'Abhishek Kumar', role: 'Chief Financial Officer (CFO)', focus: 'Financial governance, treasury, taxation, and commercial structuring.' },
  { name: 'Vibha Yadav', role: 'Chief People Officer (CPO)', focus: 'Workforce scaling, HR compliance, training, and Life at Kroda.' },
  { name: 'B. Chetan', role: 'Business Head – West & South', focus: 'Regional operations, banking/NBFC account delivery, and network growth.' },
  { name: 'Akhilesh Yadav', role: 'Senior Manager – IT', focus: 'In-house verification apps, client portals, CRM, and infrastructure security.' },
];

export const CORE_VALUES = [
  {
    title: 'Integrity & Compliance',
    description: 'Zero-tolerance approach to data tampering, backed by GPS-locked evidence and strict KYC confidentiality.',
  },
  {
    title: 'Client-First Execution',
    description: 'Every workflow, SLA, and reporting format is tailored to the client’s operational reality.',
  },
  {
    title: 'Operational Excellence',
    description: 'Maker-checker quality control and continuous TAT monitoring across every pin code and seat.',
  },
  {
    title: 'Technology-Enabled Trust',
    description: 'In-house Android apps, portals, and CRM systems give clients real-time visibility without blind spots.',
  },
  {
    title: 'People & Accountability',
    description: 'Investing in training, safety, and recognition for our 5,500+ direct and indirect workforce.',
  },
];

export const WHY_CHOOSE_US = [
  {
    title: 'Tailored Solutions',
    description: 'Processes, SLAs, and reporting formats customized to each bank, NBFC, or enterprise.',
  },
  {
    title: 'Experienced Leadership & Team',
    description: 'Domain specialists across BPO, KPO, RCU, 3PL warehousing, and financial services.',
  },
  {
    title: 'Cost Efficiency',
    description: 'Convert fixed overhead into predictable, outcome-linked operational costs.',
  },
  {
    title: 'Technology Driven',
    description: 'Proprietary verification apps with anti-fraud GPS/camera locks and live client portals.',
  },
  {
    title: 'Pan-India Scalability',
    description: 'Rapidly ramp seats, field executives, or warehouse capacity across 29 states and 8,000+ pin codes.',
  },
];

export const APPROACH_STEPS = [
  {
    step: '01',
    title: 'Consultation',
    description: 'Understand your business model, verification/operational challenges, target pin codes, and SLA expectations.',
  },
  {
    step: '02',
    title: 'Strategy Development',
    description: 'Design the SOP, quality-control matrix, escalation path, and technology integration plan.',
  },
  {
    step: '03',
    title: 'Implementation',
    description: 'Deploy trained teams, configure portal/app workflows, and run pilot batches with maker-checker audits.',
  },
  {
    step: '04',
    title: 'Ongoing Support & Optimization',
    description: 'Track TAT, accuracy, and cost metrics continuously through MIS dashboards and governance reviews.',
  },
];
