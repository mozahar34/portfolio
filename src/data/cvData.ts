export interface CvSkillGroup {
  id: string;
  title: string;
  description: string;
}

export interface CvExperienceItem {
  id: string;
  role: string;
  organization: string;
  engagementType: string;
  period: string;
  highlights: string[];
}

export interface CvProjectItem {
  name: string;
  subtitle: string;
  url: string;
  description: string;
}

export const CV_DATA = {
  name: 'MD MOZAHARUL ISLAM',
  headline: 'AI TRAINING & DATA QUALITY SPECIALIST | BENGALI LANGUAGE EXPERT',
  contactLine: 'Dhaka, Bangladesh | mozahar34@gmail.com | +880 1714-425644',
  linkedinLine: 'LinkedIn: linkedin.com/in/mdmozaharulislam',
  portfolioUrl: 'https://mozahar34.github.io/portfolio/',
  availabilityLine:
    'Immediately available · 40+ hours per week | Remote opportunities | Time zone: UTC+6 (flexible overlap with EU, US & AU teams)',
  summary:
    'AI Training and Data Quality Specialist with five years of project-based experience across Generative AI training, LLM response evaluation, RLHF, multimodal data annotation, transcription quality assurance, and Bengali language evaluation. Completed 200+ freelance jobs across 100+ projects and 9,478 documented item tasks (plus 50 hours of audio transcription): reviewed 3,078 Bengali sentences (91% accuracy); reviewed approximately 2,500 Bengali SMS submissions (95% accuracy); completed 2,400 audio, video, and multimodal tasks alongside 1,500 AI-generated response evaluations (84% accuracy); and audited 50 hours of audio transcription (90% QA pass rate). Native Bengali speaker with advanced English proficiency. B.Sc. in Computer Science and Engineering (BRAC University, 2020).',
  skillGroups: [
    {
      id: 'ai-training-llm',
      title: 'AI TRAINING & LLM EVALUATION',
      description:
        'Generative AI (GenAI), AI response evaluation, LLM evaluation, RLHF, rubric-based scoring, response ranking, side-by-side model comparison, instruction-following assessment, factuality and relevance review.',
    },
    {
      id: 'data-annotation-multimodal',
      title: 'DATA ANNOTATION & MULTIMODAL QA',
      description:
        'Text, audio, image, and video annotation; data labeling and classification; taxonomy-based annotation; multimodal content review; annotation validation; Image QA and visual review; dataset completeness and consistency checks.',
    },
    {
      id: 'transcription-speech',
      title: 'TRANSCRIPTION & SPEECH QA',
      description:
        'Audio transcription review, transcript verification, speaker-turn labeling, disfluency and background-noise notation, timing alignment, punctuation, formatting, and source-audio fidelity checks.',
    },
    {
      id: 'bengali-localization',
      title: 'BENGALI LANGUAGE & LOCALIZATION',
      description:
        'Native Bengali language review; Bangladeshi and Indian Bengali variants; translation review; localization and post-editing; grammar, terminology, cultural nuance, meaning preservation, naturalness, and readability.',
    },
    {
      id: 'qa-data-collection',
      title: 'QUALITY ASSURANCE & DATA COLLECTION',
      description:
        'Quality assurance, data monitoring, submission audits, guideline compliance, acceptance criteria, error identification, PII-redaction awareness, Bengali SMS data review, and selfie/video compliance checks.',
    },
    {
      id: 'research-workflows',
      title: 'RESEARCH & DIGITAL WORKFLOWS',
      description:
        'Online research, fact-checking, data verification, document review, data entry, structured documentation, confidentiality, and independent remote task execution.',
    },
    {
      id: 'platforms-tools',
      title: 'PLATFORMS & TOOLS',
      description:
        'Outlier, OneForma, Scale AI, RWS TrainAI, Appen Experts, TELUS Digital, Mindrift, AfterQuery; Microsoft Excel, Word, Google Sheets, Google Docs, SQL, and Canva.',
    },
  ] satisfies CvSkillGroup[],
  experiences: [
    {
      id: 'appen-experts',
      role: 'Quality Assurance Specialist',
      organization: 'Appen Experts',
      engagementType: 'Contract',
      period: 'Oct 2026 – Dec 2026',
      highlights: [
        'Audited 50 hours of audio transcription for an AI training project, checking completeness, linguistic accuracy, timing alignment, punctuation, and formatting against project-specific quality standards.',
        'Verified speaker-turn labels and applied required notation for disfluencies and background noise so transcripts accurately reflected source audio and annotation instructions.',
        'Flagged recurring timing, notation, and formatting inconsistencies prior to delivery, achieving a 90% QA pass rate across audited submissions.',
      ],
    },
    {
      id: 'telus-digital',
      role: 'Data Specialist',
      organization: 'TELUS Digital AI Community',
      engagementType: 'Contract',
      period: 'Aug 2026 – Oct 2026',
      highlights: [
        'Audited approximately 2,500 Bengali SMS data-collection submissions against accuracy, completeness, formatting, and project-guideline requirements.',
        'Conducted QA reviews and provided actionable feedback to maintain approximately 95% submission accuracy across reviewed batches.',
        'Completed selfie and video data-collection submissions under strict privacy, framing, lighting, and guideline-compliance quality standards.',
      ],
    },
    {
      id: 'outlier',
      role: 'Data Specialist',
      organization: 'Outlier',
      engagementType: 'Contract',
      period: 'Jan 2026 – Jul 2026',
      highlights: [
        'Completed 2,000 audio annotations, 200 video annotations, and 200 multimodal data QA tasks using task-specific taxonomies, labeling rules, and acceptance criteria.',
        'Evaluated 1,500 AI-generated responses across general knowledge, conversational dialogue, instruction following, and Bengali–English localization and translation tasks, maintaining 84% accuracy.',
        'Used structured rubrics and side-by-side model comparisons to assess factual accuracy, relevance, clarity, completeness, contextual consistency, and instruction adherence.',
        'Wrote concise, evidence-based scoring rationales identifying strengths, errors, omissions, and deviations from task requirements to support RLHF evaluation.',
        'Reviewed multimodal content and annotation outputs for label accuracy, consistency, completeness, and alignment with project guidelines.',
      ],
    },
    {
      id: 'rws',
      role: 'Language Specialist',
      organization: 'RWS',
      engagementType: 'Contract',
      period: 'Jul 2025 – Dec 2025',
      highlights: [
        'Reviewed 3,078 Bengali sentences across source and translated content for grammar, linguistic accuracy, clarity, terminology, and cultural relevance (Bangladeshi and Indian Bengali usage), achieving 91% accuracy.',
        'Performed terminology validation, localization checks, and post-editing to resolve language inconsistencies and improve naturalness, readability, and suitability.',
        'Checked translated materials for meaning preservation, contextual accuracy, consistent language usage, and alignment with localization requirements.',
      ],
    },
    {
      id: 'freelance',
      role: 'Training Specialist',
      organization: 'Freelance',
      engagementType: 'Self-Employed',
      period: 'Jan 2022 – Present',
      highlights: [
        'Delivered 200+ short- and long-term freelance jobs across 100+ projects, onboarding quickly to client-specific guidelines, rubrics, and turnaround deadlines.',
        'Performed image annotation and visual QA checks—verifying bounding-box tightness, attribute tags, and image-editing/retouching defects against project specifications.',
        'Executed online research, fact-checking, document review, and structured data-entry deliverables with consistent accuracy, confidentiality, and PII awareness.',
        'Supported client-specific Bengali chatbot dialogue, prompt, and text-review tasks across Bangladeshi and Indian variants when outside primary platform contracts.',
      ],
    },
  ] satisfies CvExperienceItem[],
  selectedProject: {
    name: 'KidOL',
    subtitle: 'Free Children’s Educational Web Platform',
    url: 'https://mozahar34.github.io/kidol/',
    description:
      'Designed and launched an independent educational web app featuring original watercolor storybook art and expressive voice narration for children.',
  } satisfies CvProjectItem,
};
