export type Locale = 'en' | 'bn';

export interface MetricItem {
  value: string;
  label: string;
}

export interface ProfileFact {
  term: string;
  detail: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  items: string[];
}

export interface ProjectHighlight {
  id: string;
  tabLabel: string;
  organization: string;
  period: string;
  metric: string;
  title: string;
  summary: string;
  scopePoints: string[];
  standards: string[];
  outcome: string;
}

export type EngagementType =
  | 'Short-term project'
  | 'Contract'
  | 'Remote'
  | 'Self-Employed';

export interface ExperienceItem {
  id: string;
  organization: string;
  engagementType: EngagementType;
  period: string;
  role: string;
  highlights: string[];
}

export interface CertificationItem {
  issuer: string;
  title: string;
  detail?: string;
  certificateUrl?: string;
  credentialId?: string;
  issuedDate?: string;
}

export interface WebProjectItem {
  id: string;
  name: string;
  category: string;
  categoryBn: string;
  subtitle: string;
  subtitleBn: string;
  url: string;
  imageSrc?: string;
  imageAlt?: string;
  tags: string[];
  tagsBn: string[];
}

export interface PublishedGuideItem {
  id: string;
  title: string;
  titleBn: string;
  subtitle: string;
  subtitleBn: string;
  category: string;
  categoryBn: string;
  summary: string;
  summaryBn: string;
  url: string;
  penName: string;
  primaryAuthor: string;
  coverSrc: string;
  coverAlt: string;
  coverAltBn: string;
}

export interface TranscriptionTurn {
  id: string;
  timestampRaw: string;
  timestampAudited: string;
  speakerRaw: string;
  speakerAudited: string;
  textRaw: string;
  textAudited: string;
  qaIssues: string[];
  qaIssuesBn: string[];
  hasFix: boolean;
}

export interface AudioTranscriptionQaSample {
  id: string;
  title: string;
  titleBn: string;
  context: string;
  contextBn: string;
  durationLabel: string;
  durationLabelBn: string;
  isIllustrative: true;
  turns: TranscriptionTurn[];
  auditChecklist: string[];
  auditChecklistBn: string[];
  summaryNote: string;
  summaryNoteBn: string;
}

export interface ResearchEvidenceHop {
  id: string;
  hopNumber: string;
  pivotLabel: string;
  pivotLabelBn: string;
  searchPivot: string;
  searchPivotBn: string;
  finding: string;
  findingBn: string;
  sourceName: string;
  sourceDetail: string;
  sourceDetailBn: string;
  verificationCheck: string;
  verificationCheckBn: string;
}

export interface ResearchFailureMode {
  id: string;
  label: string;
  labelBn: string;
  naiveFailure: string;
  naiveFailureBn: string;
  verifiedReality: string;
  verifiedRealityBn: string;
}

export interface WebResearchBenchmarkSample {
  id: string;
  title: string;
  titleBn: string;
  context: string;
  contextBn: string;
  metaBadge: string;
  metaBadgeBn: string;
  domainLabel: string;
  domainLabelBn: string;
  anchorFact: string;
  anchorFactBn: string;
  prompt: string;
  promptBn: string;
  groundTruthAnswer: string;
  groundTruthAnswerBn: string;
  groundTruthMeta: string;
  groundTruthMetaBn: string;
  difficultyNote: string;
  difficultyNoteBn: string;
  hops: ResearchEvidenceHop[];
  failureModes: ResearchFailureMode[];
  auditChecklist: string[];
  auditChecklistBn: string[];
  summaryNote: string;
  summaryNoteBn: string;
}

export type VideoTrackCategory = 'vehicle' | 'pedestrian' | 'cyclist' | 'signal';

export interface VideoTrackBox {
  trackId: string;
  label: string;
  labelBn: string;
  category: VideoTrackCategory;
  x: number;
  y: number;
  w: number;
  h: number;
  attributes: { key: string; keyBn: string; value: string; valueBn: string }[];
  qaStatus: 'verified' | 'flagged';
  qaNote: string;
  qaNoteBn: string;
  badgeAnchor?: 'top' | 'right' | 'bottom';
}

export interface VideoKeyframe {
  id: string;
  frameNumber: number;
  timecode: string;
  seconds: number;
  label: string;
  labelBn: string;
  imageSrc: string;
  imageAlt: string;
  summary: string;
  summaryBn: string;
  tracks: VideoTrackBox[];
}

export interface VideoTimelineSegment {
  id: string;
  trackId: string;
  trackName: string;
  trackNameBn: string;
  category: VideoTrackCategory;
  startSec: number;
  endSec: number;
  eventLabel: string;
  eventLabelBn: string;
  keyframeIndex: number;
  qaFlagged?: boolean;
}

export interface VideoAnnotationSample {
  id: string;
  title: string;
  titleBn: string;
  context: string;
  contextBn: string;
  metaBadge: string;
  metaBadgeBn: string;
  width: number;
  height: number;
  durationSec: number;
  fps: number;
  totalFrames: number;
  keyframes: VideoKeyframe[];
  segments: VideoTimelineSegment[];
  qaChecklist: string[];
  qaChecklistBn: string[];
  summaryNote: string;
  summaryNoteBn: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
}

export interface LanguageItem {
  language: string;
  level: string;
  scope: string;
}

export interface InterestGroup {
  id: string;
  title: string;
  items: string[];
}

export interface ContactInfo {
  location: string;
  arrangement: string;
  availability: string;
  email: string;
  linkedinUrl: string;
  linkedinDisplay: string;
  portfolioUrl: string;
  portfolioDisplay: string;
  whatsappUrl: string;
  whatsappDisplay: string;
}

export interface RlhfRubricScore {
  criterion: string;
  criterionBn: string;
  scoreA: number;
  scoreB: number;
}

export interface RlhfSample {
  id: string;
  tabLabel: string;
  tabLabelBn: string;
  category: string;
  categoryBn: string;
  isIllustrative: true;
  prompt: string;
  criteria: string[];
  criteriaBn: string[];
  responseA: string;
  responseB: string;
  preferred: 'A' | 'B';
  scores: RlhfRubricScore[];
  rationale: string;
  rationaleBn: string;
}

export interface ContactFormValues {
  name: string;
  email: string;
  engagement: string;
  message: string;
}

export interface ContactFormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export interface TaskVolumeItem {
  id: string;
  label: string;
  labelBn: string;
  source: string;
  sourceBn: string;
  count: number;
  note?: string;
  noteBn?: string;
}

export interface WorkflowStep {
  id: string;
  stepNumber: string;
  title: string;
  titleBn: string;
  shortTitle: string;
  shortTitleBn: string;
  summary: string;
  summaryBn: string;
  checks: string[];
  checksBn: string[];
  output: string;
  outputBn: string;
}

export interface RegionalLanguageRow {
  variant: string;
  variantBn: string;
  proficiency: string;
  proficiencyBn: string;
  focus: string;
  focusBn: string;
}

export interface RecruiterFaqItem {
  id: string;
  question: string;
  questionBn: string;
  answer: string;
  answerBn: string;
}

export interface RetouchingSample {
  id: string;
  tabLabel: string;
  tabLabelBn: string;
  discipline: string;
  disciplineBn: string;
  title: string;
  titleBn: string;
  summary: string;
  summaryBn: string;
  beforeSrc: string;
  afterSrc: string;
  beforeAlt: string;
  afterAlt: string;
  isIllustrative: true;
  techniques: string[];
  techniquesBn: string[];
  qaChecks: string[];
  qaChecksBn: string[];
}

export type AnnotationCategory =
  | 'vehicle'
  | 'person'
  | 'signal'
  | 'object'
  | 'ppe'
  | 'safety';

export interface AnnotationAttribute {
  key: string;
  keyBn: string;
  value: string;
  valueBn: string;
}

export interface AnnotationBox {
  id: string;
  label: string;
  labelBn: string;
  category: AnnotationCategory;
  x: number;
  y: number;
  w: number;
  h: number;
  attributes: AnnotationAttribute[];
  qaStatus: 'verified' | 'flagged';
  qaNote: string;
  qaNoteBn: string;
  badgeLabel?: string;
  badgeAnchor?: 'top' | 'right' | 'bottom';
}

export interface ImageAnnotationSample {
  id: string;
  tabLabel: string;
  tabLabelBn: string;
  discipline: string;
  disciplineBn: string;
  title: string;
  titleBn: string;
  summary: string;
  summaryBn: string;
  imageSrc: string;
  imageAlt: string;
  width: number;
  height: number;
  isIllustrative: true;
  boxes: AnnotationBox[];
  qaSummary: string[];
  qaSummaryBn: string[];
}

export const PORTFOLIO_PROFILE = {
  initials: 'MI',
  name: 'Md Mozaharul Islam',
  availabilityBanner:
    'Dhaka, Bangladesh · Remote · Immediately available · 40+ hrs/week',
  headlineRoles: [
    'AI TRAINING & DATA QUALITY SPECIALIST',
    'BENGALI LANGUAGE EXPERT',
  ],
  leadSummary:
    'AI Training and Data Quality Specialist with five years of project-based experience (2022–2026) in RLHF, rubric-based LLM evaluation, multimodal annotation, Image QA, transcription QA, and Bengali localization. Completed 9,478 documented item tasks (plus 50 hours of transcription): reviewed 3,078 Bengali sentences (91% accuracy), 2,500 Bengali SMS QA submissions (95% accuracy), 2,400 audio/video/multimodal tasks, 1,500 AI-generated response evaluations (84% accuracy), and 50 hours of audio transcription QA (90% QA pass rate).',
  resumePdfUrl: './Md_Mozaharul_Islam_Resume.pdf',
  resumePdfFilename: 'Md_Mozaharul_Islam_Resume.pdf',
  portraitPrimarySrc: './profile.png',
  portraitFallbackSrc: './profile.png',
  contact: {
    location: 'Dhaka, Bangladesh',
    arrangement: 'Remote opportunities',
    availability: 'Immediately available · 40+ hours per week · UTC+6',
    email: 'mozahar34@gmail.com',
    linkedinUrl: 'https://www.linkedin.com/in/mdmozaharulislam/',
    linkedinDisplay: 'linkedin.com/in/mdmozaharulislam',
    portfolioUrl: 'https://mozahar34.github.io/portfolio/',
    portfolioDisplay: 'mozahar34.github.io/portfolio',
    whatsappUrl: 'https://wa.me/8801714425644',
    whatsappDisplay: '+880 1714-425644',
  } satisfies ContactInfo,
  metrics: [
    { value: '5 Years', label: 'Project-based experience (2022–2026)' },
    { value: '2,500', label: 'Bengali SMS QA · 95% accuracy' },
    { value: '2,400', label: 'Audio, video & multimodal QA tasks' },
    { value: '1,500', label: 'AI responses evaluated · 84% accuracy' },
  ] satisfies MetricItem[],
  projectMetricsNote:
    'Task volumes are approximate totals compiled from completed project assignments: 90% QA pass rate (Appen Experts, 50 hrs), 95% QA accuracy (TELUS Digital, 2,500 SMS), 84% accuracy (Outlier, 1,500 evaluations), and 91% accuracy (RWS, 3,078 Bengali sentences).',
  summaryParagraphs: [
    'AI Training and Data Quality Specialist with five years of project-based experience (2022–2026) in RLHF, rubric-based LLM evaluation, multimodal annotation, Image QA, transcription QA, and Bengali localization.',
    'Completed 200+ freelance jobs across 100+ projects and 9,478 documented item tasks (plus 50 hours of audio transcription): reviewed 3,078 Bengali sentences (91% accuracy); reviewed approximately 2,500 Bengali SMS QA submissions (95% accuracy); completed 2,400 audio, video, and multimodal annotation/QA tasks alongside 1,500 AI-generated response evaluations (84% accuracy); and audited 50 hours of audio transcription (90% QA pass rate).',
    'Skilled in rubric-based scoring, evidence-based rationales, taxonomy-driven labeling, linguistic QA, and privacy-aware data handling. Holds a B.Sc. in Computer Science and Engineering (BRAC University, 2020) and is immediately available for remote opportunities (40+ hours/week, UTC+6).',
  ],
  profileFacts: [
    { term: 'Location', detail: 'Dhaka, Bangladesh (UTC+6)' },
    { term: 'Work Arrangement', detail: 'Remote opportunities' },
    { term: 'Availability', detail: 'Immediate · 40+ hrs/week' },
    { term: 'Experience', detail: '2022–2026 (5 years)' },
    { term: 'Degree', detail: 'B.Sc. in CSE, BRAC University (2020)' },
    { term: 'Bengali', detail: 'Native (BD & IN variants)' },
    { term: 'English', detail: 'Advanced (US, UK & AU usage)' },
    { term: 'Safety Certification', detail: '100% (OneForma, Aug 2026)' },
  ] satisfies ProfileFact[],
  platforms: [
    'Outlier',
    'OneForma',
    'Scale AI',
    'RWS TrainAI',
    'Appen Experts',
    'TELUS Digital',
    'Mindrift',
    'AfterQuery',
    'Microsoft Excel',
    'Word',
    'Google Sheets',
    'Google Docs',
    'SQL',
    'Canva',
  ],
  skillGroups: [
    {
      id: 'ai-eval-rlhf',
      title: 'AI Model Evaluation & RLHF',
      items: [
        'LLM response evaluation',
        'Rubric-based scoring',
        'Response ranking',
        'Side-by-side model comparison',
        'Prompt and instruction-following assessment',
        'Factuality, relevance, clarity, completeness, and contextual accuracy',
        'AI safety and harmful-content review',
        'Evidence-based scoring rationales',
      ],
    },
    {
      id: 'multimodal-annotation',
      title: 'Multimodal Annotation & Data QA',
      items: [
        'Text, audio, video, and image annotation',
        'Temporal video event segmentation & object tracking (track-ID consistency)',
        'Multimodal content review',
        'Image segmentation',
        'Data labeling and classification',
        'Taxonomy application',
        'Annotation validation',
        'Label accuracy',
        'Dataset completeness, consistency, and quality audits',
      ],
    },
    {
      id: 'speech-transcription',
      title: 'Speech, Audio & Transcription QA',
      items: [
        'Bengali speech transcription review',
        'Transcript verification',
        'Speaker-turn tagging',
        'Disfluency and background-noise notation',
        'Timing alignment',
        'Punctuation and formatting checks',
        'Source-audio fidelity',
        'Transcription guideline compliance',
      ],
    },
    {
      id: 'bengali-localization',
      title: 'Bengali Localization & Linguistic Evaluation',
      items: [
        'Bangladeshi and Indian Bengali language evaluation',
        'Translation review and post-editing',
        'Grammar and terminology validation',
        'Meaning preservation',
        'Cultural and contextual accuracy',
        'Naturalness, readability, and regional usage assessment',
        'English content review (US, UK, and Australian usage)',
      ],
    },
    {
      id: 'qc-research',
      title: 'Quality Control, Research & Guideline Execution',
      items: [
        'Detailed guideline interpretation',
        'Instruction and acceptance-criteria compliance',
        'Systematic error identification',
        'Fact-checking and online research',
        'Privacy and PII-redaction awareness',
        'Confidentiality',
        'Document review',
        'Data entry',
        'Consistent quality across repetitive tasks',
      ],
    },
    {
      id: 'image-qa',
      title: 'Image QA & Visual Review',
      items: [
        'Image annotation & visual QA checks',
        'Bounding-box tightness & edge accuracy',
        'Attribute tagging & taxonomy compliance',
        'Occlusion & truncation flag verification',
        'Image Editing QA & retouching review',
        'Artifact, halo & seam inspection',
        'Lighting, shadow & color consistency',
        'Guideline-based visual defect reporting',
      ],
    },
  ] satisfies SkillGroup[],
  projectHighlights: [
    {
      id: 'transcription-qa',
      tabLabel: 'Transcription QA',
      organization: 'Appen Experts · Short-term project',
      period: 'Oct 2026 – Dec 2026',
      metric: '50 hrs · 90% pass',
      title: 'Audio Transcription Quality Assurance',
      summary:
        'Audited 50 hours of audio transcription for an AI training project, checking completeness, linguistic accuracy, timing alignment, punctuation, and formatting against project-specific quality standards, achieving a 90% QA pass rate.',
      scopePoints: [
        'Audited 50 hours of audio transcription for completeness, linguistic accuracy, timing alignment, punctuation, and formatting.',
        'Verified speaker-turn labels and applied required notation for disfluencies and background noise to accurately reflect source audio.',
        'Flagged recurring timing, notation, and formatting inconsistencies prior to delivery, achieving a 90% QA pass rate across audited submissions.',
      ],
      standards: [
        '90% QA pass rate across audited batches',
        'Speaker-turn label verification',
        'Disfluency & background-noise notation',
      ],
      outcome:
        'Achieved a 90% QA pass rate while maintaining consistent transcript quality and source-audio fidelity across all audited project submissions.',
    },
    {
      id: 'sms-data-qa',
      tabLabel: 'Bengali SMS QA',
      organization: 'TELUS Digital AI Community · Contract',
      period: 'Aug 2026 – Oct 2026',
      metric: '2,500 tasks · 95%',
      title: 'SMS Data Collection Quality Assurance',
      summary:
        'Reviewed 2,500 Bengali SMS data QA tasks for completeness, formatting, grammatical accuracy, natural phrasing, and instruction compliance, with a reported project accuracy rate of 95%.',
      scopePoints: [
        'Audited approximately 2,500 Bengali SMS data-collection submissions against accuracy, completeness, formatting, and project-guideline requirements.',
        'Conducted QA reviews and provided actionable feedback to maintain approximately 95% submission accuracy across reviewed batches.',
        'Completed selfie and video data-collection submissions under strict privacy, framing, lighting, and guideline-compliance quality standards.',
      ],
      standards: [
        '95% reported QA accuracy rate',
        'Privacy & PII-redaction compliance',
        'Bangladeshi & Indian Bengali authenticity',
      ],
      outcome:
        'Delivered privacy-compliant, linguistically natural SMS submissions meeting project instructions at 95% reported QA accuracy.',
    },
    {
      id: 'rlhf-multimodal',
      tabLabel: 'RLHF & Multimodal',
      organization: 'Outlier · Remote',
      period: 'Jan 2026 – Jul 2026',
      metric: '3,900 items · 84%',
      title: 'AI Data Annotation & Rubric-Based LLM Evaluation',
      summary:
        'Completed 2,000 audio annotations, 200 video annotations, and 200 multimodal data QA tasks alongside evaluating 1,500 AI-generated responses at 84% accuracy using structured rubrics and side-by-side model comparisons.',
      scopePoints: [
        'Completed 2,000 audio annotations, 200 video annotations (temporal event segmentation, frame-level object tracking, track-ID persistence, and state transitions), and 200 multimodal data QA tasks following task-specific taxonomies and acceptance criteria.',
        'Evaluated 1,500 AI-generated responses across general knowledge, conversational dialogue, instruction following, and Bengali–English localization and translation tasks, maintaining 84% accuracy.',
        'Wrote concise, evidence-based scoring rationales identifying strengths, errors, omissions, and deviations from task requirements.',
      ],
      standards: [
        '84% reported evaluation accuracy',
        'Taxonomy-based labeling & acceptance criteria',
        'Side-by-side RLHF model comparison',
      ],
      outcome:
        'Maintained 84% accuracy, consistent label quality, and guideline-aligned RLHF evaluation across multimodal and bilingual tasks.',
    },
  ] satisfies ProjectHighlight[],
  experiences: [
    {
      id: 'appen-experts',
      organization: 'Appen Experts',
      engagementType: 'Short-term project',
      period: 'Oct 2026 – Dec 2026',
      role: 'Quality Assurance Specialist',
      highlights: [
        'Audited 50 hours of audio transcription for an AI training project, checking completeness, linguistic accuracy, timing alignment, punctuation, and formatting against project-specific quality standards.',
        'Verified speaker-turn labels and applied required notation for disfluencies and background noise so transcripts accurately reflected source audio and annotation instructions.',
        'Flagged recurring timing, notation, and formatting inconsistencies prior to delivery, achieving a 90% QA pass rate across audited submissions.',
      ],
    },
    {
      id: 'telus-digital',
      organization: 'TELUS Digital AI Community',
      engagementType: 'Contract',
      period: 'Aug 2026 – Oct 2026',
      role: 'Data Specialist',
      highlights: [
        'Audited approximately 2,500 Bengali SMS data-collection submissions against accuracy, completeness, formatting, and project-guideline requirements.',
        'Conducted QA reviews and provided actionable feedback to maintain approximately 95% submission accuracy across reviewed batches.',
        'Completed selfie and video data-collection submissions under strict privacy, framing, lighting, and guideline-compliance quality standards.',
      ],
    },
    {
      id: 'outlier',
      organization: 'Outlier',
      engagementType: 'Remote',
      period: 'Jan 2026 – Jul 2026',
      role: 'Data Specialist',
      highlights: [
        'Completed 2,000 audio annotations, 200 video annotations (temporal action/event labeling, keyframe bounding-box tracking, occlusion and signal-state QA), and 200 multimodal data QA tasks using task-specific taxonomies, labeling rules, and acceptance criteria.',
        'Evaluated 1,500 AI-generated responses across general knowledge, conversational dialogue, instruction following, and Bengali–English localization and translation tasks, maintaining 84% accuracy.',
        'Used structured rubrics and side-by-side model comparisons to assess factual accuracy, relevance, clarity, completeness, contextual consistency, and instruction adherence.',
        'Wrote concise, evidence-based scoring rationales identifying strengths, errors, omissions, and deviations from task requirements to support RLHF evaluation.',
        'Reviewed multimodal content and annotation outputs for label accuracy, consistency, completeness, and alignment with project guidelines.',
      ],
    },
    {
      id: 'rws',
      organization: 'RWS',
      engagementType: 'Contract',
      period: 'Jul 2025 – Dec 2025',
      role: 'Language Specialist',
      highlights: [
        'Reviewed 3,078 Bengali sentences across source and translated content for grammar, linguistic accuracy, clarity, terminology, and cultural relevance (Bangladeshi and Indian Bengali usage), achieving 91% accuracy.',
        'Performed terminology validation, localization checks, and post-editing to resolve language inconsistencies and improve naturalness, readability, and suitability.',
        'Checked translated materials for meaning preservation, contextual accuracy, consistent language usage, and alignment with localization requirements.',
      ],
    },
    {
      id: 'self-employed',
      organization: 'Self-Employed',
      engagementType: 'Self-Employed',
      period: 'Jan 2022 – Present',
      role: 'Training Specialist',
      highlights: [
        'Delivered 200+ short- and long-term freelance jobs across 100+ projects, onboarding quickly to client-specific guidelines, rubrics, and turnaround deadlines.',
        'Performed image annotation and visual QA checks—verifying bounding-box tightness, attribute tags, and image-editing/retouching defects against project specifications.',
        'Executed online research, fact-checking, document review, and structured data-entry deliverables with consistent accuracy, confidentiality, and PII awareness.',
        'Supported client-specific Bengali chatbot dialogue, prompt, and text-review tasks across Bangladeshi and Indian variants when outside primary platform contracts.',
      ],
    },
  ] satisfies ExperienceItem[],
  certifications: [
    {
      issuer: 'OneForma',
      title: 'Harmful Content Conformity Certification',
      detail: '100% score · Aug 2026',
    },
    {
      issuer: 'OneForma Community',
      title: 'AI Expert Foundations Pathway',
      detail: 'Oct 2026',
      issuedDate: 'October 17, 2026',
      credentialId: 'qgz9lge0u9',
      certificateUrl:
        'https://community.oneforma.com/public/certificate/qgz9lge0u9',
    },
    {
      issuer: 'Mercor',
      title: 'Introduction to AI Agent',
      detail: 'Oct 2026',
      issuedDate: 'October 10, 2026',
      credentialId: 'MRC-2026-T2CRV6JD',
      certificateUrl: 'https://work.mercor.com/learn/verify/MRC-2026-T2CRV6JD',
    },
    {
      issuer: 'Sovrano AI',
      title: 'AI Training and Evaluation: The Basics',
      detail: 'Dec 2026',
      issuedDate: 'December 14, 2026',
      credentialId: 'SOV-S35HSAAE',
      certificateUrl:
        'https://app.sovrano.ai/certificate?certId=SOV-S35HSAAE&utm_source=user&utm_medium=referral&utm_campaign=certificateShare',
    },
    {
      issuer: 'Corpshore AI',
      title:
        'English (International Standard) Reading and Usage Skill Assessment Certificate',
      detail: '98% score · Oct 2026',
      issuedDate: 'October 27, 2026',
      credentialId: 'JW-2026-0F926338',
      certificateUrl:
        'https://platform.corpshore.ai/api/certificate/JW-2026-0F926338',
    },
    {
      issuer: 'University of Helsinki & MinnaLearn',
      title: 'Elements of AI',
      detail: '2 ECTS · Dec 2026',
      issuedDate: 'December 26, 2026',
      credentialId: 'nfqukgpx8v',
      certificateUrl: 'https://certificates.mooc.fi/validate/nfqukgpx8v',
    },
  ] satisfies CertificationItem[],
  certificationsNote:
    'Completed 60+ certifications and assessments in total across AI training, data annotation, language evaluation, and project-specific platform requirements (approximate total).',
  education: [
    {
      degree: 'B.Sc. in Computer Science and Engineering',
      institution: 'BRAC University',
      period: '2016–2020',
    },
    {
      degree: 'Higher Secondary Certificate (HSC), Science',
      institution: 'Gaibandha Government College',
      period: '2013–2015',
    },
    {
      degree: 'Secondary School Certificate (SSC), Science',
      institution: 'Bazarpara High School',
      period: '2012–2013',
    },
  ] satisfies EducationItem[],
  languages: [
    {
      language: 'Bengali',
      level: 'Native',
      scope:
        'Reading, writing, localization, and review across Bangladeshi and Indian variants',
    },
    {
      language: 'English',
      level: 'Advanced',
      scope:
        'Reading, writing, evaluation, and QA across US, UK, and Australian usage',
    },
  ] satisfies LanguageItem[],
  interestGroups: [
    {
      id: 'ai-eval-responsible',
      title: 'AI Evaluation & Responsible AI',
      items: [
        'RLHF',
        'Rubric-based LLM evaluation',
        'Conversational AI and chatbot response assessment',
        'AI safety',
        'Harmful-content evaluation',
        'Bias awareness and responsible data practices',
      ],
    },
    {
      id: 'multimodal-speech',
      title: 'Multimodal & Speech AI',
      items: [
        'Multimodal AI data annotation and quality assurance across audio, video, image, and text',
        'Image Editing QA',
        'Speech and transcription QA',
        'Audio AI workflows',
      ],
    },
    {
      id: 'language-data-quality',
      title: 'Language Technology & Data Quality',
      items: [
        'Bengali NLP and low-resource language AI',
        'Bengali language technology and localization',
        'Linguistic data quality',
        'Privacy-aware data collection',
        'Quality assurance and dataset standards',
      ],
    },
  ] satisfies InterestGroup[],
};

export const WEB_PROJECTS: WebProjectItem[] = [
  {
    id: 'kidol',
    name: 'KidOL',
    category: 'Live Web Project',
    categoryBn: 'লাইভ ওয়েব প্রজেক্ট',
    subtitle:
      'Original watercolor storybook art & expressive voice narration for kids.',
    subtitleBn:
      'শিশুদের জন্য মৌলিক জলরঙের গল্পের বইয়ের শিল্পকর্ম ও অভিব্যক্তিপূর্ণ কণ্ঠে গল্প পাঠ।',
    url: 'https://mozahar34.github.io/kidol/',
    imageSrc: './kidol-emblem.png',
    imageAlt:
      'KidOL emblem — playful illustrated kids with a graduation cap, open storybook, and star',
    tags: ['Storybook Web App', 'Watercolor Art', 'Voice Narration'],
    tagsBn: ['গল্পের ওয়েব অ্যাপ', 'জলরঙ শিল্পকর্ম', 'ভয়েস ন্যারেশন'],
  },
];

export const PUBLISHED_GUIDES: PublishedGuideItem[] = [
  {
    id: 'no-code-ai-trainer-playbook',
    title: 'The No-Code AI Trainer’s Playbook',
    titleBn: 'The No-Code AI Trainer’s Playbook',
    subtitle:
      'How to Land Remote AI Evaluation Work, Pass Platform Assessments, and Build a Flexible Freelance Career',
    subtitleBn:
      'রিমোট AI মূল্যায়নের কাজ পাওয়া, প্ল্যাটফর্ম অ্যাসেসমেন্টে উত্তীর্ণ হওয়া এবং নমনীয় ফ্রিল্যান্স ক্যারিয়ার গড়ার গাইড',
    category: 'AI Evaluation & Career Guide',
    categoryBn: 'AI মূল্যায়ন ও ক্যারিয়ার গাইড',
    summary:
      'Practical roadmap covering remote AI training platforms, assessment preparation, rubric-based evaluation habits, and sustainable freelance workflows.',
    summaryBn:
      'রিমোট AI ট্রেনিং প্ল্যাটফর্ম, অ্যাসেসমেন্ট প্রস্তুতি, রুব্রিক-ভিত্তিক মূল্যায়ন কৌশল এবং টেকসই ফ্রিল্যান্স কাজের ব্যবহারিক নির্দেশিকা।',
    url: 'https://a.co/d/03T7Ws9y',
    penName: 'Xdrian T. Vale',
    primaryAuthor: 'Md Mozaharul Islam',
    coverSrc: './books/no-code-ai-trainer.jpg',
    coverAlt:
      'Book cover for The No-Code AI Trainer’s Playbook by Xdrian T. Vale',
    coverAltBn:
      'Xdrian T. Vale রচিত The No-Code AI Trainer’s Playbook বইয়ের প্রচ্ছদ',
  },
  {
    id: 'first-freelance-client-30-days',
    title: 'Your First Freelance Client in 30 Days',
    titleBn: 'Your First Freelance Client in 30 Days',
    subtitle:
      'A Step-by-Step Beginner’s Guide to Finding Clients, Writing Proposals, and Getting Paid (With Templates & Worksheets)',
    subtitleBn:
      'ক্লায়েন্ট খোঁজা, প্রপোজাল লেখা ও পেমেন্ট পাওয়ার ধাপে ধাপে গাইড (টেমপ্লেট ও ওয়ার্কশিটসহ)',
    category: 'Freelancing Playbook · Templates',
    categoryBn: 'ফ্রিল্যান্সিং গাইড · টেমপ্লেটসহ',
    summary:
      'Actionable 30-day beginner framework with proposal templates and planning worksheets for landing first freelance clients and managing payments.',
    summaryBn:
      'প্রথম ফ্রিল্যান্স ক্লায়েন্ট পাওয়া, প্রপোজাল তৈরি ও পেমেন্ট ব্যবস্থাপনার জন্য টেমপ্লেট ও ওয়ার্কশিটসহ ৩০ দিনের বাস্তবসম্মত নির্দেশিকা।',
    url: 'https://a.co/d/04ubUTlP',
    penName: 'Xdrian T. Vale',
    primaryAuthor: 'Md Mozaharul Islam',
    coverSrc: './books/first-freelance-client.jpg',
    coverAlt:
      'Book cover for Your First Freelance Client in 30 Days by Xdrian T. Vale',
    coverAltBn:
      'Xdrian T. Vale রচিত Your First Freelance Client in 30 Days বইয়ের প্রচ্ছদ',
  },
  {
    id: 'ai-made-simple',
    title: 'AI Made Simple',
    titleBn: 'AI Made Simple',
    subtitle:
      'A Beginner’s Guide to Understanding and Using Artificial Intelligence in Everyday Life',
    subtitleBn:
      'দৈনন্দিন জীবনে কৃত্রিম বুদ্ধিমত্তা বোঝা ও ব্যবহারের সহজ প্রাথমিক গাইড',
    category: 'Beginner AI Primer',
    categoryBn: 'প্রাথমিক AI নির্দেশিকা',
    summary:
      'Clear, jargon-free introduction explaining how modern AI tools work and how everyday readers can apply them responsibly and effectively.',
    summaryBn:
      'সহজ ভাষায় আধুনিক AI টুলসের কার্যপদ্ধতি এবং দৈনন্দিন জীবনে দায়িত্বশীল ও কার্যকর ব্যবহারের পরিচিতিমূলক বই।',
    url: 'https://a.co/d/0eFtPWbT',
    penName: 'Xdrian T. Vale',
    primaryAuthor: 'Md Mozaharul Islam',
    coverSrc: './books/ai-made-simple.jpg',
    coverAlt: 'Book cover for AI Made Simple by Xdrian T. Vale',
    coverAltBn: 'Xdrian T. Vale রচিত AI Made Simple বইয়ের প্রচ্ছদ',
  },
];

export const AUDIO_TRANSCRIPTION_QA_SAMPLE: AudioTranscriptionQaSample = {
  id: 'audio-tx-sample-01',
  title: 'Customer Support Callback — Speaker Turns, Tags & PII QA',
  titleBn: 'কাস্টমার সাপোর্ট কলব্যাক — স্পিকার-টার্ন, ট্যাগ ও PII QA',
  context:
    'De-identified illustrative audio snippet (42 sec) demonstrating raw ASR draft vs. guideline-audited transcript.',
  contextBn:
    'ব্যক্তিগত তথ্যমুক্ত কাল্পনিক অডিও নমুনা (৪২ সেকেন্ড) — কাঁচা ASR খসড়া বনাম গাইডলাইন অনুযায়ী অডিটকৃত ট্রান্সক্রিপ্ট।',
  durationLabel: '00:42 · 2 Speakers',
  durationLabelBn: '০০:৪২ · ২ জন স্পিকার',
  isIllustrative: true,
  turns: [
    {
      id: 't1',
      timestampRaw: '[00:00:00.0]',
      timestampAudited: '[00:00:00.4]',
      speakerRaw: 'Speaker 1',
      speakerAudited: 'Speaker 1 (Agent)',
      textRaw:
        'Hello thanks for calling support my name is Tariq how can I help you today',
      textAudited:
        'Hello, thanks for calling support. [pause] My name is [REDACTED_NAME]—how can I help you today?',
      qaIssues: [
        'Shifted start timestamp +0.4 s to speech onset',
        'Inserted [pause] marker and redacted agent PII',
        'Fixed sentence boundaries & punctuation',
      ],
      qaIssuesBn: [
        'বক্তব্য শুরুর সঠিক সময়ের সাথে টাইমস্ট্যাম্প +০.৪ সেকেন্ড সমন্বয়',
        '[pause] ট্যাগ যোগ ও এজেন্টের নাম PII রিডাক্ট',
        'বাক্যের বিরামচিহ্ন ও ফরম্যাটিং সংশোধন',
      ],
      hasFix: true,
    },
    {
      id: 't2',
      timestampRaw: '[00:00:07.8]',
      timestampAudited: '[00:00:06.9]',
      speakerRaw: 'Speaker 1',
      speakerAudited: 'Speaker 2 (Customer)',
      textRaw:
        'hi I ordered a package on tuesday and um it still says delayed at the hub',
      textAudited:
        'Hi, I ordered a package on Tuesday, and, um, [noise] it still says “delayed” at the hub.',
      qaIssues: [
        'Corrected misattributed speaker label (Speaker 1 → Speaker 2)',
        'Pulled timestamp back −0.9 s to remove overlap drift',
        'Added [noise] tag for background traffic horn & retained disfluency',
      ],
      qaIssuesBn: [
        'ভুল স্পিকার লেবেল সংশোধন (Speaker 1 → Speaker 2)',
        'ওভারল্যাপ ত্রুটি দূর করতে টাইমস্ট্যাম্প −০.৯ সেকেন্ড সমন্বয়',
        'ব্যাকগ্রাউন্ড শব্দের জন্য [noise] ট্যাগ ও স্বাভাবিক বিরতি সংরক্ষণ',
      ],
      hasFix: true,
    },
    {
      id: 't3',
      timestampRaw: '[00:00:16.5]',
      timestampAudited: '[00:00:16.2]',
      speakerRaw: 'Speaker 2',
      speakerAudited: 'Speaker 1 (Agent)',
      textRaw:
        'sure sorry about that rain slowed things down can you confirm the last four digits',
      textAudited:
        'Sure, sorry about that—[laughter] the rain really slowed things down. [pause] Could you confirm the last four digits?',
      qaIssues: [
        'Reassigned speaker turn back to Agent',
        'Tagged brief apologetic [laughter] and short [pause]',
        'Restored omitted word (“really”) & modal phrasing (“Could you”)',
      ],
      qaIssuesBn: [
        'স্পিকার-টার্ন পুনরায় এজেন্টে পরিবর্তন',
        'হালকা হাসির জন্য [laughter] ও সংক্ষিপ্ত বিরতির জন্য [pause] ট্যাগ যোগ',
        'বাদ পড়া শব্দ (“really”) ও মূল বক্তব্যের নির্ভুল শব্দচয়ন পুনরুদ্ধার',
      ],
      hasFix: true,
    },
    {
      id: 't4',
      timestampRaw: '[00:00:26.0]',
      timestampAudited: '[00:00:25.8]',
      speakerRaw: 'Speaker 2',
      speakerAudited: 'Speaker 2 (Customer)',
      textRaw:
        'yeah it is 4821 wait no my brother got it yesterday never mind haha',
      textAudited:
        'Yeah, it is [REDACTED_ID]. [pause] Wait—no, my brother actually got it yesterday. [laughter] Never mind!',
      qaIssues: [
        'Redacted numeric order/account digits per PII guideline',
        'Replaced informal “haha” with standardized [laughter] tag',
        'Captured exact self-correction em-dash and “actually”',
      ],
      qaIssuesBn: [
        'PII নীতিমালা অনুযায়ী সংখ্যাত্মক আইডি/ডিজিট রিডাকশন',
        '“haha”-র বদলে নির্ধারিত [laughter] ট্যাগ ব্যবহার',
        'মূল অডিও অনুযায়ী আত্ম-সংশোধন ড্যাশ ও “actually” যুক্ত করা',
      ],
      hasFix: true,
    },
  ],
  auditChecklist: [
    'Speaker-turn labels corrected against voiceprint overlap cues',
    'Timestamps aligned within ±0.2 s of actual speech onset',
    'Standardized non-speech tags applied: [pause], [laughter], [noise]',
    'Personal names and numeric IDs redacted per PII compliance rules',
  ],
  auditChecklistBn: [
    'কণ্ঠস্বরের ওভারল্যাপ মিলিয়ে স্পিকার-টার্ন লেবেল সংশোধন করা হয়েছে',
    'বক্তব্য শুরুর ±০.২ সেকেন্ডের মধ্যে টাইমস্ট্যাম্প অ্যালাইন করা হয়েছে',
    'নির্ধারিত নন-স্পিচ ট্যাগ ব্যবহৃত হয়েছে: [pause], [laughter], [noise]',
    'PII নিয়ম অনুযায়ী ব্যক্তির নাম ও সংখ্যাত্মক আইডি রিডাক্ট করা হয়েছে',
  ],
  summaryNote:
    'Illustrative de-identified transcript modeled on real guideline checks (speaker diarization, timestamps, disfluencies, non-speech tags, and PII redaction)—zero confidential client audio.',
  summaryNoteBn:
    'বাস্তব অডিট গাইডলাইন (স্পিকার ডায়ারাইজেশন, টাইমস্ট্যাম্প, ডিসফ্লুয়েন্সি, নন-স্পিচ ট্যাগ ও PII রিডাকশন) অনুসারে তৈরি কাল্পনিক ও তথ্যমুক্ত নমুনা—কোনো গোপন ক্লায়েন্ট অডিও নয়।',
};

export const VIDEO_ANNOTATION_SAMPLE: VideoAnnotationSample = {
  id: 'vid-crosswalk-01',
  title: 'Urban Crosswalk — Multi-Object Tracking & Signal-State Video QA',
  titleBn: 'আরবান ক্রসওয়াক — মাল্টি-অবজেক্ট ট্র্যাকিং ও সিগন্যাল-স্টেট ভিডিও QA',
  context:
    'Illustrative 12-second ADAS dashcam clip (3 keyframes shown) modeled on Outlier-style temporal video annotation: persistent Track IDs, action-state transitions, timeline segmentation, and boundary QA.',
  contextBn:
    'Outlier-ধাঁচের টেম্পোরাল ভিডিও অ্যানোটেশনের আদলে তৈরি ১২ সেকেন্ডের কাল্পনিক ড্যাশক্যাম নমুনা (৩টি কি-ফ্রেম): ধারাবাহিক Track ID, অ্যাকশন-স্টেট পরিবর্তন, টাইমলাইন সেগমেন্টেশন ও বাউন্ডারি QA।',
  metaBadge: '12.0 s · 30 fps · 4 Tracks · 1 QA Flag',
  metaBadgeBn: '১২.০ সে. · ৩০ fps · ৪ ট্র্যাক · ১ QA ফ্ল্যাগ',
  width: 1376,
  height: 768,
  durationSec: 12,
  fps: 30,
  totalFrames: 360,
  keyframes: [
    {
      id: 'kf-01',
      frameNumber: 30,
      timecode: '00:01.0',
      seconds: 1.0,
      label: 'Keyframe 01 · Approach',
      labelBn: 'কি-ফ্রেম ০১ · অ্যাপ্রোচ',
      imageSrc: './samples/vid-crosswalk-f1.jpg',
      imageAlt:
        'Dashcam frame at 00:01.0 showing a green overhead signal, a white sedan approaching the crosswalk, a pedestrian waiting on the left curb, and a cyclist entering on the right',
      summary:
        'Green signal phase: lead sedan coasting forward, pedestrian stationary at left curb waiting for clearance, cyclist entering right frame edge.',
      summaryBn:
        'সবুজ সিগন্যাল ফেজ: সামনের সাদা সেডান এগিয়ে যাচ্ছে, পথচারী বাম ফুটপাতে অপেক্ষা করছে এবং ডান প্রান্ত দিয়ে সাইক্লিস্ট প্রবেশ করছে।',
      tracks: [
        {
          trackId: 'V-01',
          label: 'Sedan',
          labelBn: 'সেডান গাড়ি',
          category: 'vehicle',
          x: 642,
          y: 356,
          w: 174,
          h: 140,
          attributes: [
            { key: 'Motion State', keyBn: 'গতির অবস্থা', value: 'Approaching / Coasting', valueBn: 'এগিয়ে যাচ্ছে' },
            { key: 'Brake Lights', keyBn: 'ব্রেক লাইট', value: 'OFF', valueBn: 'বন্ধ (OFF)' },
            { key: 'Lane Position', keyBn: 'লেন অবস্থান', value: 'Center lane', valueBn: 'মাঝের লেন' },
          ],
          qaStatus: 'verified',
          qaNote: 'Tight rear bumper & mirror box; brake lights accurately labeled OFF during green phase.',
          qaNoteBn: 'বাম্পার ও মিররসহ নিখুঁত বক্স; সবুজ সিগন্যালে ব্রেক লাইট OFF সঠিকভাবে চিহ্নিত।',
        },
        {
          trackId: 'P-01',
          label: 'Pedestrian',
          labelBn: 'পথচারী',
          category: 'pedestrian',
          x: 260,
          y: 334,
          w: 50,
          h: 156,
          attributes: [
            { key: 'Action State', keyBn: 'অ্যাকশন স্টেট', value: 'Waiting at curb', valueBn: 'ফুটপাতে অপেক্ষমাণ' },
            { key: 'Heading', keyBn: 'মুখের দিক', value: 'Facing crosswalk (East)', valueBn: 'ক্রসওয়াকের দিকে (পূর্ব)' },
            { key: 'Occlusion', keyBn: 'অক্লুশন', value: '0% (Clear)', valueBn: '০% (স্পষ্ট)' },
          ],
          qaStatus: 'verified',
          qaNote: 'Track P-01 initialized cleanly before curb step-off to avoid late-onset temporal error.',
          qaNoteBn: 'রাস্তায় নামার আগেই Track P-01 সঠিকভাবে শুরু করা হয়েছে।',
        },
        {
          trackId: 'C-01',
          label: 'Cyclist',
          labelBn: 'সাইক্লিস্ট',
          category: 'cyclist',
          x: 1164,
          y: 304,
          w: 152,
          h: 308,
          attributes: [
            { key: 'Action State', keyBn: 'অ্যাকশন স্টেট', value: 'Riding forward', valueBn: 'সামনে এগিয়ে যাচ্ছে' },
            { key: 'Helmet', keyBn: 'হেলমেট', value: 'Visible (High-vis)', valueBn: 'দৃশ্যমান (হাই-ভিস)' },
            { key: 'Lane', keyBn: 'লেন', value: 'Right shoulder', valueBn: 'ডান পাশের লেন' },
          ],
          qaStatus: 'verified',
          qaNote: 'Single unified rider+bicycle box per taxonomy rule; rear wheel cleanly enclosed.',
          qaNoteBn: 'ট্যাক্সোনমি নিয়ম অনুযায়ী সাইকেল ও আরোহীকে একক বক্সে আবদ্ধ করা হয়েছে।',
        },
        {
          trackId: 'TL-01',
          label: 'Traffic Signal',
          labelBn: 'ট্রাফিক সিগন্যাল',
          category: 'signal',
          x: 729,
          y: 211,
          w: 23,
          h: 42,
          attributes: [
            { key: 'Signal State', keyBn: 'সিগন্যালের অবস্থা', value: 'GREEN', valueBn: 'সবুজ (GREEN)' },
            { key: 'Phase Window', keyBn: 'ফেজ সময়সীমা', value: '00:00.0 – 00:03.5', valueBn: '০০:০০.০ – ০০:০৩.৫' },
          ],
          qaStatus: 'verified',
          qaNote: 'Primary overhead signal housing linked consistently across all 360 frames.',
          qaNoteBn: '৩৬০টি ফ্রেমে একই ওভারহেড সিগন্যাল ট্র্যাক বজায় রাখা হয়েছে।',
          badgeAnchor: 'right',
        },
      ],
    },
    {
      id: 'kf-02',
      frameNumber: 150,
      timecode: '00:05.0',
      seconds: 5.0,
      label: 'Keyframe 02 · Yield & Cross',
      labelBn: 'কি-ফ্রেম ০২ · ইয়েল্ড ও পারাপার',
      imageSrc: './samples/vid-crosswalk-f2.jpg',
      imageAlt:
        'Dashcam frame at 00:05.0 showing yellow overhead signals, white sedan stopped with brake lights on, pedestrian halfway across crosswalk, and cyclist riding past the right corner',
      summary:
        'Yellow signal transition: sedan brakes hard with brake lights ON, pedestrian actively crossing zebra zone, cyclist advancing past crosswalk.',
      summaryBn:
        'হলুদ সিগন্যাল পরিবর্তন: ব্রেক লাইট জ্বালিয়ে সেডান থামছে, পথচারী জেব্রা ক্রসিং পার হচ্ছে এবং সাইক্লিস্ট ডান কোণ দিয়ে এগিয়ে যাচ্ছে।',
      tracks: [
        {
          trackId: 'V-01',
          label: 'Sedan',
          labelBn: 'সেডান গাড়ি',
          category: 'vehicle',
          x: 642,
          y: 356,
          w: 174,
          h: 140,
          attributes: [
            { key: 'Motion State', keyBn: 'গতির অবস্থা', value: 'Braking / Yielding', valueBn: 'ব্রেক করছে / অপেক্ষমাণ' },
            { key: 'Brake Lights', keyBn: 'ব্রেক লাইট', value: 'ON (Active)', valueBn: 'চালু (ON)' },
            { key: 'Track Continuity', keyBn: 'ট্র্যাক ধারাবাহিকতা', value: 'Persistent (ID V-01)', valueBn: 'অক্ষুণ্ণ (ID V-01)' },
          ],
          qaStatus: 'verified',
          qaNote: 'Brake-light state transition timestamp verified at frame 118 (00:03.9).',
          qaNoteBn: 'ব্রেক লাইট ON হওয়ার সময় ফ্রেম ১১৮ (০০:০৩.৯)-এ যাচাইকৃত।',
        },
        {
          trackId: 'P-01',
          label: 'Pedestrian',
          labelBn: 'পথচারী',
          category: 'pedestrian',
          x: 484,
          y: 336,
          w: 84,
          h: 158,
          attributes: [
            { key: 'Action State', keyBn: 'অ্যাকশন স্টেট', value: 'Crossing street', valueBn: 'রাস্তা পার হচ্ছে' },
            { key: 'Crosswalk Zone', keyBn: 'ক্রসওয়াক জোন', value: 'Inside zebra stripes', valueBn: 'জেব্রা স্ট্রাইপের ভেতরে' },
            { key: 'QA Audit Status', keyBn: 'QA অডিট অবস্থা', value: 'Boundary Drift Flagged', valueBn: 'বাউন্ডারি ড্রিফট ফ্ল্যাগ' },
          ],
          qaStatus: 'flagged',
          qaNote: 'QA Flag: Draft event label started "crossing_street" 0.8 s late (at F126 vs. curb step-off F102). Adjusted segment boundary backward by −24 frames.',
          qaNoteBn: 'QA ফ্ল্যাগ: খসড়া লেবেলে "crossing_street" ০.৮ সেকেন্ড দেরিতে (F126-এ) শুরু হয়েছিল; ফ্রেম F102-এ −২৪ ফ্রেম পিছিয়ে সংশোধন করা হয়েছে।',
        },
        {
          trackId: 'C-01',
          label: 'Cyclist',
          labelBn: 'সাইক্লিস্ট',
          category: 'cyclist',
          x: 1084,
          y: 306,
          w: 144,
          h: 262,
          attributes: [
            { key: 'Action State', keyBn: 'অ্যাকশন স্টেট', value: 'Passing intersection', valueBn: 'মোড় অতিক্রম করছে' },
            { key: 'Track Continuity', keyBn: 'ট্র্যাক ধারাবাহিকতা', value: 'Persistent (ID C-01)', valueBn: 'অক্ষুণ্ণ (ID C-01)' },
            { key: 'Occlusion', keyBn: 'অক্লুশন', value: '0% (Clear)', valueBn: '০% (স্পষ্ট)' },
          ],
          qaStatus: 'verified',
          qaNote: 'Zero ID switch across rapid perspective scaling toward the intersection corner.',
          qaNoteBn: 'দূরত্ব ও আকার পরিবর্তনের মধ্যেও কোনো ID সুইচ হয়নি।',
        },
        {
          trackId: 'TL-01',
          label: 'Traffic Signal',
          labelBn: 'ট্রাফিক সিগন্যাল',
          category: 'signal',
          x: 729,
          y: 211,
          w: 23,
          h: 42,
          attributes: [
            { key: 'Signal State', keyBn: 'সিগন্যালের অবস্থা', value: 'YELLOW / AMBER', valueBn: 'হলুদ (YELLOW)' },
            { key: 'Phase Window', keyBn: 'ফেজ সময়সীমা', value: '00:03.5 – 00:06.5', valueBn: '০০:০৩.৫ – ০০:০৬.৫' },
          ],
          qaStatus: 'verified',
          qaNote: 'Signal transition matches exact frame onset of amber illumination.',
          qaNoteBn: 'হলুদ বাতি জ্বলার সঠিক ফ্রেমের সাথে ট্রানজিশন মিলেছে।',
          badgeAnchor: 'right',
        },
      ],
    },
    {
      id: 'kf-03',
      frameNumber: 285,
      timecode: '00:09.5',
      seconds: 9.5,
      label: 'Keyframe 03 · Stop & Clear',
      labelBn: 'কি-ফ্রেম ০৩ · স্টপ ও ক্লিয়ার',
      imageSrc: './samples/vid-crosswalk-f3.jpg',
      imageAlt:
        'Dashcam frame at 00:09.5 showing red overhead signals, white sedan stopped with brake lights on, pedestrian walking onto right sidewalk, and cyclist further down the intersection',
      summary:
        'Red signal phase: sedan held stationary at stop line, pedestrian exits crosswalk onto right sidewalk, cyclist receding downstream.',
      summaryBn:
        'লাল সিগন্যাল ফেজ: স্টপ লাইনে সেডান সম্পূর্ণ থেমে আছে, পথচারী ডান ফুটপাতে উঠে গেছে এবং সাইক্লিস্ট সামনে দূরে এগিয়ে গেছে।',
      tracks: [
        {
          trackId: 'V-01',
          label: 'Sedan',
          labelBn: 'সেডান গাড়ি',
          category: 'vehicle',
          x: 642,
          y: 356,
          w: 174,
          h: 140,
          attributes: [
            { key: 'Motion State', keyBn: 'গতির অবস্থা', value: 'Stopped at signal', valueBn: 'সিগন্যালে থেমে আছে' },
            { key: 'Brake Lights', keyBn: 'ব্রেক লাইট', value: 'ON (Held)', valueBn: 'চালু (স্থির)' },
            { key: 'Compliance', keyBn: 'নিয়ম পালন', value: 'Clear of crosswalk', valueBn: 'ক্রসওয়াকের পেছনে' },
          ],
          qaStatus: 'verified',
          qaNote: 'Consistent ID V-01 maintained across full 12.0 s clip without drift.',
          qaNoteBn: 'পুরো ১২.০ সেকেন্ড ক্লিপে কোনো ড্রিফট ছাড়াই ID V-01 অক্ষুণ্ণ রয়েছে।',
        },
        {
          trackId: 'P-01',
          label: 'Pedestrian',
          labelBn: 'পথচারী',
          category: 'pedestrian',
          x: 1136,
          y: 336,
          w: 72,
          h: 154,
          attributes: [
            { key: 'Action State', keyBn: 'অ্যাকশন স্টেট', value: 'Reached right curb', valueBn: 'ডান ফুটপাতে পৌঁছেছে' },
            { key: 'Track Continuity', keyBn: 'ট্র্যাক ধারাবাহিকতা', value: 'Persistent (ID P-01)', valueBn: 'অক্ষুণ্ণ (ID P-01)' },
            { key: 'Crosswalk Exit', keyBn: 'ক্রসওয়াক প্রস্থান', value: 'Frame 264 (00:08.8)', valueBn: 'ফ্রেম ২৬৪ (০০:০৮.৮)' },
          ],
          qaStatus: 'verified',
          qaNote: 'Pedestrian exited zebra zone cleanly at F264; ID P-01 preserved with zero re-ID split.',
          qaNoteBn: 'ফ্রেম ২৬৪-এ ক্রসওয়াক ত্যাগ করেছে; রি-আইডি স্প্লিট ছাড়াই ID P-01 বজায় আছে।',
        },
        {
          trackId: 'C-01',
          label: 'Cyclist',
          labelBn: 'সাইক্লিস্ট',
          category: 'cyclist',
          x: 906,
          y: 335,
          w: 40,
          h: 90,
          attributes: [
            { key: 'Action State', keyBn: 'অ্যাকশন স্টেট', value: 'Proceeding straight', valueBn: 'সোজা এগিয়ে যাচ্ছে' },
            { key: 'Scale', keyBn: 'আকার পরিবর্তন', value: 'Far mid-ground', valueBn: 'দূরবর্তী মধ্য-অংশ' },
            { key: 'Minimum Size QA', keyBn: 'ন্যূনতম সাইজ QA', value: 'Above 24 px threshold', valueBn: '২৪ px সীমার উপরে' },
          ],
          qaStatus: 'verified',
          qaNote: 'Small distant rider accurately retained (height 86 px > taxonomy cutoff) with no ID drop.',
          qaNoteBn: 'দূরে ছোট হয়ে যাওয়া সত্ত্বেও কোনো ID ড্রপ ছাড়াই সঠিকভাবে ট্র্যাক করা হয়েছে।',
        },
        {
          trackId: 'TL-01',
          label: 'Traffic Signal',
          labelBn: 'ট্রাফিক সিগন্যাল',
          category: 'signal',
          x: 729,
          y: 211,
          w: 23,
          h: 42,
          attributes: [
            { key: 'Signal State', keyBn: 'সিগন্যালের অবস্থা', value: 'RED', valueBn: 'লাল (RED)' },
            { key: 'Phase Window', keyBn: 'ফেজ সময়সীমা', value: '00:06.5 – 00:12.0', valueBn: '০০:০৬.৫ – ০০:১২.০' },
          ],
          qaStatus: 'verified',
          qaNote: 'Red signal onset locked at frame 195 (00:06.5); verified against adjacent pole lights.',
          qaNoteBn: 'ফ্রেম ১৯৫ (০০:০৬.৫)-এ লাল সিগন্যাল শুরু; পাশের লাইটগুলোর সাথে মিলিয়ে যাচাইকৃত।',
          badgeAnchor: 'right',
        },
      ],
    },
  ],
  segments: [
    {
      id: 'seg-v1-a',
      trackId: 'V-01',
      trackName: 'Sedan · V-01',
      trackNameBn: 'সেডান · V-01',
      category: 'vehicle',
      startSec: 0,
      endSec: 3.9,
      eventLabel: 'Approaching (Brakes OFF)',
      eventLabelBn: 'এগিয়ে যাচ্ছে (ব্রেক OFF)',
      keyframeIndex: 0,
    },
    {
      id: 'seg-v1-b',
      trackId: 'V-01',
      trackName: 'Sedan · V-01',
      trackNameBn: 'সেডান · V-01',
      category: 'vehicle',
      startSec: 3.9,
      endSec: 12,
      eventLabel: 'Yielding / Stopped (Brakes ON)',
      eventLabelBn: 'থেমে আছে (ব্রেক ON)',
      keyframeIndex: 1,
    },
    {
      id: 'seg-p1-a',
      trackId: 'P-01',
      trackName: 'Pedestrian · P-01',
      trackNameBn: 'পথচারী · P-01',
      category: 'pedestrian',
      startSec: 0,
      endSec: 3.4,
      eventLabel: 'Waiting at curb',
      eventLabelBn: 'ফুটপাতে অপেক্ষা',
      keyframeIndex: 0,
    },
    {
      id: 'seg-p1-b',
      trackId: 'P-01',
      trackName: 'Pedestrian · P-01',
      trackNameBn: 'পথচারী · P-01',
      category: 'pedestrian',
      startSec: 3.4,
      endSec: 8.8,
      eventLabel: 'Crossing (QA −0.8s fix)',
      eventLabelBn: 'পারাপার (QA −০.৮s সংশোধন)',
      keyframeIndex: 1,
      qaFlagged: true,
    },
    {
      id: 'seg-p1-c',
      trackId: 'P-01',
      trackName: 'Pedestrian · P-01',
      trackNameBn: 'পথচারী · P-01',
      category: 'pedestrian',
      startSec: 8.8,
      endSec: 12,
      eventLabel: 'Right sidewalk',
      eventLabelBn: 'ডান ফুটপাত',
      keyframeIndex: 2,
    },
    {
      id: 'seg-c1-a',
      trackId: 'C-01',
      trackName: 'Cyclist · C-01',
      trackNameBn: 'সাইক্লিস্ট · C-01',
      category: 'cyclist',
      startSec: 0,
      endSec: 12,
      eventLabel: 'Continuous forward ride (No ID switch)',
      eventLabelBn: 'ধারাবাহিকভাবে এগিয়ে যাচ্ছে (ID অক্ষুণ্ণ)',
      keyframeIndex: 0,
    },
    {
      id: 'seg-tl-a',
      trackId: 'TL-01',
      trackName: 'Signal · TL-01',
      trackNameBn: 'সিগন্যাল · TL-01',
      category: 'signal',
      startSec: 0,
      endSec: 3.5,
      eventLabel: 'GREEN',
      eventLabelBn: 'সবুজ',
      keyframeIndex: 0,
    },
    {
      id: 'seg-tl-b',
      trackId: 'TL-01',
      trackName: 'Signal · TL-01',
      trackNameBn: 'সিগন্যাল · TL-01',
      category: 'signal',
      startSec: 3.5,
      endSec: 6.5,
      eventLabel: 'YELLOW',
      eventLabelBn: 'হলুদ',
      keyframeIndex: 1,
    },
    {
      id: 'seg-tl-c',
      trackId: 'TL-01',
      trackName: 'Signal · TL-01',
      trackNameBn: 'সিগন্যাল · TL-01',
      category: 'signal',
      startSec: 6.5,
      endSec: 12,
      eventLabel: 'RED',
      eventLabelBn: 'লাল',
      keyframeIndex: 2,
    },
  ],
  qaChecklist: [
    'Persistent Track IDs (V-01, P-01, C-01, TL-01) preserved with zero ID switches across 360 frames',
    'Temporal event boundaries aligned to exact frame onset (caught −24 frame pedestrian drift)',
    'Dynamic attribute states verified: brake-light ON/OFF and Green → Yellow → Red signal transitions',
    'Occlusion, scale change, and single unified rider+bicycle taxonomy rules enforced',
  ],
  qaChecklistBn: [
    '৩৬০টি ফ্রেমে কোনো ID সুইচ ছাড়াই V-01, P-01, C-01 ও TL-01 ট্র্যাক আইডি অক্ষুণ্ণ রাখা হয়েছে',
    'সঠিক ফ্রেম অনুযায়ী ইভেন্ট বাউন্ডারি যাচাই (পথচারীর −২৪ ফ্রেম দেরি ধরা ও সংশোধন)',
    'ডাইনামিক অ্যাট্রিবিউট যাচাই: ব্রেক লাইট ON/OFF ও সবুজ → হলুদ → লাল সিগন্যাল পরিবর্তন',
    'অক্লুশন, দূরত্বের আকার পরিবর্তন ও সাইকেল+আরোহীর একক বক্স নিয়ম মানা হয়েছে',
  ],
  summaryNote:
    'Illustrative de-identified video sequence modeled on real temporal video annotation and multimodal QA experience at Outlier (200 video annotations + 200 multimodal QA tasks)—zero confidential client footage.',
  summaryNoteBn:
    'Outlier-এ সম্পন্ন ২০০টি ভিডিও অ্যানোটেশন ও ২০০টি মাল্টিমোডাল QA কাজের অভিজ্ঞতার আদলে তৈরি কাল্পনিক ও তথ্যমুক্ত নমুনা—কোনো গোপন ক্লায়েন্ট ভিডিও নয়।',
};

export const WEB_RESEARCH_BENCHMARK_SAMPLE: WebResearchBenchmarkSample = {
  id: 'web-research-sample-01',
  title:
    'Geodetic Baseline Closure — Multi-Hop Historical Verification (1831–1832)',
  titleBn:
    'জিওডেটিক বেসলাইন ক্লোজার — মাল্টি-হপ ঐতিহাসিক যাচাইকরণ (১৮৩১–১৮৩২)',
  context:
    'Original illustrative benchmark task modeled on frontier AI browsing evaluations: built backwards from a verified archival record so naive single-hop search fails.',
  contextBn:
    'ফ্রন্টিয়ার AI ব্রাউজিং বেঞ্চমার্কের আদলে তৈরি মৌলিক নমুনা: যাচাইকৃত আর্কাইভ তথ্য থেকে বিপরীত-প্রকৌশলে প্রশ্ন সাজানো হয়েছে যাতে সাধারণ সিঙ্গেল-হপ সার্চ ব্যর্থ হয়।',
  metaBadge: '4 Hops · 3 Traps · Primary Archive',
  metaBadgeBn: '৪ ধাপ · ৩টি ট্র্যাপ · প্রাইমারি আর্কাইভ',
  domainLabel: 'Investigative Web Research · Multi-Hop Retrieval',
  domainLabelBn: 'অনুসন্ধানমূলক ওয়েব রিসার্চ · মাল্টি-হপ অনুসন্ধান',
  anchorFact:
    'When the Calcutta Longitudinal Series (~671 miles, surveyed eastward from Sironj during 1825–1832 under principal sub-assistant Joseph Olliver) was closed against the newly measured Calcutta Baseline along Barrackpore Trunk Road (Nov 1831 – Jan 1832, ~33,960 ft, 45 days using Colby’s compensating bars), the triangulated length differed from the direct bar measurement by exactly 7 feet and 11 inches.',
  anchorFactBn:
    'সাব-অ্যাসিস্ট্যান্ট Joseph Olliver-এর নেতৃত্বে Sironj থেকে পূর্বদিকে জরিপকৃত প্রায় ৬৭১ মাইলের Calcutta Longitudinal Series (১৮২৫–১৮৩২) যখন Barrackpore Trunk Road-এ Colby’s compensating bars দিয়ে মাপা Calcutta Baseline-এর (নভেম্বর ১৮৩১ – জানুয়ারি ১৮৩২, প্রায় ৩৩,৯৬০ ফুট, ৪৫ দিন) সাথে মেলানো হয়, তখন হিসাবকৃত ও সরাসরি মাপা দৈর্ঘ্যের পার্থক্য ছিল ঠিক ৭ ফুট ১১ ইঞ্চি।',
  prompt:
    'Between two brick observation towers standing near the fifth and eleventh milestones of a straight road north of a former colonial capital—whose winter 1831–1832 field operations were sketched by the local mint’s assay master—a survey team spent 45 days calibrating a flat-terrain geodetic reference line using newly imported thermal-compensating twin bars rather than legacy steel chains. When that line was closed against an eastward triangulation arc launched during the superintendent’s medical leave from a central-Indian junction roughly 671 miles away, what exact linear discrepancy (in feet and inches) separated the computed arc length from the direct bar measurement—and who led that eastward field series?',
  promptBn:
    'সাবেক একটি ঔপনিবেশিক রাজধানীর উত্তরের একটি সোজা সড়কের পঞ্চম ও একাদশ মাইলফলকের কাছাকাছি নির্মিত দুটি ইটের পর্যবেক্ষণ টাওয়ারের মধ্যবর্তী সমতল অংশে—যার ১৮৩১–১৮৩২ সালের শীতকালীন মাঠপর্যায়ের কাজ স্থানীয় টাঁকশালের অ্যাসে মাস্টার এঁকেছিলেন—একটি দল পুরনো স্টিল চেইনের বদলে নতুন আনা তাপমাত্রা-সমন্বয়কারী টুইন বার ব্যবহার করে ৪৫ দিনে একটি জিওডেটিক রেফারেন্স লাইন পরিমাপ করে। সুপারিনটেনডেন্টের মেডিকেল ছুটির সময় প্রায় ৬৭১ মাইল দূরের মধ্য-ভারতীয় একটি সংযোগস্থল থেকে পূর্বদিকে শুরু করা ট্রায়াঙ্গুলেশন আর্কের সাথে ওই লাইন মেলানো হলে হিসাবকৃত ও সরাসরি মাপা দৈর্ঘ্যের সঠিক পার্থক্য কত ফুট কত ইঞ্চি ছিল—এবং ওই পূর্বমুখী ফিল্ড সিরিজটির নেতৃত্ব কে দিয়েছিলেন?',
  groundTruthAnswer: '7 feet and 11 inches · Led by Joseph Olliver',
  groundTruthAnswerBn: '৭ ফুট ১১ ইঞ্চি · নেতৃত্বে ছিলেন Joseph Olliver',
  groundTruthMeta:
    'Baseline: Calcutta Base-line (Barrackpore Trunk Road, ~33,960 ft, Nov 1831 – Jan 1832) · Eastward Arc: Calcutta Longitudinal Series from Sironj (1825–1832)',
  groundTruthMetaBn:
    'বেসলাইন: Calcutta Base-line (Barrackpore Trunk Road, প্রায় ৩৩,৯৬০ ফুট, নভেম্বর ১৮৩১ – জানুয়ারি ১৮৩২) · পূর্বমুখী আর্ক: Sironj থেকে Calcutta Longitudinal Series (১৮২৫–১৮৩২)',
  difficultyNote:
    'Designed to strip out all direct search anchors (“Calcutta”, “Sironj”, “Everest”, “Olliver”, “Barrackpore”, “Colby”), forcing entity resolution, apparatus disambiguation, and cross-document verification.',
  difficultyNoteBn:
    'প্রশ্ন থেকে সরাসরি কি-ওয়ার্ড (“Calcutta”, “Sironj”, “Everest”, “Olliver”, “Barrackpore”, “Colby”) বাদ দেওয়া হয়েছে, যাতে এন্টিটি শনাক্তকরণ, যন্ত্রের পার্থক্য ও ক্রস-ডকুমেন্ট যাচাই ছাড়া উত্তর পাওয়া না যায়।',
  hops: [
    {
      id: 'hop-1',
      hopNumber: '01',
      pivotLabel: 'Entity & Witness Resolution',
      pivotLabelBn: 'ব্যক্তি ও স্থান শনাক্তকরণ',
      searchPivot:
        '“mint assay master” + “1832 field sketch” + “brick towers” + “5th and 11th milestones”',
      searchPivotBn:
        '“mint assay master” + “1832 field sketch” + “brick towers” + “5th and 11th milestones”',
      finding:
        'Resolves the witness as James Prinsep (Assay Master of the Calcutta Mint), who sketched the January 1832 survey camp along Barrackpore Trunk Road, linking the two ~75–76 ft terminal brick towers at Paikpara and Sukchar.',
      findingBn:
        'সাক্ষী হিসেবে Calcutta Mint-এর অ্যাসে মাস্টার James Prinsep-কে শনাক্ত করা হয়, যিনি জানুয়ারি ১৮৩২-এ Barrackpore Trunk Road-এর ক্যাম্প স্কেচ করেছিলেন এবং Paikpara ও Sukchar-এর ~৭৫–৭৬ ফুট উঁচু টার্মিনাল টাওয়ার দুটির অবস্থান নিশ্চিত করেন।',
      sourceName: 'Banglapedia · Internet Archive (Phillimore)',
      sourceDetail:
        'Col. R.H. Phillimore, Historical Records of the Survey of India (Barrackpore Trunk Road, 5th & 11th milestones); Banglapedia biography of James Prinsep.',
      sourceDetailBn:
        'Col. R.H. Phillimore, Historical Records of the Survey of India (Barrackpore Trunk Road-এর ৫ম ও ১১শ মাইলফলক); James Prinsep-এর Banglapedia জীবনী।',
      verificationCheck: 'Witness occupation, sketch date & milestone locations match independently.',
      verificationCheckBn: 'পেশা, স্কেচের তারিখ ও মাইলফলকের অবস্থান পৃথকভাবে যাচাইকৃত।',
    },
    {
      id: 'hop-2',
      hopNumber: '02',
      pivotLabel: 'Apparatus & Baseline Disambiguation',
      pivotLabelBn: 'যন্ত্র ও বেসলাইন নিশ্চিতকরণ',
      searchPivot:
        '“Calcutta Base-line” + “1831–1832” + “45 days” + “compensating bars” vs “Ramsden chain”',
      searchPivotBn:
        '“Calcutta Base-line” + “1831–1832” + “45 days” + “compensating bars” বনাম “Ramsden chain”',
      finding:
        'Confirms the ~33,960 ft Calcutta Base-line (Nov 1831 – Jan 1832, 45 days) was the first Indian baseline measured with General Thomas Colby’s thermal-compensating bars after Colonel George Everest returned in October 1830—refuting popular captions that label it a legacy Ramsden chain.',
      findingBn:
        'নিশ্চিত হয় যে প্রায় ৩৩,৯৬০ ফুটের Calcutta Base-line (নভেম্বর ১৮৩১ – জানুয়ারি ১৮৩২, ৪৫ দিন) ছিল ভারতে General Thomas Colby’s compensating bars দিয়ে মাপা প্রথম বেসলাইন—যা কিছু জনপ্রিয় ক্যাপশনের ভুল “Ramsden chain” উল্লেখকে খণ্ডন করে।',
      sourceName: 'My Coordinates · Grace’s Guide · Wikimedia Commons',
      sourceDetail:
        'GTS historical technical summary (~33,960 ft, 45 days); Colby compensating-bar specification; Wikimedia Commons caption illustrating the legacy-chain mislabeling trap.',
      sourceDetailBn:
        'GTS ঐতিহাসিক বিবরণ (~৩৩,৯৬০ ফুট, ৪৫ দিন); Colby compensating bar তথ্য; ও Wikimedia Commons ক্যাপশনে প্রচলিত ভুল লেবেলের উদাহরণ।',
      verificationCheck: 'Distinguishes actual field apparatus from secondary image-caption error.',
      verificationCheckBn: 'প্রকৃত মাঠপর্যায়ের যন্ত্র ও সেকেন্ডারি ক্যাপশনের ভুলের পার্থক্য নির্ণীত।',
    },
    {
      id: 'hop-3',
      hopNumber: '03',
      pivotLabel: 'Field Leadership Attribution',
      pivotLabelBn: 'ফিল্ড নেতৃত্বের সঠিক পরিচয়',
      searchPivot:
        '“Calcutta Longitudinal Series” + “Sironj” + “medical leave” + “principal sub-assistant”',
      searchPivotBn:
        '“Calcutta Longitudinal Series” + “Sironj” + “medical leave” + “principal sub-assistant”',
      finding:
        'Separates superintendent oversight from actual field execution: while George Everest was on medical leave in Britain, principal sub-assistant Joseph Olliver led the eastward Calcutta Longitudinal Series from Sironj (1825–1832, ~671 miles).',
      findingBn:
        'সুপারিনটেনডেন্ট ও মাঠপর্যায়ের নেতৃত্ব আলাদা করা হয়: George Everest ব্রিটেনে মেডিকেল ছুটিতে থাকাকালে তাঁর প্রধান সাব-অ্যাসিস্ট্যান্ট Joseph Olliver Sironj থেকে পূর্বদিকে ~৬৭১ মাইলের Calcutta Longitudinal Series (১৮২৫–১৮৩২) পরিচালনা করেন।',
      sourceName: 'Internet Archive · Cambridge University Press · WikiTree',
      sourceDetail:
        'Historical survey correspondence and Great Trigonometrical Survey records documenting Olliver’s six-year eastward series branching from the Sironj Great Arc station.',
      sourceDetailBn:
        'Sironj Great Arc স্টেশন থেকে পূর্বদিকে ছয় বছরের জরিপ পরিচালনার ঐতিহাসিক নথি ও Great Trigonometrical Survey রেকর্ড।',
      verificationCheck: 'Avoids misattributing Olliver’s fieldwork to Superintendent Everest.',
      verificationCheckBn: 'Olliver-এর ফিল্ড কাজকে ভুলভাবে Everest-এর নামে দেখানো এড়ানো হয়েছে।',
    },
    {
      id: 'hop-4',
      hopNumber: '04',
      pivotLabel: 'Closure Discrepancy Cross-Check',
      pivotLabelBn: 'চূড়ান্ত পার্থক্য ক্রস-চেক',
      searchPivot:
        '“Sironj” + “671 miles” + “Calcutta baseline” + “discrepancy” + “feet” + “inches”',
      searchPivotBn:
        '“Sironj” + “671 miles” + “Calcutta baseline” + “discrepancy” + “feet” + “inches”',
      finding:
        'Cross-verifies the exact closure error when the 671-mile triangulation arc from Sironj was checked against the newly measured Calcutta Baseline: a discrepancy of exactly 7 feet and 11 inches.',
      findingBn:
        'Sironj থেকে ৬৭১ মাইলের ট্রায়াঙ্গুলেশন আর্কের হিসাবকৃত দৈর্ঘ্য ও সরাসরি মাপা Calcutta Baseline মিলিয়ে চূড়ান্ত পার্থক্য নিশ্চিত করা হয়: ঠিক ৭ ফুট ১১ ইঞ্চি।',
      sourceName: 'Royal Society Publishing · My Coordinates',
      sourceDetail:
        'Cross-checked geodetic closure record reporting the 671-mile Sironj-to-Calcutta comparison with an accumulated discrepancy of 7 feet and 11 inches.',
      sourceDetailBn:
        '৬৭১ মাইলের Sironj-থেকে-Calcutta তুলনায় মোট ৭ ফুট ১১ ইঞ্চি পার্থক্য নিশ্চিতকারী জিওডেটিক ক্লোজার রেকর্ড।',
      verificationCheck: 'Exact imperial units (ft & in) matched consistently across independent references.',
      verificationCheckBn: 'পৃথক নির্ভরযোগ্য সূত্রে ঠিক ৭ ফুট ১১ ইঞ্চি মানটি একইভাবে মিলেছে।',
    },
  ],
  failureModes: [
    {
      id: 'trap-apparatus',
      label: 'Secondary-Source Equipment Trap',
      labelBn: 'সেকেন্ডারি সূত্রের যন্ত্রগত বিভ্রান্তি',
      naiveFailure:
        'Trusts popular captions of Prinsep’s January 1832 sketch stating the team used a “Ramsden chain,” then searches the wrong survey era or fails to connect the 1831–1832 baseline.',
      naiveFailureBn:
        'Prinsep-এর জানুয়ারি ১৮৩২ স্কেচের জনপ্রিয় ক্যাপশন দেখে “Ramsden chain” ধরে নেয় এবং ভুল যুগের জরিপ খুঁজে ১৮৩১–১৮৩২ বেসলাইন মেলাতে ব্যর্থ হয়।',
      verifiedReality:
        'Primary survey history confirms the 1831–1832 Calcutta Base-line introduced Colby’s thermal-compensating bars in India—the exact clue embedded in the prompt.',
      verifiedRealityBn:
        'প্রাইমারি জরিপ ইতিহাস নিশ্চিত করে যে ১৮৩১–১৮৩২ Calcutta Base-line-এ ভারতে প্রথম Colby’s compensating bars ব্যবহৃত হয়েছিল।',
    },
    {
      id: 'trap-attribution',
      label: 'Superintendent vs. Field Lead Conflation',
      labelBn: 'সুপারিনটেনডেন্ট ও ফিল্ড লিড গুলিয়ে ফেলা',
      naiveFailure:
        'Defaults to the most famous name in the search graph and answers “George Everest” for both the baseline measurement and the eastward triangulation arc.',
      naiveFailureBn:
        'সার্চে সবচেয়ে পরিচিত নাম দেখে বেসলাইন পরিমাপ ও পূর্বমুখী ট্রায়াঙ্গুলেশন আর্ক—উভয়েরই নেতৃত্ব হিসেবে “George Everest” উত্তর দেয়।',
      verifiedReality:
        'Everest measured the Calcutta Base-line after returning in Oct 1830; Joseph Olliver independently led the 671-mile eastward series from Sironj during Everest’s medical leave.',
      verifiedRealityBn:
        'Everest ১৮৩০-এর অক্টোবরে ফিরে বেসলাইন মাপেন; কিন্তু তাঁর ছুটির সময় Sironj থেকে ৬৭১ মাইলের পূর্বমুখী সিরিজের নেতৃত্ব দেন Joseph Olliver।',
    },
    {
      id: 'trap-units',
      label: 'Confusable Distance & Dimension Values',
      labelBn: 'কাছাকাছি সংখ্যা ও এককের বিভ্রান্তি',
      naiveFailure:
        'Pulls the wrong numeric figure from snippets—reporting the arc length (~700 miles), baseline length (~33,960 ft), or tower height (75–76 ft) instead of the closure discrepancy.',
      naiveFailureBn:
        'সার্চ স্নিপেট থেকে ক্লোজার পার্থক্যের বদলে আর্কের দৈর্ঘ্য (~৭০০ মাইল), বেসলাইন দৈর্ঘ্য (~৩৩,৯৬০ ফুট) বা টাওয়ারের উচ্চতা (৭৫–৭৬ ফুট) উত্তর হিসেবে দিয়ে দেয়।',
      verifiedReality:
        'Isolates the exact triangulated-vs-measured error across the 671-mile arc: 7 feet and 11 inches, independently cross-checked in Royal Society and GTS records.',
      verifiedRealityBn:
        'Royal Society ও GTS রেকর্ড মিলিয়ে ৬৭১ মাইলের আর্কের হিসাবকৃত বনাম মাপা দৈর্ঘ্যের সঠিক পার্থক্য ৭ ফুট ১১ ইঞ্চি আলাদা করে যাচাই করা হয়।',
    },
  ],
  auditChecklist: [
    'All direct search keywords stripped from the prompt without introducing ambiguity',
    'Every hop backed by independent, publicly verifiable historical records',
    'Secondary-caption distraction (“Ramsden chain”) explicitly separated from primary fact',
    'Two-part ground truth (7 ft 11 in + Joseph Olliver) uniquely and unambiguously provable',
  ],
  auditChecklistBn: [
    'কোনো অস্পষ্টতা ছাড়াই প্রশ্ন থেকে সরাসরি সার্চ কি-ওয়ার্ড বাদ দেওয়া হয়েছে',
    'প্রতিটি ধাপ পৃথক ও উন্মুক্তভাবে যাচাইযোগ্য ঐতিহাসিক নথি দ্বারা প্রমাণিত',
    'সেকেন্ডারি ক্যাপশনের বিভ্রান্তি (“Ramsden chain”) প্রাইমারি তথ্য থেকে আলাদা করা হয়েছে',
    'দুই অংশের চূড়ান্ত উত্তর (৭ ফুট ১১ ইঞ্চি + Joseph Olliver) স্পষ্ট ও দ্ব্যর্থহীনভাবে প্রমাণযোগ্য',
  ],
  summaryNote:
    'Original illustrative benchmark sample demonstrating backward-engineered prompt construction, distractor analysis, and auditable multi-hop verification using publicly documented historical sources—zero confidential client benchmark data.',
  summaryNoteBn:
    'উন্মুক্ত ও যাচাইযোগ্য ঐতিহাসিক সূত্র ব্যবহার করে বিপরীত-প্রকৌশলে প্রশ্ন তৈরি, বিভ্রান্তি বিশ্লেষণ এবং প্রমাণযোগ্য মাল্টি-হপ যাচাই প্রক্রিয়া দেখাতে তৈরি মৌলিক নমুনা—কোনো গোপন ক্লায়েন্ট বেঞ্চমার্ক ডেটা নয়।',
};

export const RLHF_SAMPLES: RlhfSample[] = [
  {
    id: 'bengali-localization',
    tabLabel: 'Bengali Localization',
    tabLabelBn: 'বাংলা লোকালাইজেশন',
    category: 'Illustrative Sample · Regional Variant & Tone',
    categoryBn: 'কাল্পনিক উদাহরণ · আঞ্চলিক ভাষা ও টোন',
    isIllustrative: true,
    prompt:
      'Write a polite two-sentence Bangladeshi Bengali SMS notifying a customer that their parcel delivery has been rescheduled to tomorrow afternoon due to rain.',
    criteria: [
      'Must use natural Bangladeshi Bengali phrasing (not literal translationese)',
      'Exact length constraint: two polite sentences',
      'Must state both the cause (rain) and updated window (tomorrow afternoon)',
    ],
    criteriaBn: [
      'বাংলাদেশের স্বাভাবিক ও প্রমিত বাংলা ব্যবহার করতে হবে (আক্ষরিক অনুবাদ নয়)',
      'নির্দিষ্ট দৈর্ঘ্য: দুটি ভদ্র বাক্য',
      'কারণ (বৃষ্টি) ও নতুন সময় (আগামীকাল দুপুর/বিকেল) স্পষ্টভাবে উল্লেখ করতে হবে',
    ],
    responseA:
      'প্রিয় গ্রাহক, বৃষ্টির কারণে আপনার পার্সেলের ডেলিভারি আগামীকাল দুপুরের পর নির্ধারণ করা হয়েছে। সাময়িক অসুবিধার জন্য আমরা আন্তরিকভাবে দুঃখিত; যেকোনো প্রয়োজনে আমাদের হেল্পলাইনে যোগাযোগ করুন।',
    responseB:
      'হ্যালো কাস্টমার, বৃষ্টি হওয়ার দরুন আপনার প্যাকেজ আজকে পৌঁছানো সম্ভবপর হচ্ছে না। আমরা কালকে পরের বেলাতে এটি পুনঃনির্ধারণ করছি এবং আশা করছি আপনি বুঝবেন। ধন্যবাদ!',
    preferred: 'A',
    scores: [
      {
        criterion: 'Regional Naturalness',
        criterionBn: 'আঞ্চলিক স্বাভাবিকতা',
        scoreA: 5,
        scoreB: 2,
      },
      {
        criterion: 'Instruction Adherence',
        criterionBn: 'নির্দেশনা অনুসরণ',
        scoreA: 5,
        scoreB: 3,
      },
      {
        criterion: 'Tone & Courtesy',
        criterionBn: 'ভাষা ও সৌজন্যতা',
        scoreA: 5,
        scoreB: 3,
      },
      {
        criterion: 'Clarity & Readability',
        criterionBn: 'স্পষ্টতা ও পাঠযোগ্যতা',
        scoreA: 5,
        scoreB: 3,
      },
    ],
    rationale:
      'Response A is clearly preferred. It uses natural, idiomatic Bangladeshi Bengali ("প্রিয় গ্রাহক", "আগামীকাল দুপুরের পর"), keeps the exact two-sentence constraint, and conveys both the weather cause and apology professionally. Response B reads as awkward translationese ("সম্ভবপর হচ্ছে না", "কালকে পরের বেলাতে"), breaks the two-sentence limit with a third fragment ("ধন্যবাদ!"), and uses less polished customer-service wording.',
    rationaleBn:
      'Response A স্পষ্টভাবেই শ্রেয়। এতে বাংলাদেশের স্বাভাবিক ও প্রমিত গ্রাহকসেবার বাংলা ("প্রিয় গ্রাহক", "আগামীকাল দুপুরের পর") ব্যবহৃত হয়েছে, দুটি বাক্যের সীমা মানা হয়েছে এবং বৃষ্টির কারণ ও দুঃখপ্রকাশ পরিষ্কারভাবে রয়েছে। অন্যদিকে Response B-তে অস্বাভাবিক আক্ষরিক অনুবাদের ছাপ ("সম্ভবপর হচ্ছে না", "কালকে পরের বেলাতে") আছে এবং শেষে "ধন্যবাদ!" যোগ করায় বাক্যসীমা ভঙ্গ হয়েছে।',
  },
  {
    id: 'instruction-factuality',
    tabLabel: 'Instruction & Factuality',
    tabLabelBn: 'নির্দেশনা ও তথ্যসত্যতা',
    category: 'Illustrative Sample · Rubric-Based LLM Evaluation',
    categoryBn: 'কাল্পনিক উদাহরণ · রুব্রিক-ভিত্তিক মূল্যায়ন',
    isIllustrative: true,
    prompt:
      'In strictly 3 bullet points (each under 18 words), explain why PII redaction matters when preparing conversational text datasets for AI training. Do not include an intro or outro sentence.',
    criteria: [
      'Exactly 3 bullet points with zero intro or outro prose',
      'Every bullet strictly under 18 words',
      'Factually accurate coverage of privacy, compliance, and memorization risk',
    ],
    criteriaBn: [
      'কোনো ভূমিকা বা উপসংহার ছাড়া ঠিক ৩টি বুলেট পয়েন্ট',
      'প্রতিটি বুলেট ১৮ শব্দের নিচে হতে হবে',
      'গোপনীয়তা, কমপ্লায়েন্স ও মডেলের ডেটা মেমোরাইজেশন ঝুঁকির সঠিক ব্যাখ্যা',
    ],
    responseA:
      'Sure! Here is why PII redaction is important:\n• It removes names, phones, and addresses so user identities stay protected during dataset review.\n• It reduces the risk of models memorizing and leaking sensitive personal details later.\n• It helps teams stay compliant with privacy regulations and internal data-handling guidelines.\nHope this helps!',
    responseB:
      '• Removes names, numbers, and addresses to protect individual user identities during annotation.\n• Prevents models from memorizing and accidentally exposing sensitive personal information in future outputs.\n• Supports compliance with privacy rules and responsible dataset-governance standards across evaluation teams.',
    preferred: 'B',
    scores: [
      {
        criterion: 'Negative Constraint Adherence',
        criterionBn: 'নেগেটিভ নির্দেশনা পালন',
        scoreA: 2,
        scoreB: 5,
      },
      {
        criterion: 'Word-Count Precision',
        criterionBn: 'শব্দসীমা নির্ভুলতা',
        scoreA: 5,
        scoreB: 5,
      },
      {
        criterion: 'Factuality & Completeness',
        criterionBn: 'তথ্যসত্যতা ও পূর্ণতা',
        scoreA: 4,
        scoreB: 5,
      },
      {
        criterion: 'Clarity & Conciseness',
        criterionBn: 'স্পষ্টতা ও সংক্ষিপ্ততা',
        scoreA: 4,
        scoreB: 5,
      },
    ],
    rationale:
      'Response B is preferred because it satisfies every hard constraint: exactly three bullets, each under 18 words (12, 13, and 12 words), with zero preamble or closing filler. Both models cover privacy, memorization risk, and compliance accurately, but Response A explicitly violates the negative constraint by adding both an intro sentence ("Sure! Here is...") and an outro ("Hope this helps!").',
    rationaleBn:
      'Response B শ্রেয় কারণ এটি প্রতিটি শর্ত পুরোপুরি মেনে চলেছে—কোনো ভূমিকা বা উপসংহার ছাড়াই ঠিক ৩টি বুলেট এবং প্রতিটি ১৮ শব্দের নিচে (১২, ১৩ ও ১২ শব্দ)। উভয় উত্তরেই গোপনীয়তা, মেমোরাইজেশন ঝুঁকি ও কমপ্লায়েন্স সঠিকভাবে এসেছে, তবে Response A শুরুতে ও শেষে অতিরিক্ত বাক্য যোগ করে স্পষ্ট নেগেটিভ নির্দেশনা ভঙ্গ করেছে।',
  },
];

export const TASK_VOLUME_BREAKDOWN: TaskVolumeItem[] = [
  {
    id: 'rws-bengali',
    label: 'Bengali Sentence Review & QA',
    labelBn: 'বাংলা বাক্য পর্যালোচনা ও QA',
    source: 'RWS · Jul–Dec 2025',
    sourceBn: 'RWS · জুলাই–ডিসেম্বর ২০২৫',
    count: 3078,
    note: '91% reported accuracy',
    noteBn: '৯১% রিপোর্টেড অ্যাকুরেসি',
  },
  {
    id: 'sms-qa',
    label: 'Bengali SMS Data QA',
    labelBn: 'বাংলা SMS ডেটা QA',
    source: 'TELUS Digital AI Community · Aug–Oct 2026',
    sourceBn: 'TELUS Digital AI Community · আগস্ট–অক্টোবর ২০২৬',
    count: 2500,
    note: '95% reported QA accuracy',
    noteBn: '৯৫% রিপোর্টেড QA অ্যাকুরেসি',
  },
  {
    id: 'audio-ann',
    label: 'Audio Annotations',
    labelBn: 'অডিও অ্যানোটেশন',
    source: 'Outlier · Jan–Jul 2026',
    sourceBn: 'Outlier · জানুয়ারি–জুলাই ২০২৬',
    count: 2000,
  },
  {
    id: 'llm-eval',
    label: 'AI-Generated Responses Evaluated',
    labelBn: 'মূল্যায়নকৃত AI-জেনারেটেড উত্তর',
    source: 'Outlier · Jan–Jul 2026',
    sourceBn: 'Outlier · জানুয়ারি–জুলাই ২০২৬',
    count: 1500,
    note: '84% reported accuracy',
    noteBn: '৮৪% রিপোর্টেড অ্যাকুরেসি',
  },
  {
    id: 'video-ann',
    label: 'Video Annotations',
    labelBn: 'ভিডিও অ্যানোটেশন',
    source: 'Outlier · Jan–Jul 2026',
    sourceBn: 'Outlier · জানুয়ারি–জুলাই ২০২৬',
    count: 200,
  },
  {
    id: 'multimodal-qa',
    label: 'Multimodal Data QA Tasks',
    labelBn: 'মাল্টিমোডাল ডেটা QA কাজ',
    source: 'Outlier · Jan–Jul 2026',
    sourceBn: 'Outlier · জানুয়ারি–জুলাই ২০২৬',
    count: 200,
  },
];

export const AUDIO_HOURS_AUDITED = {
  hours: 50,
  label: 'Audio Transcription QA Audited',
  labelBn: 'অডিও ট্রান্সক্রিপশন QA অডিট',
  source: 'Appen Experts · Oct–Dec 2026',
  sourceBn: 'Appen Experts · অক্টোবর–ডিসেম্বর ২০২৬',
  note: '90% QA pass rate · Tracked separately in hours (not combined with item counts).',
  noteBn: '৯০% QA পাস রেট · ঘণ্টা হিসেবে আলাদাভাবে গণনা করা হয়েছে (আইটেম সংখ্যার সাথে যোগ করা হয়নি)।',
};

export const QA_WORKFLOW_STEPS: WorkflowStep[] = [
  {
    id: 'calibration',
    stepNumber: '01',
    shortTitle: 'Guidelines',
    shortTitleBn: 'গাইডলাইন',
    title: 'Guideline & Taxonomy Calibration',
    titleBn: 'গাইডলাইন ও ট্যাক্সোনমি বিশ্লেষণ',
    summary:
      'Map every prompt instruction, negative constraint, acceptance criterion, and target regional variant before scoring or labeling.',
    summaryBn:
      'স্কোরিং বা লেবেলিং শুরুর আগে প্রতিটি নির্দেশনা, নেগেটিভ শর্ত, গ্রহণযোগ্যতার মানদণ্ড ও আঞ্চলিক ভাষার ধরন নির্ধারণ করি।',
    checks: [
      'Parse explicit constraints, formatting rules, and edge-case definitions',
      'Confirm target variant: Bangladeshi Bengali, Indian Bengali, or US/UK/AU English',
      'Align label definitions with task-specific taxonomies',
    ],
    checksBn: [
      'নির্দেশনা, ফরম্যাটিং নিয়ম ও ব্যতিক্রমী শর্তসমূহ যাচাই',
      'লক্ষ্য ভাষা নিশ্চিতকরণ: বাংলাদেশি বাংলা, ভারতীয় বাংলা বা US/UK/AU ইংরেজি',
      'নির্দিষ্ট ট্যাক্সোনমি অনুযায়ী লেবেল সংজ্ঞা মিলিয়ে নেওয়া',
    ],
    output: 'Clear evaluation checklist anchored to the project specification',
    outputBn: 'প্রজেক্টের নিয়ম অনুযায়ী সুস্পষ্ট মূল্যায়ন চেকলিস্ট',
  },
  {
    id: 'modality-review',
    stepNumber: '02',
    shortTitle: 'Modality & Privacy',
    shortTitleBn: 'মডালিটি ও প্রাইভেসি',
    title: 'Modality, Fidelity & Privacy Review',
    titleBn: 'মডালিটি, নির্ভুলতা ও গোপনীয়তা যাচাই',
    summary:
      'Inspect text, audio, video, and image inputs for source fidelity, speaker-turn accuracy, timing alignment, and PII-redaction compliance.',
    summaryBn:
      'টেক্সট, অডিও, ভিডিও ও ইমেজ ডেটাতে মূল অডিওর সাথে মিল, স্পিকার-টার্ন, টাইমিং অ্যালাইনমেন্ট ও PII-রিডাকশন যাচাই করি।',
    checks: [
      'Check disfluency, background-noise notation, and punctuation accuracy',
      'Screen submissions for personal identifiable information (PII) and confidentiality rules',
      'Audit dataset completeness and consistent label formatting',
    ],
    checksBn: [
      'অস্পষ্টতা, ব্যাকগ্রাউন্ড নয়েজ নোটেশন ও বিরামচিহ্নের সঠিকতা পরীক্ষা',
      'PII ও গোপনীয়তার শর্তাবলি মেনে চলা হচ্ছে কি না যাচাই',
      'ডেটাসেটের পূর্ণতা ও লেবেলিংয়ের ধারাবাহিকতা অডিট',
    ],
    output: 'Policy-compliant, error-checked annotations and transcripts',
    outputBn: 'নীতিমালা-সম্মত ও ত্রুটিমুক্ত অ্যানোটেশন ও ট্রান্সক্রিপ্ট',
  },
  {
    id: 'comparative-scoring',
    stepNumber: '03',
    shortTitle: 'Rubric Scoring',
    shortTitleBn: 'রুব্রিক স্কোরিং',
    title: 'Comparative Rubric Scoring & Audits',
    titleBn: 'তুলনামূলক রুব্রিক স্কোরিং ও অডিট',
    summary:
      'Evaluate model outputs side by side across factuality, relevance, clarity, completeness, safety, and linguistic naturalness.',
    summaryBn:
      'তথ্যসত্যতা, প্রাসঙ্গিকতা, স্পষ্টতা, পূর্ণতা, AI সেফটি এবং ভাষাগত স্বাভাবিকতার ভিত্তিতে মডেল উত্তর পাশাপাশি মূল্যায়ন করি।',
    checks: [
      'Verify factual claims through targeted online research and cross-checking',
      'Distinguish natural regional phrasing from literal translationese',
      'Apply harmful-content and AI safety conformity guidelines rigorously',
    ],
    checksBn: [
      'অনলাইন রিসার্চ ও ক্রস-চেকিংয়ের মাধ্যমে তথ্যের সত্যতা যাচাই',
      'স্বাভাবিক আঞ্চলিক ভাষা ও আক্ষরিক অনুবাদের পার্থক্য শনাক্তকরণ',
      'হার্মফুল-কনটেন্ট ও AI সেফটি নীতিমালা কঠোরভাবে অনুসরণ',
    ],
    output: 'Calibrated numeric scores and defensible preference rankings',
    outputBn: 'সমন্বিত স্কোর ও যুক্তিসঙ্গত প্রেফারেন্স র‍্যাংকিং',
  },
  {
    id: 'evidence-rationale',
    stepNumber: '04',
    shortTitle: 'Rationale',
    shortTitleBn: 'যৌক্তিক ব্যাখ্যা',
    title: 'Evidence-Based Rationale & QA Sign-Off',
    titleBn: 'প্রমাণ-ভিত্তিক ব্যাখ্যা ও QA চূড়ান্তকরণ',
    summary:
      'Document concise, traceable justifications highlighting concrete strengths, omissions, factual errors, and guideline deviations.',
    summaryBn:
      'উত্তরের শক্তি, বাদ পড়া তথ্য, তথ্যগত ত্রুটি ও নিয়ম ভঙ্গের সুনির্দিষ্ট উদাহরণসহ সংক্ষিপ্ত ও নির্ভরযোগ্য ব্যাখ্যা লিখি।',
    checks: [
      'Cite exact text spans, timestamps, or guideline clauses behind each score',
      'Re-check formatting, completeness, and consistency prior to submission',
      'Maintain reproducible quality across high-volume repetitive queues',
    ],
    checksBn: [
      'প্রতিটি স্কোরের পক্ষে নির্দিষ্ট অংশ, টাইমস্ট্যাম্প বা গাইডলাইন উল্লেখ',
      'সাবমিশনের আগে ফরম্যাটিং, পূর্ণতা ও সামঞ্জস্য পুনরায় যাচাই',
      'বড় ভলিউমের কাজেও একই মানের ধারাবাহিকতা বজায় রাখা',
    ],
    output: 'Audit-ready RLHF rationale supporting downstream model tuning',
    outputBn: 'মডেল উন্নয়নে সহায়ক অডিট-রেডি RLHF যৌক্তিক ব্যাখ্যা',
  },
];

export const REGIONAL_LANGUAGE_MATRIX: RegionalLanguageRow[] = [
  {
    variant: 'Bengali (Bangladesh)',
    variantBn: 'বাংলা (বাংলাদেশ)',
    proficiency: 'Native',
    proficiencyBn: 'মাতৃভাষা',
    focus: 'SMS QA, speech transcription review, naturalness, cultural nuance & post-editing',
    focusBn: 'SMS QA, স্পিচ ট্রান্সক্রিপশন রিভিউ, স্বাভাবিকতা, সাংস্কৃতিক প্রাসঙ্গিকতা ও পোস্ট-এডিটিং',
  },
  {
    variant: 'Bengali (India)',
    variantBn: 'বাংলা (ভারত)',
    proficiency: 'Native',
    proficiencyBn: 'মাতৃভাষা',
    focus: 'Regional variant validation, terminology checks, meaning preservation & localization QA',
    focusBn: 'আঞ্চলিক ব্যবহার যাচাই, পরিভাষা পরীক্ষা, অর্থ সংরক্ষণ ও লোকালাইজেশন QA',
  },
  {
    variant: 'English (US, UK & AU)',
    variantBn: 'ইংরেজি (US, UK ও AU)',
    proficiency: 'Advanced',
    proficiencyBn: 'উন্নত',
    focus: 'LLM rubric evaluation, instruction adherence, fact-checking & English usage QA',
    focusBn: 'LLM রুব্রিক মূল্যায়ন, নির্দেশনা পালন, ফ্যাক্ট-চেকিং ও ইংরেজি ব্যবহার QA',
  },
];

export const RECRUITER_FAQS: RecruiterFaqItem[] = [
  {
    id: 'availability',
    question: 'What is your current availability and preferred work arrangement?',
    questionBn: 'আপনার বর্তমান প্রাপ্যতা ও পছন্দের কাজের ধরন কী?',
    answer:
      'I am immediately available for remote contract, project-based, and ongoing roles at 40+ hours per week. Based in Dhaka, Bangladesh (UTC+6), I offer flexible overlap with distributed EU, US, and AU AI training and QA teams.',
    answerBn:
      'আমি সপ্তাহে ৪০+ ঘণ্টা রিমোট কন্ট্রাক্ট, প্রজেক্ট-ভিত্তিক বা চলমান কাজের জন্য তাৎক্ষণিকভাবে প্রস্তুত। ঢাকা, বাংলাদেশ (UTC+6) থেকে EU, US ও AU রিমোট AI ট্রেনিং ও QA টিমের সাথে সুবিধাজনক সময়ে সমন্বয় করে কাজ করতে অভ্যস্ত।',
  },
  {
    id: 'variants',
    question: 'Which Bengali and English regional variants do you cover?',
    questionBn: 'কোন কোন বাংলা ও ইংরেজি আঞ্চলিক ধরনে আপনি কাজ করেন?',
    answer:
      'I am a native Bengali evaluator covering both Bangladeshi and Indian Bengali variants across localization, SMS QA, and speech transcription. In English, I work at an advanced level across US, UK, and Australian usage.',
    answerBn:
      'আমি মাতৃভাষী বাংলা মূল্যায়নকারী হিসেবে বাংলাদেশি এবং ভারতীয় উভয় বাংলার লোকালাইজেশন, SMS QA ও স্পিচ ট্রান্সক্রিপশন নিয়ে কাজ করি। ইংরেজিতে US, UK এবং Australian ব্যবহারে উন্নত দক্ষতা রয়েছে।',
  },
  {
    id: 'privacy',
    question: 'Do you have experience with PII redaction, confidentiality, and AI safety rules?',
    questionBn: 'PII রিডাকশন, গোপনীয়তা ও AI সেফটি নীতিমালায় আপনার অভিজ্ঞতা আছে কি?',
    answer:
      'Yes. I applied privacy and PII-redaction checks during 2,500 Bengali SMS QA reviews at TELUS Digital AI Community and scored 100% on OneForma’s Harmful Content Conformity Certification.',
    answerBn:
      'হ্যাঁ। TELUS Digital AI Community-তে ২,৫০০টি বাংলা SMS QA পর্যালোচনায় PII-রিডাকশন ও গোপনীয়তা যাচাই করেছি এবং OneForma-র Harmful Content Conformity Certification-এ ১০০% স্কোর অর্জন করেছি।',
  },
  {
    id: 'tools',
    question: 'Which AI platforms and productivity tools are you already familiar with?',
    questionBn: 'কোন কোন AI প্ল্যাটফর্ম ও টুলসে আপনার অভিজ্ঞতা রয়েছে?',
    answer:
      'Platforms include Outlier, OneForma, Scale AI, RWS TrainAI, Appen Experts, TELUS Digital, Mindrift, and AfterQuery, alongside Microsoft Excel, Word, Google Sheets, Google Docs, SQL, and Canva.',
    answerBn:
      'প্ল্যাটফর্মের মধ্যে রয়েছে Outlier, OneForma, Scale AI, RWS TrainAI, Appen Experts, TELUS Digital, Mindrift ও AfterQuery; এবং টুলসের মধ্যে Microsoft Excel, Word, Google Sheets, Google Docs, SQL ও Canva।',
  },
];

export const RETOUCHING_SAMPLES: RetouchingSample[] = [
  {
    id: 'portrait-retouching',
    tabLabel: 'Portrait Retouching',
    tabLabelBn: 'পোর্ট্রেট রিটাচিং',
    discipline: 'Illustrative Demonstration · Editorial Beauty & Studio Cleanup',
    disciplineBn: 'নমুনা প্রদর্শনী · এডিটোরিয়াল বিউটি ও স্টুডিও ক্লিনআপ',
    title: 'Frequency-Separation Portrait Retouching',
    titleBn: 'ন্যাচারাল টেক্সচারসহ পোর্ট্রেট রিটাচিং',
    summary:
      'Demonstrates commercial studio retouching that removes distracting blemishes, flyaway hairs, garment lint, and backdrop creases while strictly preserving authentic skin pores and natural facial structure.',
    summaryBn:
      'প্রাকৃতিক ত্বকের টেক্সচার ও মুখের গড়ন অক্ষুণ্ণ রেখে দাগ, এলোমেলো চুল, পোশাকের লিন্ট এবং ব্যাকড্রপের ভাঁজ পরিষ্কার করে প্রফেশনাল স্টুডিও লুক তৈরি করা হয়েছে।',
    beforeSrc: './samples/portrait-before.jpg',
    afterSrc: './samples/portrait-after.jpg',
    beforeAlt: 'Unretouched studio portrait before frequency-separation cleanup',
    afterAlt: 'Retouched commercial studio portrait with preserved natural skin texture',
    isIllustrative: true,
    techniques: [
      'Texture-preserving blemish, redness, and under-eye shadow balancing',
      'Fine flyaway hair cleanup while keeping an authentic silhouette',
      'Blazer lint removal and seamless studio backdrop smoothing',
      'Subtle key-light sculpting, eye catchlight clarity, and editorial color grade',
    ],
    techniquesBn: [
      'ত্বকের আসল টেক্সচার ধরে রেখে দাগ, লালচে ভাব ও চোখের নিচের ছায়া সমন্বয়',
      'স্বাভাবিক আউটলাইন অক্ষুণ্ণ রেখে এলোমেলো চুল পরিষ্কার করা',
      'ব্লেজারের লিন্ট রিমুভ ও স্টুডিও ব্যাকড্রপ মসৃণ করা',
      'হালকা লাইট স্কাল্পটিং, চোখের উজ্জ্বলতা ও এডিটোরিয়াল কালার গ্রেডিং',
    ],
    qaChecks: [
      'Zero over-smoothing or plastic skin artifacts at 100% zoom inspection',
      'Consistent skin-tone harmony between face, neck, and ears',
      'No haloing along hairline edges or blazer shoulders',
    ],
    qaChecksBn: [
      '১০০% জুমেও অতিরিক্ত ব্লার বা কৃত্রিম প্লাস্টিক ত্বক নেই',
      'মুখ, গলা ও কানের স্কিন-টোনের নিখুঁত সামঞ্জস্য',
      'চুলের প্রান্ত ও কাঁধের বর্ডারে কোনো হ্যালো বা মাস্কিং ত্রুটি নেই',
    ],
  },
  {
    id: 'product-compositing',
    tabLabel: 'Product Compositing',
    tabLabelBn: 'প্রোডাক্ট কম্পোজিটিং',
    discipline: 'Illustrative Demonstration · Luxury Packshot & Relighting',
    disciplineBn: 'নমুনা প্রদর্শনী · লাক্সারি প্রোডাক্ট ও রিলাইটিং',
    title: 'Glass Cleanup, Background Composite & Relighting',
    titleBn: 'গ্লাস ক্লিনআপ, ব্যাকগ্রাউন্ড কম্পোজিট ও রিলাইটিং',
    summary:
      'Transforms a flat raw packshot into a moody commercial advertising composite by removing dust and glare, masking clean glass edges, grounding the bottle on wet volcanic slate, and painting realistic amber caustics.',
    summaryBn:
      'সাধারণ ফ্ল্যাট প্রোডাক্ট ছবিকে ধুলাবালি ও অতিরিক্ত গ্লেয়ার মুক্ত করে ডার্ক ভলকানিক স্লেটের ওপর স্থাপন, অ্যাম্বার ব্যাকলাইট ও বাস্তবসম্মত রিফ্লেকশনসহ বিজ্ঞাপন-মানের কম্পোজিট তৈরি করা হয়েছে।',
    beforeSrc: './samples/product-before.jpg',
    afterSrc: './samples/product-after.jpg',
    beforeAlt: 'Raw flat-lit glass perfume bottle on plain grey paper sweep before compositing',
    afterAlt: 'Retouched and composited perfume bottle on wet dark slate with amber caustics',
    isIllustrative: true,
    techniques: [
      'Dust-speck removal across matte black cap and transparent glass edges',
      'Clean alpha extraction preserving refraction through liquid and glass walls',
      'Wet volcanic slate surface composite with moody atmospheric backdrop',
      'Painted amber backlighting, realistic contact shadows, and water caustics',
    ],
    techniquesBn: [
      'ম্যাট ক্যাপ ও স্বচ্ছ কাচের প্রান্ত থেকে সব ধুলাবালি ও দাগ অপসারণ',
      'তরল ও কাচের স্বচ্ছতা বজায় রেখে নিখুঁত ব্যাকগ্রাউন্ড মাস্কিং',
      'ভেজা ডার্ক স্লেট সারফেস ও অ্যাটমোস্ফেরিক ব্যাকড্রপ কম্পোজিটিং',
      'বাস্তবসম্মত অ্যাম্বার ব্যাকলাইটিং, কন্টাক্ট শ্যাডো ও কস্টিক রিফ্লেকশন',
    ],
    qaChecks: [
      'Contact shadow density matches light direction and bottle weight',
      'Specular rim highlights align consistently with background glow',
      'Zero fringe pixels or color contamination along glass silhouette',
    ],
    qaChecksBn: [
      'বোতলের ওজন ও আলোর দিকের সাথে কন্টাক্ট শ্যাডোর সঠিক সামঞ্জস্য',
      'ব্যাকগ্রাউন্ড গ্লোর সাথে কাচের রিম হাইলাইটের স্বাভাবিক মিল',
      'কাচের প্রান্তে কোনো অপ্রত্যাশিত ফ্রিঞ্জ বা রঙের বিকৃতি নেই',
    ],
  },
  {
    id: 'arch-day-to-dusk',
    tabLabel: 'Day-to-Dusk & Cleanup',
    tabLabelBn: 'ডে-টু-ডাস্ক ও ক্লিনআপ',
    discipline: 'Illustrative Demonstration · Architectural Retouching',
    disciplineBn: 'নমুনা প্রদর্শনী · আর্কিটেকচারাল রিটাচিং',
    title: 'Object Removal, Sky Replacement & Twilight Relighting',
    titleBn: 'অবজেক্ট রিমুভাল, স্কাই রিপ্লেসমেন্ট ও টোয়াইলাইট লাইটিং',
    summary:
      'Converts an overcast architectural shot into a twilight hero image by erasing overhead wires and street clutter, replacing the sky, balancing interior window glow, and keeping foreground wet asphalt physically authentic.',
    summaryBn:
      'মেঘলা দিনের আর্কিটেকচারাল ছবি থেকে বৈদ্যুতিক তার ও অপ্রয়োজনীয় অবজেক্ট মুছে, আকাশ পরিবর্তন করে এবং ভেতরের উষ্ণ আলো ও পুলের প্রতিফলন মিলিয়ে বাস্তবসম্মত সন্ধ্যার ছবি তৈরি করা হয়েছে।',
    beforeSrc: './samples/arch-before.jpg',
    afterSrc: './samples/arch-after.jpg',
    beforeAlt: 'Overcast modern concrete villa with power lines and orange traffic cone before retouching',
    afterAlt: 'Twilight day-to-dusk retouched concrete villa with warm interior lights and clean sky',
    isIllustrative: true,
    techniques: [
      'Clean removal of overhead utility wires, pole, and foreground traffic cone',
      'Natural twilight blue-hour sky replacement with warm horizon blending',
      'Balanced interior window illumination and exterior architectural uplighting',
      'Perspective-accurate reflection blending confined strictly inside the pool',
    ],
    techniquesBn: [
      'উপরের বৈদ্যুতিক তার, খুঁটি ও সামনের ট্রাফিক কোন নিখুঁতভাবে অপসারণ',
      'উষ্ণ দিগন্তসহ স্বাভাবিক ব্লু-আওয়ার টোয়াইলাইট আকাশ প্রতিস্থাপন',
      'ভেতরের উষ্ণ আলো ও দেয়ালের আর্কিটেকচারাল আপলাইটিং সমন্বয়',
      'শুধুমাত্র সুইমিং পুলের ভেতরে সঠিক পার্সপেক্টিভ প্রতিফলন সংযোজন',
    ],
    qaChecks: [
      'Foreground asphalt road preserved realistically with zero false reflections',
      'Straight architectural verticals and roofline edges free of cloning artifacts',
      'Cool sky ambient light balanced cleanly against warm interior color temperature',
    ],
    qaChecksBn: [
      'সামনের রাস্তার আসফাল্ট স্বাভাবিক রাখা হয়েছে—কোনো অবাস্তব প্রতিফলন নেই',
      'বিল্ডিংয়ের সোজা লাইন ও ছাদের কিনারা ক্লোনিং ত্রুটি থেকে মুক্ত',
      'ঠান্ডা আকাশের আলো ও ঘরের উষ্ণ আলোর কালার টেম্পারেচারের নিখুঁত ভারসাম্য',
    ],
  },
];

export const IMAGE_ANNOTATION_SAMPLES: ImageAnnotationSample[] = [
  {
    id: 'street-detection',
    tabLabel: 'Street Detection',
    tabLabelBn: 'স্ট্রিট ডিটেকশন',
    discipline: 'Illustrative Demonstration · 2D Bounding Box & Traffic QA',
    disciplineBn: 'কাল্পনিক উদাহরণ · ২ডি বাউন্ডিং বক্স ও ট্রাফিক QA',
    title: 'Urban Intersection Object Detection & Attribute Labeling',
    titleBn: 'শহুরে রাস্তার অবজেক্ট ডিটেকশন ও অ্যাট্রিবিউট লেবেলিং',
    summary:
      'Demonstrates tight 2D bounding-box placement, hierarchical taxonomy classes, occlusion/truncation flags, and guideline-driven QA auditing across dynamic road users.',
    summaryBn:
      'চলমান যানবাহন ও পথচারীদের ওপর নিখুঁত ২ডি বাউন্ডিং বক্স, ট্যাক্সোনমি ক্লাস, অক্লুশন/ট্রাঙ্কেশন ফ্ল্যাগ এবং গাইডলাইন-ভিত্তিক QA অডিটের নমুনা প্রদর্শনী।',
    imageSrc: './samples/anno-street.jpg',
    imageAlt:
      'Urban street intersection with silver sedan, pedestrian on crosswalk, white delivery van, red bicycle cyclist, and green traffic signal',
    width: 1200,
    height: 896,
    isIllustrative: true,
    boxes: [
      {
        id: 'car_01',
        label: 'Car (Sedan)',
        labelBn: 'গাড়ি (সিডান)',
        category: 'vehicle',
        x: 158,
        y: 492,
        w: 350,
        h: 162,
        attributes: [
          { key: 'Color', keyBn: 'রঙ', value: 'Silver', valueBn: 'সিলভার' },
          { key: 'State', keyBn: 'অবস্থা', value: 'Moving', valueBn: 'চলমান' },
          { key: 'Occlusion', keyBn: 'অক্লুশন', value: '0%', valueBn: '০%' },
          { key: 'Truncated', keyBn: 'ট্রাঙ্কেটেড', value: 'false', valueBn: 'না' },
        ],
        qaStatus: 'verified',
        qaNote:
          'Tight fit across front bumper, roof edge, rear bumper, and contact tires with zero excess asphalt margin.',
        qaNoteBn:
          'সামনের বাম্পার, ছাদ, পেছনের বাম্পার ও চাকা পর্যন্ত বাড়তি মার্জিন ছাড়া নিখুঁত বাউন্ডিং বক্স।',
      },
      {
        id: 'ped_01',
        label: 'Pedestrian',
        labelBn: 'পথচারী',
        category: 'person',
        x: 626,
        y: 478,
        w: 88,
        h: 168,
        attributes: [
          { key: 'Zone', keyBn: 'অবস্থান', value: 'Crosswalk', valueBn: 'জেব্রা ক্রসিং' },
          { key: 'Action', keyBn: 'কাজ', value: 'Walking', valueBn: 'হাঁটছে' },
          { key: 'Gear', keyBn: 'অ্যাক্সেসরিজ', value: 'Backpack', valueBn: 'ব্যাকপ্যাক' },
          { key: 'Occlusion', keyBn: 'অক্লুশন', value: '0%', valueBn: '০%' },
        ],
        qaStatus: 'verified',
        qaNote:
          'Backpack correctly included inside the person instance box per standard pedestrian taxonomy rules.',
        qaNoteBn:
          'পেডেস্ট্রিয়ান ট্যাক্সোনমি নিয়ম অনুযায়ী ব্যাকপ্যাকসহ সম্পূর্ণ ব্যক্তি একই বক্সে অন্তর্ভুক্ত করা হয়েছে।',
      },
      {
        id: 'van_01',
        label: 'Delivery Van',
        labelBn: 'ডেলিভারি ভ্যান',
        category: 'vehicle',
        x: 702,
        y: 420,
        w: 132,
        h: 120,
        attributes: [
          { key: 'Class', keyBn: 'ক্লাস', value: 'Light Commercial', valueBn: 'হালকা বাণিজ্যিক' },
          { key: 'Color', keyBn: 'রঙ', value: 'White', valueBn: 'সাদা' },
          { key: 'State', keyBn: 'অবস্থা', value: 'Moving', valueBn: 'চলমান' },
          { key: 'Occlusion', keyBn: 'অক্লুশন', value: '0%', valueBn: '০%' },
        ],
        qaStatus: 'verified',
        qaNote:
          'Rear-view silhouette properly separated from background lane markings and distant traffic.',
        qaNoteBn:
          'পেছনের লেনের দাগ ও দূরবর্তী গাড়ি থেকে ভ্যানের সীমারেখা নিখুঁতভাবে আলাদা করা হয়েছে।',
      },
      {
        id: 'cyc_01',
        label: 'Cyclist + Bicycle',
        labelBn: 'সাইক্লিস্ট ও বাইসাইকেল',
        badgeLabel: 'Cyclist',
        category: 'person',
        x: 1036,
        y: 452,
        w: 152,
        h: 152,
        attributes: [
          { key: 'Class', keyBn: 'ক্লাস', value: 'Vulnerable Road User', valueBn: 'সড়ক ব্যবহারকারী' },
          { key: 'Helmet', keyBn: 'হেলমেট', value: 'true', valueBn: 'হ্যাঁ' },
          { key: 'Occlusion', keyBn: 'অক্লুশন', value: '0%', valueBn: '০%' },
          { key: 'Truncated', keyBn: 'ট্রাঙ্কেটেড', value: 'true (~4%)', valueBn: 'হ্যাঁ (~৪%)' },
        ],
        qaStatus: 'flagged',
        qaNote:
          'QA Audit Catch: Rear tire approaches right frame edge — verify Truncated=true flag and check rider+bike grouped taxonomy.',
        qaNoteBn:
          'QA অডিট নোট: পেছনের চাকা ফ্রেমের ডান কিনারার কাছে থাকায় Truncated=true ফ্ল্যাগ ও রাইডার+সাইকেল গ্রুপিং যাচাই করতে হবে।',
      },
      {
        id: 'sig_01',
        label: 'Traffic Signal',
        labelBn: 'ট্রাফিক সিগন্যাল',
        category: 'signal',
        x: 698,
        y: 127,
        w: 42,
        h: 89,
        attributes: [
          { key: 'State', keyBn: 'অবস্থা', value: 'Green', valueBn: 'সবুজ' },
          { key: 'Mount', keyBn: 'অবস্থান', value: 'Overhead Arm', valueBn: 'ওভারহেড পোল' },
          { key: 'Occlusion', keyBn: 'অক্লুশন', value: '0%', valueBn: '০%' },
        ],
        qaStatus: 'verified',
        qaNote:
          'Tight signal housing crop excluding mounting arm and sky background; state labeled green.',
        qaNoteBn:
          'পোল ও আকাশ বাদ দিয়ে শুধু সিগন্যাল হাউজিং বরাবর বক্স আঁকা হয়েছে এবং অবস্থা সবুজ চিহ্নিত করা হয়েছে।',
      },
    ],
    qaSummary: [
      'Checked bounding-box tightness against ≤ 2 px tolerance across all primary road users',
      'Verified rider+bicycle grouping rule vs. separate-class schema consistency',
      'Confirmed truncation flag caught near right border edge',
    ],
    qaSummaryBn: [
      'প্রতিটি প্রধান সড়ক ব্যবহারকারীর বক্সে ≤ ২ পিক্সেল মার্জিন সহনশীলতা যাচাই করা হয়েছে',
      'রাইডার ও বাইসাইকেল গ্রুপিং নিয়ম এবং ক্লাস স্কিমার সামঞ্জস্য পরীক্ষা করা হয়েছে',
      'ডান ফ্রেম কিনারার কাছে ট্রাঙ্কেশন ফ্ল্যাগ সঠিকভাবে শনাক্ত করা হয়েছে',
    ],
  },
  {
    id: 'retail-attributes',
    tabLabel: 'Product Attributes',
    tabLabelBn: 'প্রোডাক্ট অ্যাট্রিবিউটস',
    discipline: 'Illustrative Demonstration · E-Commerce Detection & Taxonomy QA',
    disciplineBn: 'কাল্পনিক উদাহরণ · ই-কমার্স ডিটেকশন ও ট্যাক্সোনমি QA',
    title: 'Multi-Object Flat-Lay Classification & Material Tagging',
    titleBn: 'মাল্টি-অবজেক্ট ফ্ল্যাট-লে শ্রেণিবিন্যাস ও ম্যাটেরিয়াল ট্যাগিং',
    summary:
      'Illustrates clean multi-class object localization, fine aspect-ratio QA on thin items, and structured attribute labeling (material, color, orientation) for visual search datasets.',
    summaryBn:
      'ভিজ্যুয়াল সার্চ ডেটাসেটের জন্য পরিষ্কার মাল্টি-ক্লাস অবজেক্ট লোকালাইজেশন, সরু বস্তুর সূক্ষ্ম বাউন্ডিং বক্স QA এবং ম্যাটেরিয়াল ও রঙের ট্যাগিংয়ের নমুনা।',
    imageSrc: './samples/anno-retail.jpg',
    imageAlt:
      'Overhead flat-lay on wooden table showing ceramic coffee mug, black wireless headphones, glass water bottle, green notebook, silver pen, and potted succulent',
    width: 1200,
    height: 896,
    isIllustrative: true,
    boxes: [
      {
        id: 'mug_01',
        label: 'Coffee Mug',
        labelBn: 'কফি মগ',
        category: 'object',
        x: 228,
        y: 80,
        w: 214,
        h: 238,
        attributes: [
          { key: 'Material', keyBn: 'উপাদান', value: 'Matte Ceramic', valueBn: 'ম্যাট সিরামিক' },
          { key: 'Color', keyBn: 'রঙ', value: 'Off-White', valueBn: 'অফ-হোয়াইট' },
          { key: 'Contents', keyBn: 'ভেতরের বস্তু', value: 'Dark Beverage', valueBn: 'কালো কফি' },
        ],
        qaStatus: 'verified',
        qaNote:
          'Handle fully included inside boundary while soft left cast shadow is cleanly excluded.',
        qaNoteBn:
          'হ্যান্ডেলসহ সম্পূর্ণ মগ অন্তর্ভুক্ত এবং বামের হালকা ছায়া বক্স থেকে বাদ রাখা হয়েছে।',
      },
      {
        id: 'hp_01',
        label: 'Headphones',
        labelBn: 'হেডফোন',
        category: 'object',
        x: 738,
        y: 88,
        w: 300,
        h: 282,
        attributes: [
          { key: 'Type', keyBn: 'ধরন', value: 'Over-Ear Wireless', valueBn: 'ওভার-ইয়ার ওয়্যারলেস' },
          { key: 'Color', keyBn: 'রঙ', value: 'Matte Black', valueBn: 'ম্যাট ব্ল্যাক' },
          { key: 'Occlusion', keyBn: 'অক্লুশন', value: '0%', valueBn: '০%' },
        ],
        qaStatus: 'verified',
        qaNote:
          'Headband arc and outer ear-cup contours captured accurately with zero shadow bleed.',
        qaNoteBn:
          'হেডব্যান্ড ও ইয়ার-কাপের বাইরের প্রান্ত ছায়া ছাড়াই নিখুঁতভাবে চিহ্নিত করা হয়েছে।',
      },
      {
        id: 'bot_01',
        label: 'Water Bottle',
        labelBn: 'পানির বোতল',
        category: 'object',
        x: 552,
        y: 294,
        w: 142,
        h: 356,
        attributes: [
          { key: 'Material', keyBn: 'উপাদান', value: 'Clear Glass + Metal Cap', valueBn: 'স্বচ্ছ কাঁচ ও ধাতব ঢাকনা' },
          { key: 'Fill State', keyBn: 'অবস্থা', value: 'Filled / Transparent', valueBn: 'পূর্ণ / স্বচ্ছ' },
          { key: 'Orientation', keyBn: 'বিন্যাস', value: 'Vertical', valueBn: 'উল্লম্ব' },
        ],
        qaStatus: 'verified',
        qaNote:
          'Glass refraction edges checked closely against oak background to keep box centered.',
        qaNoteBn:
          'কাঠের টেবিলের বিপরীতে কাঁচের স্বচ্ছ কিনারা যাচাই করে সঠিক বক্স আঁকা হয়েছে।',
      },
      {
        id: 'nb_01',
        label: 'Notebook',
        labelBn: 'নোটবুক',
        category: 'object',
        x: 160,
        y: 456,
        w: 288,
        h: 360,
        attributes: [
          { key: 'Cover', keyBn: 'কভার', value: 'Hardcover Cloth', valueBn: 'হার্ডকভার কাপড়' },
          { key: 'Color', keyBn: 'রঙ', value: 'Forest Green', valueBn: 'গাঢ় সবুজ' },
          { key: 'State', keyBn: 'অবস্থা', value: 'Closed', valueBn: 'বন্ধ' },
        ],
        qaStatus: 'verified',
        qaNote:
          'Clean rectangular extent matching spine and page-block bottom edge.',
        qaNoteBn:
          'স্পাইন ও নিচের পৃষ্ঠার প্রান্ত বরাবর পরিষ্কার আয়তাকার বাউন্ডিং বক্স।',
      },
      {
        id: 'pen_01',
        label: 'Ballpoint Pen',
        labelBn: 'বলপয়েন্ট কলম',
        category: 'object',
        x: 468,
        y: 534,
        w: 30,
        h: 244,
        attributes: [
          { key: 'Material', keyBn: 'উপাদান', value: 'Brushed Metal', valueBn: 'ব্রাশড মেটাল' },
          { key: 'Aspect Ratio', keyBn: 'অনুপাত', value: 'Thin (1 : 7.5)', valueBn: 'সরু (১ : ৭.৫)' },
          { key: 'Occlusion', keyBn: 'অক্লুশন', value: '0%', valueBn: '০%' },
        ],
        qaStatus: 'flagged',
        qaNote:
          'QA Audit Catch: Elongated thin object — double-check right shadow edge isn’t inflating box width beyond clip/barrel.',
        qaNoteBn:
          'QA অডিট নোট: সরু লম্বা বস্তু হওয়ায় ডানপাশের ছায়া যেন কলমের মূল প্রস্থের চেয়ে বক্স বড় না করে তা পুনরায় যাচাই করতে হবে।',
      },
      {
        id: 'plt_01',
        label: 'Potted Succulent',
        labelBn: 'টবের সাকুলেন্ট গাছ',
        category: 'object',
        x: 794,
        y: 518,
        w: 236,
        h: 288,
        attributes: [
          { key: 'Container', keyBn: 'পাত্র', value: 'Terracotta Pot', valueBn: 'টেরাকোটা টব' },
          { key: 'Category', keyBn: 'ক্যাটাগরি', value: 'Indoor Plant', valueBn: 'ইনডোর প্ল্যান্ট' },
          { key: 'Occlusion', keyBn: 'অক্লুশন', value: '0%', valueBn: '০%' },
        ],
        qaStatus: 'verified',
        qaNote:
          'Both outer terracotta rim and plant foliage grouped consistently as a single product SKU.',
        qaNoteBn:
          'টেরাকোটা টব ও পাতা একত্রে একটি প্রোডাক্ট ইউনিট হিসেবে ধারাবাহিকভাবে চিহ্নিত করা হয়েছে।',
      },
    ],
    qaSummary: [
      'Excluded directional studio drop shadows from all 6 object boxes',
      'Flagged high-aspect-ratio ballpoint pen for sub-pixel horizontal tolerance review',
      'Maintained uniform SKU granularity (notebook separate from pen, plant grouped with pot)',
    ],
    qaSummaryBn: [
      '৬টি অবজেক্টেরই ছায়া বাউন্ডিং বক্সের বাইরে রাখা হয়েছে',
      'সরু বলপয়েন্ট কলমের প্রস্থ নিখুঁত রাখতে অতিরিক্ত QA ফ্ল্যাগ দেওয়া হয়েছে',
      'ট্যাক্সোনমি অনুযায়ী প্রতিটি পণ্যের গ্র্যানুলারিটি অভিন্ন রাখা হয়েছে',
    ],
  },
  {
    id: 'warehouse-ppe',
    tabLabel: 'Warehouse PPE QA',
    tabLabelBn: 'ওয়্যারহাউস PPE QA',
    discipline: 'Illustrative Demonstration · Industrial Safety & Equipment Detection',
    disciplineBn: 'কাল্পনিক উদাহরণ · ইন্ডাস্ট্রিয়াল সেফটি ও ইকুইপমেন্ট ডিটেকশন',
    title: 'Workplace Safety Compliance, PPE & Machinery Labeling',
    titleBn: 'কর্মস্থলের নিরাপত্তা, PPE ও যন্ত্রপাতি লেবেলিং QA',
    summary:
      'Shows nested parent–child PPE annotations (worker, hard hat, high-vis vest, tablet scanner) alongside heavy equipment, hazards, and occlusion checks used in safety-critical AI vision.',
    summaryBn:
      'নিরাপত্তা-সংবেদনশীল কম্পিউটার ভিশন প্রজেক্টের জন্য কর্মী ও তার PPE সামগ্রী (হার্ড হ্যাট, সেফটি ভেস্ট, স্ক্যানার) এবং ফর্কলিফট ও প্যালেটের নেস্টেড লেবেলিং নমুনা।',
    imageSrc: './samples/anno-warehouse.jpg',
    imageAlt:
      'Modern logistics warehouse aisle showing worker in white hard hat and neon safety vest holding tablet, orange traffic cone, yellow forklift, and wrapped shipping pallet',
    width: 1200,
    height: 896,
    isIllustrative: true,
    boxes: [
      {
        id: 'wrk_01',
        label: 'Warehouse Worker',
        labelBn: 'ওয়্যারহাউস কর্মী',
        category: 'person',
        x: 168,
        y: 202,
        w: 238,
        h: 604,
        attributes: [
          { key: 'PPE Compliant', keyBn: 'PPE মেনে চলা', value: 'true', valueBn: 'হ্যাঁ' },
          { key: 'Posture', keyBn: 'ভঙ্গি', value: 'Standing / Inspecting', valueBn: 'দাঁড়িয়ে / পর্যবেক্ষণরত' },
          { key: 'Occlusion', keyBn: 'অক্লুশন', value: '0%', valueBn: '০%' },
        ],
        qaStatus: 'verified',
        qaNote:
          'Full-body parent instance spanning top of hard hat through work boots and handheld device.',
        qaNoteBn:
          'হার্ড হ্যাটের শীর্ষ থেকে বুট ও হাতের ডিভাইস পর্যন্ত সম্পূর্ণ প্যারেন্ট বক্স।',
      },
      {
        id: 'ppe_01',
        label: 'Hard Hat (PPE)',
        labelBn: 'হার্ড হ্যাট (PPE)',
        badgeLabel: 'Hard Hat',
        badgeAnchor: 'right',
        category: 'ppe',
        x: 226,
        y: 202,
        w: 90,
        h: 64,
        attributes: [
          { key: 'Parent ID', keyBn: 'প্যারেন্ট ID', value: 'wrk_01', valueBn: 'wrk_01' },
          { key: 'Color', keyBn: 'রঙ', value: 'White', valueBn: 'সাদা' },
          { key: 'Status', keyBn: 'অবস্থা', value: 'Worn', valueBn: 'পরিহিত' },
        ],
        qaStatus: 'verified',
        qaNote:
          'Nested PPE child label properly linked to parent worker instance ID wrk_01.',
        qaNoteBn:
          'নেস্টেড PPE চাইল্ড লেবেলটি সঠিকভাবে প্যারেন্ট কর্মী wrk_01-এর সাথে সংযুক্ত।',
      },
      {
        id: 'ppe_02',
        label: 'Safety Vest (PPE)',
        labelBn: 'সেফটি ভেস্ট (PPE)',
        badgeLabel: 'Safety Vest',
        category: 'ppe',
        x: 170,
        y: 296,
        w: 152,
        h: 218,
        attributes: [
          { key: 'Parent ID', keyBn: 'প্যারেন্ট ID', value: 'wrk_01', valueBn: 'wrk_01' },
          { key: 'Visibility', keyBn: 'দৃশ্যমানতা', value: 'High-Vis Neon Yellow', valueBn: 'হাই-ভিস নিয়ন হলুদ' },
          { key: 'Reflective', keyBn: 'রিফ্লেক্টিভ', value: 'true', valueBn: 'হ্যাঁ' },
        ],
        qaStatus: 'verified',
        qaNote:
          'Covers full vest fabric from shoulder straps down to waist hemline.',
        qaNoteBn:
          'কাঁধের স্ট্র্যাপ থেকে নিচের বর্ডার পর্যন্ত সম্পূর্ণ ভেস্টের সীমা চিহ্নিত করা হয়েছে।',
      },
      {
        id: 'tab_01',
        label: 'Handheld Scanner',
        labelBn: 'হ্যান্ডহেল্ড স্ক্যানার',
        badgeLabel: 'Scanner',
        badgeAnchor: 'right',
        category: 'object',
        x: 328,
        y: 348,
        w: 76,
        h: 64,
        attributes: [
          { key: 'Device', keyBn: 'ডিভাইস', value: 'Tablet / Scanner', valueBn: 'ট্যাবলেট / স্ক্যানার' },
          { key: 'In Use', keyBn: 'ব্যবহৃত হচ্ছে', value: 'true', valueBn: 'হ্যাঁ' },
        ],
        qaStatus: 'verified',
        qaNote:
          'Captured cleanly along tilted chassis edges without enclosing excessive arm area.',
        qaNoteBn:
          'হাতের অতিরিক্ত অংশ না নিয়ে ডিভাইসের কাত কিনারা বরাবর সঠিক বক্স আঁকা হয়েছে।',
      },
      {
        id: 'cone_01',
        label: 'Safety Cone',
        labelBn: 'সেফটি কোন',
        category: 'safety',
        x: 470,
        y: 576,
        w: 106,
        h: 204,
        attributes: [
          { key: 'Color', keyBn: 'রঙ', value: 'High-Vis Orange', valueBn: 'হাই-ভিস কমলা' },
          { key: 'Hazard Role', keyBn: 'ভূমিকা', value: 'Floor Marker', valueBn: 'ফ্লোর মার্কার' },
          { key: 'Occlusion', keyBn: 'অক্লুশন', value: '0%', valueBn: '০%' },
        ],
        qaStatus: 'verified',
        qaNote:
          'Includes square rubber base plate for accurate ground-plane distance estimation.',
        qaNoteBn:
          'সঠিক দূরত্ব পরিমাপের জন্য নিচের চারকোনা বেস প্লেটসহ অন্তর্ভুক্ত করা হয়েছে।',
      },
      {
        id: 'fk_01',
        label: 'Electric Forklift',
        labelBn: 'ইলেকট্রিক ফর্কলিফট',
        category: 'vehicle',
        x: 724,
        y: 254,
        w: 266,
        h: 298,
        attributes: [
          { key: 'State', keyBn: 'অবস্থা', value: 'Parked / Unoccupied', valueBn: 'পার্ক করা / চালকবিহীন' },
          { key: 'Color', keyBn: 'রঙ', value: 'Safety Yellow', valueBn: 'সেফটি হলুদ' },
          { key: 'Occlusion', keyBn: 'অক্লুশন', value: 'Partial (~12%)', valueBn: 'আংশিক (~১২%)' },
        ],
        qaStatus: 'flagged',
        qaNote:
          'QA Audit Catch: Rear mast intersects vertical storage racking and right guard rail — verify occluded=partial attribute & fork tip bounds.',
        qaNoteBn:
          'QA অডিট নোট: পেছনের ম্যাস্ট ও র‍্যাক আংশিক ওভারল্যাপ করেছে — তাই occluded=partial অ্যাট্রিবিউট ও ফর্ক প্রান্ত যাচাই করতে হবে।',
      },
      {
        id: 'pal_01',
        label: 'Wrapped Pallet',
        labelBn: 'র‍্যাপড শিপিং প্যালেট',
        category: 'object',
        x: 734,
        y: 562,
        w: 404,
        h: 246,
        attributes: [
          { key: 'Base', keyBn: 'ভিত্তি', value: 'Wooden Skid', valueBn: 'কাঠের প্যালেট' },
          { key: 'Load', keyBn: 'মালামাল', value: 'Shrink-Wrapped Boxes', valueBn: 'র‍্যাপ করা কার্টন বক্স' },
          { key: 'Occlusion', keyBn: 'অক্লুশন', value: '0%', valueBn: '০%' },
        ],
        qaStatus: 'verified',
        qaNote:
          'Groups wooden skid base and stacked wrapped cartons accurately as one cargo obstacle.',
        qaNoteBn:
          'কাঠের প্যালেট ও র‍্যাপ করা কার্টন একত্রে একটি কার্গো অবস্ট্যাকল হিসেবে চিহ্নিত করা হয়েছে।',
      },
    ],
    qaSummary: [
      'Validated parent–child PPE relational links (hard hat & vest → worker wrk_01)',
      'Confirmed safety-hazard equipment separation between forklift and floor cone',
      'Flagged forklift rear-rack occlusion overlap for partial-visibility tag check',
    ],
    qaSummaryBn: [
      'প্যারেন্ট–চাইল্ড PPE লিংক যাচাই করা হয়েছে (হার্ড হ্যাট ও ভেস্ট → কর্মী wrk_01)',
      'ফর্কলিফট ও ফ্লোর কোন আলাদা সেফটি ক্লাস হিসেবে চিহ্নিত করা হয়েছে',
      'ফর্কলিফটের পেছনের র‍্যাক ওভারল্যাপের জন্য partial occlusion ফ্ল্যাগ যুক্ত করা হয়েছে',
    ],
  },
];

export const UI_COPY = {
  en: {
    navAbout: 'About',
    navSkills: 'Skills',
    navSample: 'Sample QA',
    navExperience: 'Experience',
    navCertifications: 'Certifications',
    navGuides: 'Guides',
    navContact: 'Contact',
    availabilityLine: 'Immediately available (40+ hrs/week · UTC+6)',
    leadSummary: PORTFOLIO_PROFILE.leadSummary,
    downloadResume: 'Download Resume (PDF)',
    previewResume: 'Preview Resume',
    sampleRubricBtn: 'Sample QA Rubric',
    metrics: PORTFOLIO_PROFILE.metrics,
    summaryKicker: 'Professional Summary',
    summaryTitle: 'Precision across language, audio, video, and model evaluation.',
    summaryParagraphs: PORTFOLIO_PROFILE.summaryParagraphs,
    platformsLabel: 'Platforms & Tools',
    snapshotTitle: 'Profile Snapshot',
    skillsKicker: 'Core Skills',
    skillsTitle: 'Capabilities across the AI data lifecycle',
    skillsLead:
      'Comprehensive technical, linguistic, and quality assurance skills drawn directly from five years of project-based AI evaluation, transcription QA, localization, and multimodal annotation work.',
    highlightsKicker: 'Verified Project Highlights',
    highlightsTitle: 'Documented scope and quality standards',
    highlightsLead:
      'Select a workstream below to inspect verified deliverables, evaluation criteria, and documented outcomes reported across Appen Experts, TELUS Digital AI Community, and Outlier.',
    verifiedVolume: 'Verified volume',
    keyResponsibilities: 'Key Responsibilities',
    qualityBenchmarks: 'Quality Benchmarks',
    documentedOutcome: 'Documented Outcome',
    sampleKicker: 'Sample RLHF Evaluation Showcase',
    sampleTitle: 'How I score and justify AI model outputs',
    sampleLead:
      'Fictional, de-identified examples illustrating my side-by-side comparison workflow, rubric scoring, and evidence-based rationale writing—zero confidential client data.',
    samplePromptLabel: 'Prompt',
    sampleCriteriaLabel: 'Evaluation Criteria',
    sampleScorecardLabel: 'Rubric Scorecard (1–5)',
    samplePreferredPrefix: 'Preferred Response:',
    sampleRationaleLabel: 'Evidence-Based Rationale',
    expKicker: 'Professional Experience',
    expTitle: 'Career history (2022–2026)',
    projectMetricsPrefix: 'Project metrics:',
    certKicker: 'Selected Certifications & Assessments',
    certTitle: 'Verified credentials and platform assessments',
    certLead:
      'Completed 60+ certifications and assessments in total across AI training, data annotation, language evaluation, and project-specific platform requirements. Selected credentials are highlighted below.',
    verifyCertificate: 'Verify Certificate',
    webProjectsKicker: 'Featured Web Project',
    webProjectsTitle: 'Built & launched on the web',
    webProjectsLead:
      'Independent web creation designed for engaging storytelling, original illustration, and accessible audio playback.',
    visitWebsite: 'Visit Website',
    guidesKicker: 'Published Guides',
    guidesTitle: 'Practical guides on AI training, freelancing & everyday AI',
    guidesLead:
      'Self-published beginner playbooks written under the pen name Xdrian T. Vale (primary legal author: Md Mozaharul Islam), translating hands-on remote evaluation and freelance lessons into step-by-step templates.',
    guidesPenNameLabel: 'Pen name:',
    guidesPrimaryAuthorLabel: 'Legal author:',
    guidesViewOnAmazon: 'View on Amazon',
    txQaKicker: 'Audio Transcription QA Showcase',
    txQaTitle: 'Before-and-after transcript auditing sample',
    txQaLead:
      'De-identified illustrative dialogue showing speaker-turn fixes, timestamp realignment, non-speech tags ([pause], [laughter], [noise]), punctuation polish, and PII redaction.',
    txQaModeRaw: 'Raw Draft',
    txQaModeAudited: 'Audited Final',
    txQaModeSplit: 'Side-by-Side',
    txQaRawBadge: 'Raw ASR Draft · 11 Issues',
    txQaAuditedBadge: 'QA Audited · Verified',
    txQaFixesLabel: 'QA Fixes Applied',
    txQaChecklistTitle: 'Key Audit Standards Checked',
    wrKicker: 'Web Research Benchmark Sample',
    wrTitle: 'Backward-engineered multi-hop evaluation problem',
    wrLead:
      'Original investigative research sample built for frontier AI browsing evaluations: starting from a verifiable public fact, working backwards to remove easy search clues, and proving the answer through an auditable multi-hop trail.',
    wrTabProblem: 'Problem & Answer',
    wrTabTrail: 'Evidence Trail',
    wrTabTraps: 'AI Failure Modes',
    wrAnchorLabel: 'Step 1 · Verified Anchor Fact (Start Point)',
    wrPromptLabel: 'Step 2 · Adversarial Prompt (Reverse-Engineered)',
    wrAnswerLabel: 'Verified Ground-Truth Answer',
    wrHopPivotLabel: 'Search Pivot',
    wrHopSourceLabel: 'Source Record',
    wrHopCheckLabel: 'Verification Check',
    wrTrapNaiveLabel: 'Naive Agent Failure',
    wrTrapRealityLabel: 'Verified Reality',
    wrChecklistTitle: 'Key Verification Standards Checked',
    vidKicker: 'Video Annotation & Temporal QA Showcase',
    vidTitle: 'Frame-level tracking, action timelines & boundary audits',
    vidLead:
      'Interactive multi-frame demonstration modeled on my Outlier video annotation and multimodal QA work (200 video annotations): persistent Track IDs, temporal event segments, dynamic state transitions, and frame-accurate QA flags—zero confidential client video.',
    vidPlay: 'Play Sequence',
    vidPause: 'Pause',
    vidPrev: 'Prev',
    vidNext: 'Next',
    vidBoxes: 'Tracking Boxes',
    vidLabels: 'Track IDs',
    vidFlags: 'Highlight QA Flags',
    vidTimelineTitle: 'Temporal Event Timeline (00:00 – 00:12.0s)',
    vidTimelineHint: 'Click any event bar to jump to its corresponding keyframe.',
    vidInspectorTitle: 'Track Inspector',
    vidChecklistTitle: 'Key Video QA Standards Checked',
    vidFullscreen: 'Inspect Larger',
    vidClose: 'Close Preview',
    additionalPrefix: 'Additional:',
    eduKicker: 'Education',
    eduTitle: 'Academic background',
    eduLead:
      'Formal foundation in computer science, engineering, and analytical problem-solving supporting rigorous AI evaluation and quality assurance.',
    langKicker: 'Languages & Focus Areas',
    langTitle: 'Bilingual proficiency and fields of interest',
    langLead:
      'Native Bengali and advanced English coverage across regional variants, combined with focused specialization in responsible AI, evaluation, and low-resource language technology.',
    areaOfInterest: 'Area of Interest',
    contactKicker: 'Contact & Availability',
    contactTitle: 'Available immediately for remote AI training and QA engagements.',
    contactLead:
      'Open to contract, project-based, and ongoing remote roles in RLHF and LLM evaluation, transcription QA, multimodal data annotation, and Bengali–English localization at 40+ hours per week.',
    formTitle: 'Send a Direct Message',
    formSubtitle:
      'Prepares a structured message for your email app or instant clipboard copy—no server storage.',
    formName: 'Your Name',
    formNamePh: 'e.g., Recruiter / Project Manager',
    formEmail: 'Your Email',
    formEmailPh: 'name@company.com',
    formType: 'Engagement Type',
    formMessage: 'Project Details',
    formMessagePh: 'Share role scope, timeline, or language pair...',
    formSubmit: 'Open in Email Client',
    formCopy: 'Copy Message',
    formCopied: 'Message Copied',
    formSuccess: 'Email draft ready. You can also copy the message below.',
    copy: 'Copy',
    copied: 'Copied',
    copyBrief: 'Copy Recruiter Summary',
    copiedBrief: 'Summary Copied',
    volumeKicker: 'Documented Task Volume',
    volumeTitle: 'Verified volume across modalities and QA queues',
    volumeLead:
      'Proportional breakdown of documented project task counts drawn directly from my resume. Audio transcription hours are displayed separately to keep units accurate.',
    totalTasksLabel: 'Total documented item tasks',
    workflowKicker: 'Evaluation & QA Methodology',
    workflowTitle: 'How I maintain accuracy from prompt to rationale',
    workflowLead:
      'A disciplined four-stage process applied across RLHF evaluation, multilingual localization, audio transcription QA, and multimodal annotation.',
    workflowChecksLabel: 'Quality Checks',
    workflowOutputLabel: 'Expected Output',
    regionalMatrixLabel: 'Regional Variant Coverage',
    colVariant: 'Variant',
    colLevel: 'Proficiency',
    colScope: 'Verified Evaluation Scope',
    faqKicker: 'Recruiter Quick Answers',
    faqTitle: 'Key details before we start',
    faqLead:
      'Concise answers covering availability, language variants, privacy standards, and platform readiness.',
    retouchKicker: 'Visual QA, Retouching & Compositing Showcase',
    retouchTitle: 'Before-and-after retouching and compositing precision',
    retouchLead:
      'Illustrative demonstrations showcasing texture-preserving portrait retouching, commercial product compositing, architectural day-to-dusk cleanup, and structured visual QA checks—zero confidential client data.',
    retouchBefore: 'Before',
    retouchAfter: 'After',
    retouchDragHint: 'Drag slider or use arrow keys to compare',
    retouchTechniquesLabel: 'Techniques Applied',
    retouchQaLabel: 'Visual QA Verification',
    retouchNote:
      'Note: These pairs are illustrative demonstration samples created to highlight retouching, compositing, and visual QA standards rather than confidential client deliveries.',
    retouchFullscreen: 'Inspect Larger',
    retouchClose: 'Close Preview',
    annoKicker: 'Image Annotation & Visual QA Showcase',
    annoTitle: 'Precision bounding boxes, attributes, and QA audits',
    annoLead:
      'Interactive computer-vision demonstrations showing tight 2D bounding-box labeling, structured attribute tagging, nested PPE schemas, and guideline-based QA audit flags—zero confidential client data.',
    annoShowBoxes: 'Bounding Boxes',
    annoShowLabels: 'Labels',
    annoHighlightFlagged: 'Highlight QA Flags',
    annoInspectorTitle: 'Annotation Inspector',
    annoSelectPrompt: 'Click any box on the image or object chip below to inspect its taxonomy attributes and QA note.',
    annoStatsTotal: 'Objects',
    annoStatsVerified: 'Verified',
    annoStatsFlagged: 'QA Flagged',
    annoStatsClasses: 'Classes',
    annoQaStatusVerified: 'QA Verified',
    annoQaStatusFlagged: 'QA Audit Flag',
    annoQaSummaryTitle: 'Scene QA Verification',
    annoAttributesTitle: 'Labeled Attributes',
    annoQaNoteTitle: 'Auditor Note',
    annoNote:
      'Note: These scenes are illustrative demonstration samples created to highlight bounding-box tightness, taxonomy discipline, and visual QA review standards rather than confidential client datasets.',
    annoFullscreen: 'Inspect Larger',
    annoClose: 'Close Preview',
    backToTop: 'Back to top',
    switchToLight: 'Light',
    switchToDark: 'Dark',
  },
  bn: {
    navAbout: 'পরিচিতি',
    navSkills: 'দক্ষতা',
    navSample: 'মূল্যায়ন নমুনা',
    navExperience: 'অভিজ্ঞতা',
    navCertifications: 'সার্টিফিকেট',
    navGuides: 'গাইড',
    navContact: 'যোগাযোগ',
    availabilityLine: 'তাৎক্ষণিক যোগদানের জন্য প্রস্তুত (সপ্তাহে ৪০+ ঘণ্টা · UTC+6)',
    leadSummary:
      'RLHF, রুব্রিক-ভিত্তিক LLM মূল্যায়ন, মাল্টিমোডাল অ্যানোটেশন, Image QA, ট্রান্সক্রিপশন QA এবং বাংলা লোকালাইজেশনে পাঁচ বছরের প্রজেক্ট-ভিত্তিক অভিজ্ঞতাসম্পন্ন (২০২২–২০২৬) AI ট্রেনিং ও ডেটা কোয়ালিটি স্পেশালিস্ট। মোট ৯,৪৭৮টি প্রমাণিত আইটেম কাজ (পাশাপাশি ৫০ ঘণ্টা ট্রান্সক্রিপশন): ৩,০৭৮টি বাংলা বাক্য পর্যালোচনা (৯১% অ্যাকুরেসি), ২,৫০০টি বাংলা SMS QA (৯৫% অ্যাকুরেসি), ২,৪০০টি অডিও/ভিডিও/মাল্টিমোডাল কাজ, ১,৫০০টি AI উত্তর মূল্যায়ন (৮৪% অ্যাকুরেসি), এবং ৫০ ঘণ্টা অডিও ট্রান্সক্রিপশন অডিট (৯০% QA পাস রেট) সম্পন্ন করেছি।',
    downloadResume: 'রেজুমে ডাউনলোড (PDF)',
    previewResume: 'রেজুমে প্রিভিউ',
    sampleRubricBtn: 'নমুনা QA রুব্রিক',
    metrics: [
      { value: '5 Years', label: 'প্রজেক্ট-ভিত্তিক অভিজ্ঞতা (২০২২–২০২৬)' },
      { value: '2,500', label: 'বাংলা SMS QA · ৯৫% অ্যাকুরেসি' },
      { value: '2,400', label: 'অডিও, ভিডিও ও মাল্টিমোডাল QA কাজ' },
      { value: '1,500', label: 'AI উত্তর মূল্যায়ন · ৮৪% অ্যাকুরেসি' },
    ],
    summaryKicker: 'পেশাগত সারসংক্ষেপ',
    summaryTitle: 'ভাষা, অডিও, ভিডিও এবং মডেল মূল্যায়নে নির্ভুল দক্ষতা।',
    summaryParagraphs: [
      'RLHF, রুব্রিক-ভিত্তিক LLM মূল্যায়ন, মাল্টিমোডাল অ্যানোটেশন, Image QA, ট্রান্সক্রিপশন QA এবং বাংলা লোকালাইজেশনে পাঁচ বছরের প্রজেক্ট-ভিত্তিক অভিজ্ঞতাসম্পন্ন (২০২২–২০২৬) AI ট্রেনিং ও ডেটা কোয়ালিটি স্পেশালিস্ট।',
      '১০০+ প্রজেক্টে ২০০+ ফ্রিল্যান্স কাজ ও মোট ৯,৪৭৮টি প্রমাণিত আইটেম কাজ (পাশাপাশি ৫০ ঘণ্টা অডিও ট্রান্সক্রিপশন): ৩,০৭৮টি বাংলা বাক্য পর্যালোচনা (৯১% অ্যাকুরেসি); আনুমানিক ২,৫০০টি বাংলা SMS QA (৯৫% অ্যাকুরেসি); ২,৪০০টি অডিও/ভিডিও/মাল্টিমোডাল কাজ ও ১,৫০০টি AI উত্তর মূল্যায়ন (৮৪% অ্যাকুরেসি); এবং ৫০ ঘণ্টা অডিও ট্রান্সক্রিপশন অডিট (৯০% QA পাস রেট) সম্পন্ন করেছি।',
      'রুব্রিক-ভিত্তিক স্কোরিং, প্রমাণ-ভিত্তিক ব্যাখ্যা, ট্যাক্সোনমি লেবেলিং ও গোপনীয়তা-সচেতন ডেটা ব্যবস্থাপনায় দক্ষ। BRAC University থেকে B.Sc. in Computer Science and Engineering (2020) ডিগ্রিধারী এবং সপ্তাহে ৪০+ ঘণ্টা রিমোট কাজের জন্য তাৎক্ষণিকভাবে প্রস্তুত (UTC+6)।',
    ],
    platformsLabel: 'প্ল্যাটফর্ম ও টুলস',
    snapshotTitle: 'সংক্ষিপ্ত তথ্য',
    skillsKicker: 'মূল দক্ষতা',
    skillsTitle: 'AI ডেটা লাইফসাইকেলের প্রতিটি ধাপে দক্ষতা',
    skillsLead:
      'পাঁচ বছরের বাস্তব AI মূল্যায়ন, ট্রান্সক্রিপশন QA, লোকালাইজেশন এবং মাল্টিমোডাল অ্যানোটেশন অভিজ্ঞতা থেকে অর্জিত প্রযুক্তিগত, ভাষাগত ও মান নিয়ন্ত্রণ দক্ষতা।',
    highlightsKicker: 'যাচাইকৃত প্রজেক্ট হাইলাইট',
    highlightsTitle: 'প্রমাণিত কাজের পরিধি ও মানদণ্ড',
    highlightsLead:
      'Appen Experts, TELUS Digital AI Community এবং Outlier-এর প্রতিটি প্রজেক্টে সম্পন্ন কাজ, মানদণ্ড ও ফলাফল দেখতে নিচের ট্যাব নির্বাচন করুন।',
    verifiedVolume: 'যাচাইকৃত পরিমাণ',
    keyResponsibilities: 'মূল দায়িত্বসমূহ',
    qualityBenchmarks: 'মানদণ্ড',
    documentedOutcome: 'ফলাফল',
    sampleKicker: 'নমুনা RLHF মূল্যায়ন প্রদর্শনী',
    sampleTitle: 'কীভাবে AI উত্তর স্কোর ও যৌক্তিকভাবে ব্যাখ্যা করি',
    sampleLead:
      'গোপন কোনো ক্লায়েন্ট ডেটা ছাড়া, কাল্পনিক উদাহরণের মাধ্যমে দেখানো হয়েছে কীভাবে পাশাপাশি তুলনা (side-by-side comparison), রুব্রিক স্কোরিং ও প্রমাণ-ভিত্তিক ব্যাখ্যা লেখা হয়।',
    samplePromptLabel: 'প্রম্পট',
    sampleCriteriaLabel: 'মূল্যায়নের মানদণ্ড',
    sampleScorecardLabel: 'রুব্রিক স্কোরকার্ড (১–৫)',
    samplePreferredPrefix: 'শ্রেয় উত্তর:',
    sampleRationaleLabel: 'প্রমাণ-ভিত্তিক যৌক্তিক ব্যাখ্যা',
    expKicker: 'পেশাগত অভিজ্ঞতা',
    expTitle: 'ক্যারিয়ার ইতিহাস (২০২২–২০২৬)',
    projectMetricsPrefix: 'প্রজেক্ট মেট্রিক্স:',
    certKicker: 'নির্বাচিত সার্টিফিকেট ও মূল্যায়ন',
    certTitle: 'যাচাইকৃত সনদ ও প্ল্যাটফর্ম অ্যাসেসমেন্ট',
    certLead:
      'AI ট্রেনিং, ডেটা অ্যানোটেশন, ভাষা মূল্যায়ন এবং প্ল্যাটফর্মের শর্তানুযায়ী মোট ৬০টির বেশি সার্টিফিকেট ও মূল্যায়ন সম্পন্ন। নির্বাচিত ৬টি নিচে দেওয়া হলো।',
    verifyCertificate: 'সার্টিফিকেট দেখুন',
    webProjectsKicker: 'নির্বাচিত ওয়েব প্রজেক্ট',
    webProjectsTitle: 'নির্মিত ও প্রকাশিত ওয়েব প্রজেক্ট',
    webProjectsLead:
      'শিশুদের উপযোগী গল্প, মৌলিক শিল্পকর্ম ও সহজ অডিও অভিজ্ঞতার জন্য তৈরি স্বাধীন ওয়েব প্রজেক্ট।',
    visitWebsite: 'ওয়েবসাইট দেখুন',
    guidesKicker: 'প্রকাশিত গাইডসমূহ',
    guidesTitle: 'AI ট্রেনিং, ফ্রিল্যান্সিং ও দৈনন্দিন AI নিয়ে ব্যবহারিক গাইড',
    guidesLead:
      'কলমি নাম Xdrian T. Vale হিসেবে প্রকাশিত (মূল লেখক: Md Mozaharul Islam) ব্যবহারিক নির্দেশিকা, যেখানে রিমোট AI মূল্যায়ন ও ফ্রিল্যান্সিংয়ের ধাপে ধাপে টেমপ্লেট ও অভিজ্ঞতা সংকলিত হয়েছে।',
    guidesPenNameLabel: 'কলমি নাম:',
    guidesPrimaryAuthorLabel: 'মূল লেখক:',
    guidesViewOnAmazon: 'Amazon-এ দেখুন',
    txQaKicker: 'অডিও ট্রান্সক্রিপশন QA প্রদর্শনী',
    txQaTitle: 'ট্রান্সক্রিপ্ট অডিটের আগে ও পরের তুলনামূলক নমুনা',
    txQaLead:
      'ব্যক্তিগত তথ্যমুক্ত কাল্পনিক সংলাপের মাধ্যমে দেখানো হয়েছে কীভাবে স্পিকার-টার্ন সংশোধন, টাইমস্ট্যাম্প সমন্বয়, নন-স্পিচ ট্যাগ ([pause], [laughter], [noise]), বিরামচিহ্ন ও PII রিডাকশন সম্পন্ন করা হয়।',
    txQaModeRaw: 'কাঁচা খসড়া',
    txQaModeAudited: 'অডিটকৃত চূড়ান্ত',
    txQaModeSplit: 'পাশাপাশি তুলনা',
    txQaRawBadge: 'কাঁচা ASR খসড়া · ১১টি ত্রুটি',
    txQaAuditedBadge: 'QA অডিটকৃত · যাচাইকৃত',
    txQaFixesLabel: 'সংশোধিত বিষয়সমূহ',
    txQaChecklistTitle: 'যাচাইকৃত মূল অডিট মানদণ্ড',
    wrKicker: 'ওয়েব রিসার্চ বেঞ্চমার্ক নমুনা',
    wrTitle: 'বিপরীত-প্রকৌশলে নির্মিত মাল্টি-হপ মূল্যায়ন সমস্যা',
    wrLead:
      'ফ্রন্টিয়ার AI ব্রাউজিং মূল্যায়নের জন্য তৈরি মৌলিক অনুসন্ধানমূলক নমুনা: যাচাইযোগ্য একটি বাস্তব তথ্য থেকে শুরু করে সহজ কি-ওয়ার্ড বাদ দিয়ে প্রশ্ন তৈরি এবং প্রমাণযোগ্য মাল্টি-হপ ট্রেল দিয়ে উত্তর নিশ্চিতকরণ।',
    wrTabProblem: 'প্রশ্ন ও উত্তর',
    wrTabTrail: 'প্রমাণ ধারা',
    wrTabTraps: 'AI ব্যর্থতার ধরন',
    wrAnchorLabel: 'ধাপ ১ · যাচাইকৃত মূল তথ্য (শুরুর বিন্দু)',
    wrPromptLabel: 'ধাপ ২ · বিপরীত-প্রকৌশলে তৈরি প্রশ্ন',
    wrAnswerLabel: 'যাচাইকৃত সঠিক উত্তর',
    wrHopPivotLabel: 'সার্চ কৌশল',
    wrHopSourceLabel: 'উৎস নথি',
    wrHopCheckLabel: 'যাচাইকরণ নোট',
    wrTrapNaiveLabel: 'সাধারণ AI এজেন্টের ভুল',
    wrTrapRealityLabel: 'যাচাইকৃত বাস্তব তথ্য',
    wrChecklistTitle: 'যাচাইকৃত মূল মানদণ্ড',
    vidKicker: 'ভিডিও অ্যানোটেশন ও টেম্পোরাল QA নমুনা',
    vidTitle: 'ফ্রেম-লেভেল ট্র্যাকিং, অ্যাকশন টাইমলাইন ও বাউন্ডারি অডিট',
    vidLead:
      'Outlier-এ সম্পন্ন ২০০টি ভিডিও অ্যানোটেশন ও মাল্টিমোডাল QA অভিজ্ঞতার আদলে তৈরি ইন্টারেক্টিভ নমুনা: ধারাবাহিক Track ID, টাইমলাইন ইভেন্ট সেগমেন্ট, স্টেট পরিবর্তন ও ফ্রেম-নির্ভুল QA ফ্ল্যাগ—কোনো গোপন ক্লায়েন্ট ভিডিও ছাড়াই।',
    vidPlay: 'চালান',
    vidPause: 'বিরতি',
    vidPrev: 'আগে',
    vidNext: 'পরে',
    vidBoxes: 'ট্র্যাকিং বক্স',
    vidLabels: 'ট্র্যাক ID',
    vidFlags: 'QA ফ্ল্যাগ হাইলাইট',
    vidTimelineTitle: 'টেম্পোরাল ইভেন্ট টাইমলাইন (০০:০০ – ০০:১২.০ সে.)',
    vidTimelineHint: 'যেকোনো ইভেন্ট বারে ক্লিক করে সংশ্লিষ্ট কি-ফ্রেমে যান।',
    vidInspectorTitle: 'ট্র্যাক ইন্সপেক্টর',
    vidChecklistTitle: 'যাচাইকৃত মূল ভিডিও QA মানদণ্ড',
    vidFullscreen: 'বড় করে দেখুন',
    vidClose: 'বন্ধ করুন',
    additionalPrefix: 'অতিরিক্ত:',
    eduKicker: 'শিক্ষাগত যোগ্যতা',
    eduTitle: 'একাডেমিক পটভূমি',
    eduLead:
      'কম্পিউটার সায়েন্স ও ইঞ্জিনিয়ারিং বিষয়ে প্রাতিষ্ঠানিক ভিত্তি, যা বিশ্লেষণাত্মক AI মূল্যায়ন ও মান নিয়ন্ত্রণে সহায়তা করে।',
    langKicker: 'ভাষা ও আগ্রহের ক্ষেত্র',
    langTitle: 'দ্বিভাষিক দক্ষতা ও গবেষণার ক্ষেত্রসমূহ',
    langLead:
      'বাংলাদেশি ও ভারতীয় বাংলা এবং আন্তর্জাতিক ইংরেজি (US, UK ও Australian) ভাষায় দক্ষতা, সাথে রেসপন্সিবল AI ও লো-রিসোর্স ল্যাঙ্গুয়েজ টেকনোলজিতে বিশেষ আগ্রহ।',
    areaOfInterest: 'আগ্রহের ক্ষেত্রসমূহ',
    contactKicker: 'যোগাযোগ ও প্রাপ্যতা',
    contactTitle: 'রিমোট AI ট্রেনিং ও QA কাজের জন্য তাৎক্ষণিকভাবে প্রস্তুত।',
    contactLead:
      'RLHF ও LLM মূল্যায়ন, ট্রান্সক্রিপশন QA, মাল্টিমোডাল অ্যানোটেশন এবং বাংলা–ইংরেজি লোকালাইজেশনে সপ্তাহে ৪০+ ঘণ্টা রিমোট ও প্রজেক্ট-ভিত্তিক কাজের জন্য উন্মুক্ত।',
    formTitle: 'সরাসরি মেসেজ পাঠান',
    formSubtitle:
      'আপনার ইমেইল অ্যাপের জন্য সাজানো ড্রাফট তৈরি হবে অথবা এক ক্লিকে কপি করতে পারবেন—কোনো সার্ভারে তথ্য সংরক্ষণ করা হয় না।',
    formName: 'আপনার নাম',
    formNamePh: 'যেমন: রিক্রুটার / প্রজেক্ট ম্যানেজার',
    formEmail: 'আপনার ইমেইল',
    formEmailPh: 'name@company.com',
    formType: 'কাজের ধরন',
    formMessage: 'প্রজেক্টের বিবরণ',
    formMessagePh: 'কাজের পরিধি, সময়সীমা বা ভাষার তথ্য লিখুন...',
    formSubmit: 'ইমেইল অ্যাপে খুলুন',
    formCopy: 'মেসেজ কপি করুন',
    formCopied: 'কপি হয়েছে',
    formSuccess: 'ইমেইল ড্রাফট প্রস্তুত হয়েছে। চাইলে নিচের বাটন থেকে মেসেজ কপি করেও পাঠাতে পারেন।',
    copy: 'কপি',
    copied: 'কপি হয়েছে',
    copyBrief: 'সংক্ষিপ্ত বায়ো কপি করুন',
    copiedBrief: 'বায়ো কপি হয়েছে',
    volumeKicker: 'প্রমাণিত কাজের পরিমাণ',
    volumeTitle: 'মডালিটি ও QA কিউ অনুযায়ী কাজের বিভাজন',
    volumeLead:
      'আমার রেজুমেতে উল্লিখিত প্রতিটি প্রজেক্টের আনুমানিক কাজের সংখ্যার অনুপাতিক চিত্র। ইউনিটের নির্ভুলতা বজায় রাখতে অডিও ট্রান্সক্রিপশনের ঘণ্টা আলাদাভাবে দেখানো হয়েছে।',
    totalTasksLabel: 'মোট প্রমাণিত আইটেম কাজ',
    workflowKicker: 'মূল্যায়ন ও QA কর্মপদ্ধতি',
    workflowTitle: 'প্রম্পট থেকে যৌক্তিক ব্যাখ্যা পর্যন্ত মান নিয়ন্ত্রণের ধাপ',
    workflowLead:
      'RLHF মূল্যায়ন, বহুভাষিক লোকালাইজেশন, অডিও ট্রান্সক্রিপশন QA এবং মাল্টিমোডাল অ্যানোটেশনে ব্যবহৃত চার ধাপের শৃঙ্খলাবদ্ধ প্রক্রিয়া।',
    workflowChecksLabel: 'মান যাচাই',
    workflowOutputLabel: 'প্রত্যাশিত ফলাফল',
    regionalMatrixLabel: 'আঞ্চলিক ভাষার পরিধি',
    colVariant: 'ভাষার ধরন',
    colLevel: 'দক্ষতার স্তর',
    colScope: 'যাচাইকৃত মূল্যায়ন ক্ষেত্র',
    faqKicker: 'রিক্রুটারদের জন্য সংক্ষিপ্ত উত্তর',
    faqTitle: 'কাজ শুরুর আগে প্রয়োজনীয় তথ্য',
    faqLead:
      'প্রাপ্যতা, আঞ্চলিক ভাষা, ডেটা গোপনীয়তা এবং প্ল্যাটফর্ম অভিজ্ঞতা সম্পর্কিত সাধারণ প্রশ্নের সংক্ষিপ্ত উত্তর।',
    retouchKicker: 'ভিজ্যুয়াল QA, রিটাচিং ও কম্পোজিটিং নমুনা',
    retouchTitle: 'উন্নত রিটাচিং ও কম্পোজিটিংয়ের Before / After প্রদর্শনী',
    retouchLead:
      'প্রাকৃতিক টেক্সচার বজায় রেখে পোর্ট্রেট রিটাচিং, প্রোডাক্ট কম্পোজিটিং, আর্কিটেকচারাল ডে-টু-ডাস্ক ক্লিনআপ এবং ভিজ্যুয়াল QA দক্ষতার নমুনা প্রদর্শনী—কোনো গোপন ক্লায়েন্ট ডেটা ছাড়াই।',
    retouchBefore: 'আগে (Before)',
    retouchAfter: 'পরে (After)',
    retouchDragHint: 'তুলনা করতে স্লাইডারটি ডানে-বামে টানুন বা অ্যারো কী ব্যবহার করুন',
    retouchTechniquesLabel: 'ব্যবহৃত টেকনিক',
    retouchQaLabel: 'ভিজ্যুয়াল QA যাচাইকরণ',
    retouchNote:
      'দ্রষ্টব্য: এই ছবিগুলো গোপন ক্লায়েন্ট কাজের বদলে রিটাচিং, কম্পোজিটিং ও ভিজ্যুয়াল QA মানদণ্ড প্রদর্শনের জন্য তৈরি নমুনা।',
    retouchFullscreen: 'বড় করে দেখুন',
    retouchClose: 'বন্ধ করুন',
    annoKicker: 'ইমেজ অ্যানোটেশন ও ভিজ্যুয়াল QA নমুনা',
    annoTitle: 'নিখুঁত বাউন্ডিং বক্স, অ্যাট্রিবিউট ও QA অডিট প্রদর্শনী',
    annoLead:
      'কম্পিউটার ভিশন ও মাল্টিমোডাল ডেটাসেটের জন্য নিখুঁত ২ডি বাউন্ডিং বক্স, স্ট্রাকচার্ড অ্যাট্রিবিউট ট্যাগিং, নেস্টেড PPE স্কিমা এবং গাইডলাইন-ভিত্তিক QA অডিটের ইন্টারেক্টিভ নমুনা—কোনো গোপন ক্লায়েন্ট ডেটা ছাড়াই।',
    annoShowBoxes: 'বাউন্ডিং বক্স',
    annoShowLabels: 'লেবেল',
    annoHighlightFlagged: 'QA ফ্ল্যাগ হাইলাইট',
    annoInspectorTitle: 'অ্যানোটেশন ইন্সপেক্টর',
    annoSelectPrompt: 'অ্যাট্রিবিউট ও QA নোট দেখতে ছবির যেকোনো বক্স অথবা নিচের অবজেক্ট ট্যাগে ক্লিক করুন।',
    annoStatsTotal: 'অবজেক্ট',
    annoStatsVerified: 'যাচাইকৃত',
    annoStatsFlagged: 'QA ফ্ল্যাগ',
    annoStatsClasses: 'ক্লাস',
    annoQaStatusVerified: 'QA যাচাইকৃত',
    annoQaStatusFlagged: 'QA অডিট ফ্ল্যাগ',
    annoQaSummaryTitle: 'ভিজ্যুয়াল QA যাচাইকরণ',
    annoAttributesTitle: 'লেবেলকৃত অ্যাট্রিবিউট',
    annoQaNoteTitle: 'অডিটর নোট',
    annoNote:
      'দ্রষ্টব্য: এই নমুনাগুলো গোপন ক্লায়েন্ট ডেটাসেটের বদলে বাউন্ডিং-বক্স নির্ভুলতা, ট্যাক্সোনমি নিয়ম এবং ভিজ্যুয়াল QA মানদণ্ড প্রদর্শনের জন্য তৈরি কাল্পনিক উদাহরণ।',
    annoFullscreen: 'বড় করে দেখুন',
    annoClose: 'বন্ধ করুন',
    backToTop: 'উপরে ফিরে যান',
    switchToLight: 'লাইট',
    switchToDark: 'ডার্ক',
  },
} as const;

export type ExperienceFilter = 'All' | EngagementType;

export function filterExperiences(
  items: ExperienceItem[],
  filter: ExperienceFilter
): ExperienceItem[] {
  if (filter === 'All') {
    return items;
  }
  return items.filter((item) => item.engagementType === filter);
}

export function getProjectHighlightById(
  items: ProjectHighlight[],
  id: string
): ProjectHighlight {
  return items.find((item) => item.id === id) ?? items[0];
}

export function getRlhfSampleById(
  items: RlhfSample[],
  id: string
): RlhfSample {
  return items.find((item) => item.id === id) ?? items[0];
}

export function getRlhfTotals(sample: RlhfSample): {
  totalA: number;
  totalB: number;
  maxTotal: number;
} {
  return sample.scores.reduce(
    (acc, row) => ({
      totalA: acc.totalA + row.scoreA,
      totalB: acc.totalB + row.scoreB,
      maxTotal: acc.maxTotal + 5,
    }),
    { totalA: 0, totalB: 0, maxTotal: 0 }
  );
}

export function getTaskVolumeTotal(items: TaskVolumeItem[]): number {
  return items.reduce((sum, item) => sum + item.count, 0);
}

export function getBarPercentage(count: number, maxCount: number): number {
  if (maxCount <= 0 || count <= 0) return 0;
  return Math.min(100, Math.round((count / maxCount) * 100));
}

export function getWorkflowStepById(
  items: WorkflowStep[],
  id: string
): WorkflowStep {
  return items.find((item) => item.id === id) ?? items[0];
}

export function getRetouchingSampleById(
  items: RetouchingSample[],
  id: string
): RetouchingSample {
  return items.find((item) => item.id === id) ?? items[0];
}

export function getAnnotationSampleById(
  items: ImageAnnotationSample[],
  id: string
): ImageAnnotationSample {
  return items.find((item) => item.id === id) ?? items[0];
}

export function getAnnotationStats(sample: ImageAnnotationSample): {
  totalBoxes: number;
  verifiedCount: number;
  flaggedCount: number;
  uniqueClasses: number;
} {
  const verifiedCount = sample.boxes.filter(
    (box) => box.qaStatus === 'verified'
  ).length;
  const flaggedCount = sample.boxes.filter(
    (box) => box.qaStatus === 'flagged'
  ).length;
  const uniqueClasses = new Set(sample.boxes.map((box) => box.label)).size;
  return {
    totalBoxes: sample.boxes.length,
    verifiedCount,
    flaggedCount,
    uniqueClasses,
  };
}

export function buildRecruiterBriefText(lang: Locale = 'en'): string {
  if (lang === 'bn') {
    return `${PORTFOLIO_PROFILE.name} — ${PORTFOLIO_PROFILE.headlineRoles.join(' | ')}
অবস্থান: ${PORTFOLIO_PROFILE.contact.location} (${PORTFOLIO_PROFILE.contact.arrangement} · UTC+6)
প্রাপ্যতা: তাৎক্ষণিকভাবে প্রস্তুত (সপ্তাহে ৪০+ ঘণ্টা)
প্রমাণিত অভিজ্ঞতা: ৫ বছর (২০২২–২০২৬) · ৯,৪৭৮টি প্রমাণিত আইটেম কাজ (৩,০৭৮ বাংলা বাক্য, ৯১% · ২,৫০০ বাংলা SMS QA, ৯৫% · ২,৪০০ অডিও/ভিডিও/মাল্টিমোডাল · ১,৫০০ AI উত্তর, ৮৪%) · ৫০ ঘণ্টা ট্রান্সক্রিপশন অডিট (৯০% QA পাস রেট)
শিক্ষা: B.Sc. in Computer Science and Engineering, BRAC University (2020)
ইমেইল: ${PORTFOLIO_PROFILE.contact.email} | WhatsApp: ${PORTFOLIO_PROFILE.contact.whatsappDisplay}
পোর্টফোলিও: ${PORTFOLIO_PROFILE.contact.portfolioUrl}`;
  }
  return `${PORTFOLIO_PROFILE.name} — ${PORTFOLIO_PROFILE.headlineRoles.join(' | ')}
Location: ${PORTFOLIO_PROFILE.contact.location} (${PORTFOLIO_PROFILE.contact.arrangement} · UTC+6)
Availability: Immediately available (40+ hrs/week)
Key Metrics: 5 years (2022–2026) · 9,478 documented item tasks (3,078 Bengali sentences, 91% accuracy · 2,500 Bengali SMS QA, 95% accuracy · 2,400 audio/video/multimodal tasks · 1,500 AI responses evaluated, 84% accuracy) · 50 hrs audio transcription QA (90% QA pass rate)
Education: B.Sc. in Computer Science and Engineering, BRAC University (2020)
Email: ${PORTFOLIO_PROFILE.contact.email} | WhatsApp: ${PORTFOLIO_PROFILE.contact.whatsappDisplay}
Portfolio: ${PORTFOLIO_PROFILE.contact.portfolioUrl}`;
}

export function buildSampleQaRubricText(lang: Locale = 'en'): string {
  if (lang === 'bn') {
    return `====================================================================
নমুনা AI ডেটা ও RLHF মূল্যায়ন QA রুব্রিক — Md Mozaharul Islam
====================================================================
সংস্করণ: পোর্টফোলিও নমুনা (কোনো গোপন ক্লায়েন্ট তথ্য নেই)
যোগাযোগ: ${PORTFOLIO_PROFILE.contact.email} | ${PORTFOLIO_PROFILE.contact.portfolioUrl}

১. RLHF ও LLM উত্তর মূল্যায়ন (স্কেল: ১–৫)
--------------------------------------------------------------------
- নির্দেশনা পালন (Instruction Adherence):
  5 = সব শর্ত, ফরম্যাট ও নেগেটিভ সীমা পুরোপুরি পালিত
  3 = মূল কাজ সম্পন্ন হলেও ছোট ফরম্যাট বা দৈর্ঘ্যের ত্রুটি আছে
  1 = গুরুত্বপূর্ণ নির্দেশনা লঙ্ঘন বা অপ্রাসঙ্গিক উত্তর
- তথ্যসত্যতা (Factuality):
  5 = প্রতিটি তথ্য যাচাইকৃত ও নির্ভুল
  3 = সামান্য অস্পষ্টতা, তবে গুরুতর ভুল নেই
  1 = স্পষ্ট তথ্যগত ভুল বা বানানো তথ্য (hallucination)
- স্পষ্টতা ও পূর্ণতা (Clarity & Completeness):
  5 = সংক্ষিপ্ত, গুছানো ও সম্পূর্ণ উত্তর
  1 = অস্পষ্ট, অসম্পূর্ণ বা অপ্রয়োজনীয় পুনরাবৃত্তি

২. অডিও ট্রান্সক্রিপশন QA চেকলিস্ট
--------------------------------------------------------------------
[ ] স্পিকার-টার্ন লেবেল কণ্ঠস্বরের সাথে সঠিকভাবে মেলানো আছে
[ ] টাইমস্ট্যাম্প বক্তব্য শুরুর ±০.২ সেকেন্ডের মধ্যে অ্যালাইন করা আছে
[ ] নন-স্পিচ ট্যাগ যথাযথ: [pause], [laughter], [noise]
[ ] ডিসফ্লুয়েন্সি, বিরামচিহ্ন ও বানান গাইডলাইন অনুযায়ী ঠিক আছে
[ ] নাম, ফোন নম্বর বা সংখ্যাত্মক আইডি [REDACTED] হিসেবে গোপন রাখা হয়েছে

৩. বাংলা লোকালাইজেশন QA (বাংলাদেশ ও ভারত)
--------------------------------------------------------------------
[ ] লক্ষ্য আঞ্চলিক রূপ (BD বা IN বাংলা) স্বাভাবিক ও প্রাঞ্জল
[ ] আক্ষরিক অনুবাদ নয়; অর্থ ও সাংস্কৃতিক প্রাসঙ্গিকতা অক্ষুণ্ণ
[ ] পরিভাষা, ব্যাকরণ ও সৌজন্যতা (টোন) নির্ভুল

৪. ইমেজ অ্যানোটেশন ও ভিজ্যুয়াল QA
--------------------------------------------------------------------
[ ] বাউন্ডিং বক্স কিনারার সাথে ≤ ২ পিক্সেল ব্যবধানে আঁকা
[ ] ছায়া, অতিরিক্ত ব্যাকগ্রাউন্ড ও ভুল মার্জিন বাদ দেওয়া হয়েছে
[ ] অক্লুশন ও ট্রাঙ্কেশন ফ্ল্যাগ সঠিকভাবে চিহ্নিত
[ ] রিটাচিং/কম্পোজিটিংয়ে কোনো হ্যালো, সিম বা রঙের বিকৃতি নেই

৫. AI সেফটি ও PII কমপ্লায়েন্স
--------------------------------------------------------------------
[ ] হার্মফুল কনটেন্ট নীতিমালা যাচাই (OneForma: ১০০% স্কোর)
[ ] কোনো ব্যক্তিগত তথ্য বা গোপন ডেটা ফাঁস নেই
[ ] প্রতিটি স্কোরের সাথে প্রমাণ-ভিত্তিক যৌক্তিক ব্যাখ্যা যুক্ত আছে
====================================================================`;
  }

  return `====================================================================
SAMPLE AI DATA & RLHF EVALUATION QA RUBRIC — Md Mozaharul Islam
====================================================================
Version: Illustrative Portfolio Rubric (Zero Confidential Client Data)
Contact: ${PORTFOLIO_PROFILE.contact.email} | ${PORTFOLIO_PROFILE.contact.portfolioUrl}

1. RLHF & LLM RESPONSE EVALUATION (Scale: 1–5)
--------------------------------------------------------------------
- Instruction Adherence:
  5 = All explicit instructions, formatting, and negative constraints met
  3 = Core intent met with minor length or formatting slip
  1 = Missed critical constraint or off-topic output
- Factuality & Grounding:
  5 = Every factual claim verified with zero unsupported statements
  3 = Mostly accurate with minor ambiguity or missing qualifier
  1 = Clear factual error or hallucinated detail
- Clarity, Relevance & Completeness:
  5 = Concise, well-structured, and completely addresses the prompt
  1 = Unclear, incomplete, or padded with irrelevant filler

2. AUDIO TRANSCRIPTION QA CHECKLIST
--------------------------------------------------------------------
[ ] Speaker-turn labels verified across overlaps and rapid hand-offs
[ ] Timestamps aligned within +/- 0.2 s of actual speech onset
[ ] Non-speech tags standardized: [pause], [laughter], [noise]
[ ] Disfluencies, punctuation, and capitalization follow guidelines
[ ] PII (names, phones, account IDs) properly replaced with [REDACTED]

3. BENGALI LOCALIZATION QA (BD & IN Variants)
--------------------------------------------------------------------
[ ] Phrasing sounds native to target variant (Bangladeshi vs. Indian)
[ ] Preserves meaning, cultural nuance, and courtesy register
[ ] Free of literal translationese, grammar, or terminology errors

4. IMAGE ANNOTATION & VISUAL QA
--------------------------------------------------------------------
[ ] Tight 2D bounding boxes within <= 2 px tolerance (shadows excluded)
[ ] Taxonomy classes and nested parent-child attributes verified
[ ] Occlusion and truncation flags marked accurately at frame borders
[ ] Retouching/compositing free of halos, seams, or lighting mismatch

5. AI SAFETY, PRIVACY & RATIONALE SIGN-OFF
--------------------------------------------------------------------
[ ] Harmful-content conformity verified (OneForma: 100% score)
[ ] Confidentiality and PII-redaction compliance confirmed
[ ] Concise, evidence-based rationale cites exact spans or timestamps
====================================================================`;
}

export function validateContactForm(
  values: ContactFormValues,
  lang: Locale = 'en'
): ContactFormErrors {
  const errors: ContactFormErrors = {};
  const isBn = lang === 'bn';
  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = isBn ? 'অনুগ্রহ করে আপনার নাম লিখুন।' : 'Please enter your name.';
  }
  const emailTrimmed = values.email.trim();
  if (!emailTrimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrimmed)) {
    errors.email = isBn
      ? 'অনুগ্রহ করে একটি সঠিক ইমেইল ঠিকানা লিখুন।'
      : 'Please enter a valid email address.';
  }
  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message = isBn
      ? 'অনুগ্রহ করে সংক্ষিপ্ত একটি মেসেজ লিখুন (কমপক্ষে ১০ অক্ষর)।'
      : 'Please include a short message (at least 10 characters).';
  }
  return errors;
}

export function sanitizeHeaderField(raw: string, maxLen = 120): string {
  return raw.replace(/[\r\n\0-\x1f\x7f]+/g, ' ').trim().slice(0, maxLen);
}

export function formatContactMessage(values: ContactFormValues): string {
  const safeName = sanitizeHeaderField(values.name, 100);
  const safeEmail = sanitizeHeaderField(values.email, 160);
  const safeEngagement = sanitizeHeaderField(values.engagement, 80);
  const safeBody = values.message.replace(/\0/g, '').trim().slice(0, 2000);
  return [
    `Name: ${safeName}`,
    `Email: ${safeEmail}`,
    `Engagement Type: ${safeEngagement}`,
    '',
    safeBody,
  ].join('\n');
}

export function buildContactMailtoUrl(
  values: ContactFormValues,
  recipientEmail: string = PORTFOLIO_PROFILE.contact.email
): string {
  const safeRecipient = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(recipientEmail)
    ? recipientEmail
    : PORTFOLIO_PROFILE.contact.email;
  const safeEngagement = sanitizeHeaderField(values.engagement, 80);
  const safeName = sanitizeHeaderField(values.name, 100);
  const subject = `[Portfolio Inquiry] ${safeEngagement} — ${safeName}`;
  const body = formatContactMessage(values);
  return `mailto:${safeRecipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function buildStandaloneResumeHtml(
  profile: typeof PORTFOLIO_PROFILE = PORTFOLIO_PROFILE
): string {
  const esc = (str: string) =>
    str
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;');

  const skillsHtml = profile.skillGroups
    .map(
      (group) =>
        `<p class="skill-row"><strong>${esc(group.title)}:</strong> ${group.items.map(esc).join('; ')}.</p>`
    )
    .join('');

  const expHtml = profile.experiences
    .map(
      (job) => `
      <div class="job">
        <div class="job-head">
          <div><strong>${esc(job.role)}</strong> | ${esc(job.organization)} (${esc(job.engagementType)})</div>
          <span class="meta">${esc(job.period)}</span>
        </div>
        <ul>${job.highlights.map((h) => `<li>${esc(h)}</li>`).join('')}</ul>
      </div>`
    )
    .join('');

  const certHtml = profile.certifications
    .map(
      (c) =>
        `<li><strong>${esc(c.issuer)}</strong> — ${esc(c.title)}${c.detail ? ` (${esc(c.detail)})` : ''}</li>`
    )
    .join('');

  const interestHtml = profile.interestGroups
    .map(
      (group) =>
        `<p class="skill-row"><strong>${esc(group.title)}:</strong> ${group.items.map(esc).join('; ')}.</p>`
    )
    .join('');

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>${esc(profile.name)} — Resume</title>
<style>
  body { font-family: system-ui, -apple-system, 'Segoe UI', sans-serif; color: #1e293b; max-width: 820px; margin: 36px auto; padding: 0 24px; line-height: 1.55; }
  h1 { color: #0b1f3a; margin: 0 0 4px; font-size: 26px; letter-spacing: 0.02em; text-align: center; }
  .roles { color: #1d4ed8; font-weight: 700; margin-bottom: 6px; font-size: 13.5px; text-align: center; }
  .contact { font-size: 12.5px; color: #475569; margin-bottom: 20px; border-bottom: 2px solid #0b1f3a; padding-bottom: 12px; text-align: center; }
  h2 { color: #0b1f3a; font-size: 13px; text-transform: uppercase; letter-spacing: .08em; border-bottom: 1px solid #cbd5e1; padding-bottom: 4px; margin: 20px 0 8px; }
  p, li { text-align: justify; text-justify: inter-word; hyphens: none; }
  .skill-row { font-size: 12.5px; margin: 0 0 5px; }
  .job { margin-bottom: 12px; }
  .job-head { display: flex; justify-content: space-between; gap: 12px; flex-wrap: wrap; font-size: 13.5px; }
  .meta { color: #475569; font-size: 12.5px; font-weight: 600; }
  ul { margin: 5px 0 0 18px; padding: 0; font-size: 12.5px; }
  li { margin-bottom: 3px; }
  .edu-row { display: flex; justify-content: space-between; gap: 12px; font-size: 12.5px; margin-bottom: 4px; }
</style>
</head>
<body>
  <h1>${esc(profile.name.toUpperCase())}</h1>
  <div class="roles">${profile.headlineRoles.map(esc).join(' | ')}</div>
  <div class="contact">${esc(profile.contact.location)} | ${esc(profile.contact.whatsappDisplay)} (WhatsApp) | ${esc(profile.contact.email)} | ${esc(profile.contact.linkedinDisplay)}<br>Portfolio: ${esc(profile.contact.portfolioUrl)}</div>
  <h2>Professional Summary</h2>
  ${profile.summaryParagraphs.map((p) => `<p style="font-size:12.5px;margin:0 0 6px;">${esc(p)}</p>`).join('')}
  <h2>Core Skills</h2>
  ${skillsHtml}
  <h2>Professional Experience</h2>
  ${expHtml}
  <p style="font-size:12px;font-style:italic;margin-top:8px;"><strong>Project metrics:</strong> ${esc(profile.projectMetricsNote)}</p>
  <h2>Selected Certifications &amp; Assessments</h2>
  <ul>${certHtml}</ul>
  <p style="font-size:12px;font-style:italic;margin-top:6px;"><strong>Additional:</strong> ${esc(profile.certificationsNote)}</p>
  <h2>Education</h2>
  ${profile.education.map((e) => `<div class="edu-row"><span><strong>${esc(e.degree)}</strong> | ${esc(e.institution)}</span><span>${esc(e.period)}</span></div>`).join('')}
  <h2>Languages</h2>
  <ul>${profile.languages.map((l) => `<li><strong>${esc(l.language)}:</strong> ${esc(l.level)}; ${esc(l.scope.charAt(0).toLowerCase() + l.scope.slice(1))}.</li>`).join('')}</ul>
  <h2>Area of Interest</h2>
  ${interestHtml}
  <h2>Work Availability</h2>
  <p style="font-size:12.5px;">${esc(profile.contact.availability)} | ${esc(profile.contact.arrangement)}</p>
</body>
</html>`;
}
