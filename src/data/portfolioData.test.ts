import test from 'node:test';
import assert from 'node:assert/strict';
import {
  PORTFOLIO_PROFILE,
  RLHF_SAMPLES,
  UI_COPY,
  filterExperiences,
  getProjectHighlightById,
  getRlhfSampleById,
  getRlhfTotals,
  validateContactForm,
  formatContactMessage,
  buildContactMailtoUrl,
  buildStandaloneResumeHtml,
} from './portfolioData';

test('filterExperiences returns all 5 resume roles when filter is All', () => {
  const all = filterExperiences(PORTFOLIO_PROFILE.experiences, 'All');
  assert.equal(all.length, 5);
});

test('filterExperiences narrows by exact resume engagementType accurately', () => {
  const shortTerm = filterExperiences(
    PORTFOLIO_PROFILE.experiences,
    'Short-term project'
  );
  assert.equal(shortTerm.length, 1);
  assert.equal(shortTerm[0].organization, 'Appen Experts');
  assert.equal(shortTerm[0].period, 'Oct 2026 – Dec 2026');

  const contract = filterExperiences(PORTFOLIO_PROFILE.experiences, 'Contract');
  assert.equal(contract.length, 2);
  assert.deepEqual(
    contract.map((item) => [item.organization, item.period]),
    [
      ['TELUS Digital AI Community', 'Aug 2026 – Oct 2026'],
      ['RWS', 'Jul 2025 – Dec 2025'],
    ]
  );

  const remote = filterExperiences(PORTFOLIO_PROFILE.experiences, 'Remote');
  assert.equal(remote.length, 1);
  assert.equal(remote[0].organization, 'Outlier');
  assert.equal(remote[0].period, 'Jan 2026 – Jul 2026');

  const selfEmployed = filterExperiences(
    PORTFOLIO_PROFILE.experiences,
    'Self-Employed'
  );
  assert.equal(selfEmployed.length, 1);
  assert.equal(selfEmployed[0].organization, 'Self-Employed');
  assert.equal(selfEmployed[0].period, 'Jan 2022 – Present');
});

test('certificates attach exact 5 verified links only (no embedded images or previews)', () => {
  const withLinks = PORTFOLIO_PROFILE.certifications.filter(
    (c) => Boolean(c.certificateUrl)
  );
  assert.equal(withLinks.length, 5);
  assert.equal(PORTFOLIO_PROFILE.certifications.length, 6);

  for (const cert of PORTFOLIO_PROFILE.certifications) {
    assert.equal('imageSrc' in cert, false);
    assert.equal('previewKind' in cert, false);
  }

  const byTitle = new Map(
    PORTFOLIO_PROFILE.certifications.map((c) => [c.title, c])
  );
  assert.equal(
    byTitle.get('AI Expert Foundations Pathway')?.certificateUrl,
    'https://community.oneforma.com/public/certificate/qgz9lge0u9'
  );
  assert.equal(
    byTitle.get('Introduction to AI Agent')?.certificateUrl,
    'https://work.mercor.com/learn/verify/MRC-2026-T2CRV6JD'
  );
  assert.equal(
    byTitle.get('AI Training and Evaluation: The Basics')?.certificateUrl,
    'https://app.sovrano.ai/certificate?certId=SOV-S35HSAAE&utm_source=user&utm_medium=referral&utm_campaign=certificateShare'
  );
  assert.equal(
    byTitle.get(
      'English (International Standard) Reading and Usage Skill Assessment Certificate'
    )?.certificateUrl,
    'https://platform.corpshore.ai/api/certificate/JW-2026-0F926338'
  );
  assert.equal(
    byTitle.get('Elements of AI')?.certificateUrl,
    'https://certificates.mooc.fi/validate/nfqukgpx8v'
  );
  assert.equal(
    byTitle.get('Harmful Content Conformity Certification')?.certificateUrl,
    undefined
  );
});

test('headlineRoles are all uppercase with WEB DEVELOPER and KidOL uses tracked root emblem image', async () => {
  const { WEB_PROJECTS } = await import('./portfolioData');

  assert.equal(PORTFOLIO_PROFILE.headlineRoles.length, 2);
  for (const role of PORTFOLIO_PROFILE.headlineRoles) {
    assert.equal(role, role.toUpperCase());
  }
  assert.deepEqual(PORTFOLIO_PROFILE.headlineRoles, [
    'AI TRAINING & DATA QUALITY SPECIALIST',
    'BENGALI LANGUAGE EXPERT',
  ]);

  const kidol = WEB_PROJECTS.find((p) => p.id === 'kidol');
  assert.ok(kidol);
  assert.equal(kidol.name, 'KidOL');
  assert.equal(
    kidol.subtitle,
    'Original watercolor storybook art & expressive voice narration for kids.'
  );
  assert.equal(kidol.url, 'https://mozahar34.github.io/kidol/');
  assert.equal(kidol.imageSrc, './kidol-emblem.png');
  assert.equal(kidol.imageSrc.includes('aistudio'), false);
  assert.equal(PORTFOLIO_PROFILE.portraitFallbackSrc.includes('aistudio'), false);
});

test('RLHF sample evaluations are clearly illustrative and internally consistent', () => {
  assert.equal(RLHF_SAMPLES.length, 2);
  for (const sample of RLHF_SAMPLES) {
    assert.equal(sample.isIllustrative, true);
    const { totalA, totalB, maxTotal } = getRlhfTotals(sample);
    assert.ok(maxTotal > 0);
    if (sample.preferred === 'A') {
      assert.ok(totalA > totalB);
    } else {
      assert.ok(totalB > totalA);
    }
  }
  assert.equal(
    getRlhfSampleById(RLHF_SAMPLES, 'instruction-factuality').preferred,
    'B'
  );
  assert.equal(getRlhfSampleById(RLHF_SAMPLES, 'missing').id, RLHF_SAMPLES[0].id);
});

test('contact form validation and mailto builder work accurately', () => {
  const invalid = validateContactForm({
    name: ' ',
    email: 'bad-email',
    engagement: 'RLHF Evaluation',
    message: 'short',
  });
  assert.ok(invalid.name);
  assert.ok(invalid.email);
  assert.ok(invalid.message);

  const invalidBn = validateContactForm(
    {
      name: '',
      email: 'bad',
      engagement: 'RLHF Evaluation',
      message: 'x',
    },
    'bn'
  );
  assert.ok(invalidBn.name?.includes('নাম'));
  assert.ok(invalidBn.email?.includes('ইমেইল'));
  assert.ok(invalidBn.message?.includes('মেসেজ'));

  const valid = {
    name: 'Ayesha Rahman',
    email: 'ayesha@example.com',
    engagement: 'Bengali Localization',
    message: 'We have a 4-week Bengali localization QA project starting next week.',
  };
  assert.deepEqual(validateContactForm(valid), {});
  const formatted = formatContactMessage(valid);
  assert.ok(formatted.includes('Ayesha Rahman'));
  assert.ok(formatted.includes('Bengali Localization'));

  const mailto = buildContactMailtoUrl(valid);
  assert.ok(mailto.startsWith('mailto:mozahar34@gmail.com?subject='));
  assert.ok(mailto.includes(encodeURIComponent('ayesha@example.com')));
});

test('UI_COPY provides complete EN and BN key parity', () => {
  assert.deepEqual(
    Object.keys(UI_COPY.en).sort(),
    Object.keys(UI_COPY.bn).sort()
  );
});

test('profile strictly matches latest resume facts and standalone HTML helper', () => {
  assert.equal('award' in PORTFOLIO_PROFILE, false);
  assert.equal(PORTFOLIO_PROFILE.education[0].institution, 'BRAC University');
  assert.equal(PORTFOLIO_PROFILE.certifications.length, 6);
  assert.equal(
    getProjectHighlightById(PORTFOLIO_PROFILE.projectHighlights, 'sms-data-qa')
      .metric,
    '2,500 tasks · 95%'
  );

  const html = buildStandaloneResumeHtml(PORTFOLIO_PROFILE);
  assert.ok(html.includes('Jan 2022 – Present'));
  assert.ok(html.includes('https://mozahar34.github.io/portfolio/'));
  assert.ok(html.includes('100% score'));
  assert.ok(html.includes('Bangladeshi and Indian variants'));
  assert.ok(html.includes('US, UK, and Australian usage'));
});

test('task volume breakdown, workflow steps, FAQs, and recruiter brief helpers are accurate', async () => {
  const {
    TASK_VOLUME_BREAKDOWN,
    AUDIO_HOURS_AUDITED,
    QA_WORKFLOW_STEPS,
    REGIONAL_LANGUAGE_MATRIX,
    RECRUITER_FAQS,
    getTaskVolumeTotal,
    getBarPercentage,
    getWorkflowStepById,
    buildRecruiterBriefText,
  } = await import('./portfolioData');

  assert.equal(getTaskVolumeTotal(TASK_VOLUME_BREAKDOWN), 9478);
  assert.ok(
    TASK_VOLUME_BREAKDOWN.some(
      (item) => item.id === 'rws-bengali' && item.count === 3078
    )
  );
  assert.equal(AUDIO_HOURS_AUDITED.hours, 50);
  assert.equal(AUDIO_HOURS_AUDITED.note.includes('3,078'), false);
  assert.equal(getBarPercentage(3078, 3078), 100);
  assert.equal(getBarPercentage(2500, 3078), 81);
  assert.equal(getBarPercentage(200, 3078), 6);
  assert.equal(getBarPercentage(0, 3078), 0);

  assert.equal(QA_WORKFLOW_STEPS.length, 4);
  assert.equal(
    getWorkflowStepById(QA_WORKFLOW_STEPS, 'evidence-rationale').stepNumber,
    '04'
  );
  assert.equal(
    getWorkflowStepById(QA_WORKFLOW_STEPS, 'missing').id,
    QA_WORKFLOW_STEPS[0].id
  );

  assert.equal(REGIONAL_LANGUAGE_MATRIX.length, 3);
  assert.equal(RECRUITER_FAQS.length, 4);

  const briefEn = buildRecruiterBriefText('en');
  assert.ok(briefEn.includes('Md Mozaharul Islam'));
  assert.ok(briefEn.includes('9,478 documented item tasks'));
  assert.ok(briefEn.includes('2,500 Bengali SMS QA, 95% accuracy'));
  assert.ok(briefEn.includes('90% QA pass rate'));
  assert.ok(briefEn.includes('84% accuracy'));
  assert.ok(briefEn.includes('3,078 Bengali sentences, 91% accuracy'));
  assert.ok(briefEn.includes('UTC+6'));
  const briefBn = buildRecruiterBriefText('bn');
  assert.ok(briefBn.includes('প্রাপ্যতা'));
  assert.ok(briefBn.includes('৯,৪৭৮টি প্রমাণিত আইটেম কাজ'));
  assert.ok(briefBn.includes('mozahar34@gmail.com'));
  assert.ok(briefBn.includes('UTC+6'));
});

test('freelance section includes visual QA bullet and retouching samples are valid', async () => {
  const { RETOUCHING_SAMPLES, getRetouchingSampleById } = await import(
    './portfolioData'
  );

  const freelance = PORTFOLIO_PROFILE.experiences.find(
    (item) => item.id === 'self-employed'
  );
  assert.ok(freelance);
  assert.ok(
    freelance.highlights.some((h) => h.includes('visual QA checks'))
  );

  assert.equal(RETOUCHING_SAMPLES.length, 3);
  for (const sample of RETOUCHING_SAMPLES) {
    assert.equal(sample.isIllustrative, true);
    assert.ok(sample.beforeSrc.startsWith('./samples/'));
    assert.ok(sample.afterSrc.startsWith('./samples/'));
    assert.ok(sample.techniques.length >= 3);
    assert.ok(sample.qaChecks.length >= 3);
    assert.equal(sample.techniques.length, sample.techniquesBn.length);
    assert.equal(sample.qaChecks.length, sample.qaChecksBn.length);
  }
  assert.equal(
    getRetouchingSampleById(RETOUCHING_SAMPLES, 'product-compositing').id,
    'product-compositing'
  );
  assert.equal(
    getRetouchingSampleById(RETOUCHING_SAMPLES, 'missing').id,
    RETOUCHING_SAMPLES[0].id
  );
});

test('Image Editing QA is listed in interests and annotation samples are valid', async () => {
  const {
    IMAGE_ANNOTATION_SAMPLES,
    getAnnotationSampleById,
    getAnnotationStats,
  } = await import('./portfolioData');

  const multimodal = PORTFOLIO_PROFILE.interestGroups.find(
    (g) => g.id === 'multimodal-speech'
  );
  assert.ok(multimodal);
  assert.ok(multimodal.items.includes('Image Editing QA'));
  assert.ok(PORTFOLIO_PROFILE.leadSummary.includes('Image QA'));
  assert.ok(PORTFOLIO_PROFILE.summaryParagraphs[0].includes('Image QA'));
  assert.ok(UI_COPY.bn.leadSummary.includes('Image QA'));
  assert.ok(UI_COPY.bn.summaryParagraphs[0].includes('Image QA'));

  assert.equal(IMAGE_ANNOTATION_SAMPLES.length, 3);
  for (const sample of IMAGE_ANNOTATION_SAMPLES) {
    assert.equal(sample.isIllustrative, true);
    assert.ok(sample.imageSrc.startsWith('./samples/'));
    assert.ok(sample.boxes.length >= 5);
    assert.equal(sample.qaSummary.length, sample.qaSummaryBn.length);
    for (const box of sample.boxes) {
      assert.ok(box.x >= 0 && box.y >= 0 && box.w > 0 && box.h > 0);
      assert.ok(box.x + box.w <= sample.width);
      assert.ok(box.y + box.h <= sample.height);
      assert.ok(box.attributes.length >= 2);
    }
    const stats = getAnnotationStats(sample);
    assert.equal(stats.totalBoxes, sample.boxes.length);
    assert.equal(stats.verifiedCount + stats.flaggedCount, sample.boxes.length);
    assert.ok(stats.flaggedCount >= 1);
  }
  assert.equal(
    getAnnotationSampleById(IMAGE_ANNOTATION_SAMPLES, 'warehouse-ppe').id,
    'warehouse-ppe'
  );
  assert.equal(
    getAnnotationSampleById(IMAGE_ANNOTATION_SAMPLES, 'missing').id,
    IMAGE_ANNOTATION_SAMPLES[0].id
  );
});

test('Published Guides, Audio Transcription QA, new platform chips, and Sample QA Rubric are valid', async () => {
  const {
    PUBLISHED_GUIDES,
    AUDIO_TRANSCRIPTION_QA_SAMPLE,
    buildSampleQaRubricText,
  } = await import('./portfolioData');

  assert.equal(PUBLISHED_GUIDES.length, 3);
  assert.deepEqual(
    PUBLISHED_GUIDES.map((g) => g.url),
    [
      'https://a.co/d/03T7Ws9y',
      'https://a.co/d/04ubUTlP',
      'https://a.co/d/0eFtPWbT',
    ]
  );
  for (const guide of PUBLISHED_GUIDES) {
    assert.equal(guide.penName, 'Xdrian T. Vale');
    assert.equal(guide.primaryAuthor, 'Md Mozaharul Islam');
    assert.ok(guide.coverSrc.startsWith('./books/'));
    assert.equal(guide.coverSrc.includes('aistudio'), false);
    assert.ok(guide.coverAlt.length > 10);
    assert.ok(guide.coverAltBn.length > 10);
    assert.ok(guide.title.length > 10);
    assert.ok(guide.titleBn.length > 10);
    assert.ok(guide.subtitle.length > 20);
    assert.ok(guide.subtitleBn.length > 20);
    assert.ok(guide.summary.length > 20);
    assert.ok(guide.summaryBn.length > 20);
  }

  assert.equal(AUDIO_TRANSCRIPTION_QA_SAMPLE.isIllustrative, true);
  assert.ok(AUDIO_TRANSCRIPTION_QA_SAMPLE.turns.length >= 4);
  const allAuditedText = AUDIO_TRANSCRIPTION_QA_SAMPLE.turns
    .map((t) => t.textAudited)
    .join(' ');
  assert.ok(allAuditedText.includes('[pause]'));
  assert.ok(allAuditedText.includes('[laughter]'));
  assert.ok(allAuditedText.includes('[noise]'));
  assert.equal(
    AUDIO_TRANSCRIPTION_QA_SAMPLE.auditChecklist.length,
    AUDIO_TRANSCRIPTION_QA_SAMPLE.auditChecklistBn.length
  );
  for (const turn of AUDIO_TRANSCRIPTION_QA_SAMPLE.turns) {
    assert.equal(turn.qaIssues.length, turn.qaIssuesBn.length);
  }

  assert.ok(PORTFOLIO_PROFILE.platforms.includes('Appen Experts'));
  assert.ok(PORTFOLIO_PROFILE.platforms.includes('TELUS Digital'));

  const rubricEn = buildSampleQaRubricText('en');
  const rubricBn = buildSampleQaRubricText('bn');
  assert.ok(rubricEn.includes('Md Mozaharul Islam'));
  assert.ok(rubricEn.includes('AUDIO TRANSCRIPTION QA CHECKLIST'));
  assert.ok(rubricBn.includes('নমুনা AI ডেটা ও RLHF মূল্যায়ন QA রুব্রিক'));
  assert.ok(rubricBn.includes('অডিও ট্রান্সক্রিপশন QA চেকলিস্ট'));
});

test('CV_DATA matches exact updated CV headline, skills, experience, and portfolio URL', async () => {
  const { CV_DATA } = await import('./cvData');

  assert.equal(CV_DATA.name, 'MD MOZAHARUL ISLAM');
  assert.equal(
    CV_DATA.headline,
    'AI TRAINING & DATA QUALITY SPECIALIST | BENGALI LANGUAGE EXPERT'
  );
  assert.equal(CV_DATA.portfolioUrl, 'https://mozahar34.github.io/portfolio/');
  assert.ok(
    CV_DATA.summary.includes('B.Sc. in Computer Science and Engineering (BRAC University, 2020).')
  );
  assert.ok(CV_DATA.summary.includes('9,478 documented item tasks'));
  assert.ok(CV_DATA.summary.includes('90% QA pass rate'));
  assert.ok(CV_DATA.summary.includes('84% accuracy'));
  assert.ok(CV_DATA.summary.includes('3,078 Bengali sentences (91% accuracy)'));
  assert.ok(CV_DATA.availabilityLine.includes('UTC+6'));
  assert.equal(CV_DATA.selectedProject.name, 'KidOL');
  assert.equal(CV_DATA.selectedProject.url, 'https://mozahar34.github.io/kidol/');
  assert.equal(JSON.stringify(CV_DATA).includes('Xdrian'), false);
  assert.equal(CV_DATA.skillGroups.length, 7);
  assert.deepEqual(
    CV_DATA.skillGroups.map((g) => g.title),
    [
      'AI TRAINING & LLM EVALUATION',
      'DATA ANNOTATION & MULTIMODAL QA',
      'TRANSCRIPTION & SPEECH QA',
      'BENGALI LANGUAGE & LOCALIZATION',
      'QUALITY ASSURANCE & DATA COLLECTION',
      'RESEARCH & DIGITAL WORKFLOWS',
      'PLATFORMS & TOOLS',
    ]
  );
  assert.equal(CV_DATA.experiences.length, 5);
  assert.deepEqual(
    CV_DATA.experiences.map((e) => [e.role, e.organization, e.engagementType, e.period]),
    [
      ['Quality Assurance Specialist', 'Appen Experts', 'Contract', 'Oct 2026 – Dec 2026'],
      ['Data Specialist', 'TELUS Digital AI Community', 'Contract', 'Aug 2026 – Oct 2026'],
      ['Data Specialist', 'Outlier', 'Contract', 'Jan 2026 – Jul 2026'],
      ['Language Specialist', 'RWS', 'Contract', 'Jul 2025 – Dec 2025'],
      ['Training Specialist', 'Freelance', 'Self-Employed', 'Jan 2022 – Present'],
    ]
  );
});

test('WEB_RESEARCH_BENCHMARK_SAMPLE has 4 verified hops, 3 failure traps, and EN/BN parity', async () => {
  const { WEB_RESEARCH_BENCHMARK_SAMPLE } = await import('./portfolioData');

  assert.equal(WEB_RESEARCH_BENCHMARK_SAMPLE.id, 'web-research-sample-01');
  assert.equal(WEB_RESEARCH_BENCHMARK_SAMPLE.hops.length, 4);
  assert.equal(WEB_RESEARCH_BENCHMARK_SAMPLE.failureModes.length, 3);
  assert.equal(
    WEB_RESEARCH_BENCHMARK_SAMPLE.auditChecklist.length,
    WEB_RESEARCH_BENCHMARK_SAMPLE.auditChecklistBn.length
  );
  assert.ok(WEB_RESEARCH_BENCHMARK_SAMPLE.groundTruthAnswer.includes('7 feet and 11 inches'));
  assert.ok(WEB_RESEARCH_BENCHMARK_SAMPLE.groundTruthAnswer.includes('Joseph Olliver'));
  assert.equal(WEB_RESEARCH_BENCHMARK_SAMPLE.prompt.includes('Calcutta'), false);
  assert.equal(WEB_RESEARCH_BENCHMARK_SAMPLE.prompt.includes('Sironj'), false);
  assert.equal(WEB_RESEARCH_BENCHMARK_SAMPLE.prompt.includes('Everest'), false);
  assert.equal(WEB_RESEARCH_BENCHMARK_SAMPLE.prompt.includes('Olliver'), false);
  for (const hop of WEB_RESEARCH_BENCHMARK_SAMPLE.hops) {
    assert.ok(hop.sourceName.length > 5);
    assert.ok(hop.finding.length > 30);
    assert.ok(hop.findingBn.length > 30);
  }
});

test('VIDEO_ANNOTATION_SAMPLE has valid keyframes, bounded tracks, timeline segments, QA flags, and EN/BN parity', async () => {
  const { VIDEO_ANNOTATION_SAMPLE } = await import('./portfolioData');

  assert.equal(VIDEO_ANNOTATION_SAMPLE.id, 'vid-crosswalk-01');
  assert.equal(VIDEO_ANNOTATION_SAMPLE.width, 1376);
  assert.equal(VIDEO_ANNOTATION_SAMPLE.height, 768);
  assert.equal(VIDEO_ANNOTATION_SAMPLE.keyframes.length, 3);
  assert.equal(VIDEO_ANNOTATION_SAMPLE.segments.length, 9);
  assert.equal(
    VIDEO_ANNOTATION_SAMPLE.qaChecklist.length,
    VIDEO_ANNOTATION_SAMPLE.qaChecklistBn.length
  );

  let flaggedTracks = 0;
  for (const kf of VIDEO_ANNOTATION_SAMPLE.keyframes) {
    assert.ok(kf.imageSrc.startsWith('./samples/vid-crosswalk-f'));
    assert.equal(kf.tracks.length, 4);
    for (const track of kf.tracks) {
      assert.ok(track.x >= 0 && track.y >= 0 && track.w > 0 && track.h > 0);
      assert.ok(track.x + track.w <= VIDEO_ANNOTATION_SAMPLE.width);
      assert.ok(track.y + track.h <= VIDEO_ANNOTATION_SAMPLE.height);
      assert.ok(track.attributes.length >= 2);
      if (track.qaStatus === 'flagged') flaggedTracks++;
    }
  }
  assert.ok(flaggedTracks >= 1);

  for (const seg of VIDEO_ANNOTATION_SAMPLE.segments) {
    assert.ok(seg.startSec >= 0 && seg.endSec <= VIDEO_ANNOTATION_SAMPLE.durationSec);
    assert.ok(seg.endSec > seg.startSec);
    assert.ok(seg.keyframeIndex >= 0 && seg.keyframeIndex < 3);
  }
});

test('sanitizeHeaderField and buildContactMailtoUrl neutralize CRLF injection and enforce limits', async () => {
  const { sanitizeHeaderField } = await import('./portfolioData');

  assert.equal(
    sanitizeHeaderField('Alice\r\nBcc: attacker@evil.test\x00', 100),
    'Alice Bcc: attacker@evil.test'
  );
  assert.equal(sanitizeHeaderField('x'.repeat(250), 100).length, 100);

  const mailto = buildContactMailtoUrl(
    {
      name: 'Alice\r\nBcc: attacker@evil.test',
      email: 'alice@example.com\r\nX-Injected: 1',
      engagement: 'Video\nQA',
      message: 'Need temporal video annotation QA across 500 dashcam clips.',
    },
    'invalid-recipient'
  );
  assert.ok(mailto.startsWith('mailto:mozahar34@gmail.com?subject='));
  const subjectPart = mailto.split('subject=')[1].split('&body=')[0];
  assert.equal(decodeURIComponent(subjectPart).includes('\r'), false);
  assert.equal(decodeURIComponent(subjectPart).includes('\n'), false);
});

