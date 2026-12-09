import type { AIAnalysis, Profile } from '../types'

interface SkillEntry {
  name: string
  aliases: string[]
}

const SKILLS: SkillEntry[] = [
  { name: 'JavaScript', aliases: ['javascript', 'js'] },
  { name: 'TypeScript', aliases: ['typescript', 'ts'] },
  { name: 'React', aliases: ['react', 'react.js', 'reactjs'] },
  { name: 'React Native', aliases: ['react native'] },
  { name: 'Next.js', aliases: ['next.js', 'nextjs', 'next 13', 'next 14', 'next 15'] },
  { name: 'Vue', aliases: ['vue', 'vue.js', 'vuejs'] },
  { name: 'Angular', aliases: ['angular'] },
  { name: 'Svelte', aliases: ['svelte', 'sveltekit'] },
  { name: 'Node.js', aliases: ['node.js', 'nodejs', 'node'] },
  { name: 'GraphQL', aliases: ['graphql'] },
  { name: 'REST APIs', aliases: ['rest api', 'restful', 'rest apis'] },
  { name: 'Redux', aliases: ['redux'] },
  { name: 'Zustand', aliases: ['zustand'] },
  { name: 'React Query', aliases: ['react query', 'tanstack query'] },
  { name: 'Tailwind CSS', aliases: ['tailwind', 'tailwind css'] },
  { name: 'CSS', aliases: ['css'] },
  { name: 'HTML', aliases: ['html'] },
  { name: 'Sass', aliases: ['sass', 'scss'] },
  { name: 'Accessibility', aliases: ['accessibility', 'a11y', 'wcag'] },
  { name: 'Design Systems', aliases: ['design system', 'design systems', 'design tokens'] },
  { name: 'Storybook', aliases: ['storybook'] },
  { name: 'Web Performance', aliases: ['web performance', 'core web vitals', 'performance budgets'] },
  { name: 'Data Visualization', aliases: ['data visualization', 'data visualisation', 'charting'] },
  { name: 'Jest', aliases: ['jest'] },
  { name: 'Vitest', aliases: ['vitest'] },
  { name: 'Cypress', aliases: ['cypress'] },
  { name: 'Playwright', aliases: ['playwright'] },
  { name: 'Testing Library', aliases: ['testing library'] },
  { name: 'Python', aliases: ['python'] },
  { name: 'Django', aliases: ['django'] },
  { name: 'Flask', aliases: ['flask'] },
  { name: 'FastAPI', aliases: ['fastapi'] },
  { name: 'Java', aliases: ['java'] },
  { name: 'Spring', aliases: ['spring boot', 'spring'] },
  { name: 'Kotlin', aliases: ['kotlin'] },
  { name: 'Swift', aliases: ['swift'] },
  { name: 'Go', aliases: ['golang'] },
  { name: 'Rust', aliases: ['rust'] },
  { name: 'C++', aliases: ['c++'] },
  { name: 'C#', aliases: ['c#'] },
  { name: 'Ruby', aliases: ['ruby', 'rails'] },
  { name: 'PHP', aliases: ['php', 'laravel'] },
  { name: 'SQL', aliases: ['sql'] },
  { name: 'PostgreSQL', aliases: ['postgresql', 'postgres'] },
  { name: 'MySQL', aliases: ['mysql'] },
  { name: 'MongoDB', aliases: ['mongodb', 'mongo'] },
  { name: 'Redis', aliases: ['redis'] },
  { name: 'DynamoDB', aliases: ['dynamodb'] },
  { name: 'Elasticsearch', aliases: ['elasticsearch', 'elastic search'] },
  { name: 'Kafka', aliases: ['kafka'] },
  { name: 'RabbitMQ', aliases: ['rabbitmq'] },
  { name: 'Microservices', aliases: ['microservices', 'micro-services'] },
  { name: 'Serverless', aliases: ['serverless'] },
  { name: 'AWS', aliases: ['aws', 'amazon web services'] },
  { name: 'GCP', aliases: ['gcp', 'google cloud'] },
  { name: 'Azure', aliases: ['azure'] },
  { name: 'Docker', aliases: ['docker'] },
  { name: 'Kubernetes', aliases: ['kubernetes', 'k8s'] },
  { name: 'Terraform', aliases: ['terraform'] },
  { name: 'CI/CD', aliases: ['ci/cd', 'cicd', 'continuous integration', 'continuous delivery'] },
  { name: 'GitHub Actions', aliases: ['github actions'] },
  { name: 'Git', aliases: ['git'] },
  { name: 'Linux', aliases: ['linux'] },
  { name: 'WebSockets', aliases: ['websocket', 'websockets'] },
  { name: 'Machine Learning', aliases: ['machine learning', 'ml'] },
  { name: 'LLMs', aliases: ['llm', 'llms', 'large language model'] },
  { name: 'RAG', aliases: ['rag', 'retrieval augmented'] },
  { name: 'Prompt Engineering', aliases: ['prompt engineering'] },
  { name: 'NLP', aliases: ['nlp', 'natural language processing'] },
  { name: 'PyTorch', aliases: ['pytorch'] },
  { name: 'TensorFlow', aliases: ['tensorflow'] },
  { name: 'scikit-learn', aliases: ['scikit-learn', 'sklearn'] },
  { name: 'Pandas', aliases: ['pandas'] },
  { name: 'NumPy', aliases: ['numpy'] },
  { name: 'Spark', aliases: ['apache spark', 'spark'] },
  { name: 'Airflow', aliases: ['airflow'] },
  { name: 'dbt', aliases: ['dbt'] },
  { name: 'Data Pipelines', aliases: ['data pipeline', 'data pipelines', 'etl'] },
  { name: 'Product Analytics', aliases: ['product analytics', 'amplitude', 'mixpanel'] },
  { name: 'A/B Testing', aliases: ['a/b test', 'a/b testing', 'experimentation'] },
  { name: 'Tableau', aliases: ['tableau'] },
  { name: 'Power BI', aliases: ['power bi'] },
  { name: 'Looker', aliases: ['looker'] },
  { name: 'Figma', aliases: ['figma'] },
  { name: 'UI/UX', aliases: ['ui/ux', 'ux design', 'ui design', 'user experience'] },
  { name: 'Agile', aliases: ['agile', 'scrum'] },
  { name: 'Jira', aliases: ['jira'] },
  { name: 'Security', aliases: ['security', 'oauth'] },
  { name: 'Mentoring', aliases: ['mentoring', 'mentor'] },
  { name: 'Technical Leadership', aliases: ['technical leadership', 'tech lead'] },
  { name: 'Stakeholder Management', aliases: ['stakeholder'] },
  { name: 'Cross-functional Collaboration', aliases: ['cross-functional', 'cross functional'] },
  { name: 'Communication', aliases: ['communication'] },
  { name: 'Internationalization', aliases: ['i18n', 'internationalization', 'localization'] },
  { name: 'SEO', aliases: ['seo'] },
]

const STOPWORDS = new Set(
  `a about above after again against all also an and any are as at be because been before being
  below between both but by can could did do does doing down during each few for from further had has
  have having he her here hers herself him himself his how i if in into is it its itself just me more
  most my myself no nor not now of off on once only or other our ours ourselves out over own same she
  should so some such than that the their theirs them themselves then there these they this those
  through to too under until up very was we were what when where which while who whom why will with
  would you your yours yourself yourselves team teams work working role roles job jobs company
  companies candidate candidates experience experienced years year looking join help build building
  plus ideal strong great excellent good ability able across within using use used new including
  include includes people person world fast fast-paced environment environments opportunity
  responsibilities requirements qualifications benefits compensation equity salary base us our
  you'll we're we'll it's don't can't won't who's what's there's about over per day days week weeks
  month months time remote hybrid onsite office offices based hiring seek seeking apply application
  applications position positions best level senior junior mid staff principal lead manager head
  director engineer engineering developer development design product products platform customer
  customers user users business data systems system services service software solutions solution
  technologies technology tools tool support supported ensure ensuring drive driving own owning
  partner partners cross functional collaboration communicate written verbal strong deep expert
  expertise proficiency familiarity bonus preferred nice must have minimum degree bachelor
  science computer related field fields equivalent knowledge understanding solid hands practical
  demonstrated track record proven successful success high quality scale scaling scalable complex
  ownership impact deliver delivery delivering shipped ship production production-grade modern
  passionate approach approaches mindset culture benefits perks insurance vacation paid health
  dental vision 401k remote-friendly equal opportunity employer diversity inclusion inclusive
  apply immediately interviews process stage stages offer offers salary range ranges equity
  apply now today learn more interested exciting mission leading global rapidly growing growth`
    .split(/\s+/)
    .filter(Boolean),
)

const ROLE_FAMILIES: { family: string; patterns: RegExp }[] = [
  { family: 'Full-stack', patterns: /full[- ]stack/i },
  { family: 'Frontend', patterns: /front[- ]?end|ui engineer|react|vue|angular|svelte/i },
  {
    family: 'Backend',
    patterns: /back[- ]?end|server[- ]side|api engineer|node\.js|java|golang|python|ruby/i,
  },
  { family: 'Mobile', patterns: /mobile|ios|android|react native|swift|kotlin/i },
  {
    family: 'Machine Learning',
    patterns: /machine learning|ml engineer|ai engineer|llm|deep learning|applied scientist/i,
  },
  { family: 'Data', patterns: /data engineer|analytics engineer|data scientist|etl|warehouse/i },
  {
    family: 'DevOps',
    patterns: /devops|sre|site reliability|platform engineer|infrastructure|kubernetes/i,
  },
  { family: 'Design', patterns: /designer|design systems|product design|\bux\b|\bui\b/i },
  { family: 'Product', patterns: /product manager|product owner|\bpm\b/i },
]

const ROLE_QUESTIONS: Record<string, string[]> = {
  Frontend: [
    'How would you architect state management for a large, multi-team frontend application?',
    'Walk me through how you diagnose and fix a page that loads in 4 seconds but should load in 1.',
    'How do you keep a component library accessible and consistent across teams?',
  ],
  'Full-stack': [
    'Walk me through a feature you built end to end, from database schema to shipped UI.',
    'How do you draw the API boundary between frontend and backend, and what trade-offs do you weigh?',
    'How do you approach performance when both the client and the API are under pressure?',
  ],
  Backend: [
    'How do you design an API for backward compatibility while iterating quickly?',
    'Describe how you would debug a production incident involving elevated latency.',
    'How do you decide where caching belongs in a distributed system?',
  ],
  Mobile: [
    'How do you approach offline-first behavior and conflict resolution on mobile?',
    'What is your process for keeping release cadence fast without shipping regressions?',
  ],
  'Machine Learning': [
    'How would you evaluate whether an LLM feature is actually working for users?',
    'Describe a time you turned a research prototype into a reliable production system.',
  ],
  Data: [
    'How do you design data pipelines that are easy to backfill and monitor?',
    'How do you validate data quality before it reaches a dashboard or model?',
  ],
  DevOps: [
    'How would you design CI/CD for a monorepo with frequent deploys?',
    'Walk me through how you approach observability and on-call for a new service.',
  ],
  Design: [
    'How do you balance design vision with engineering constraints in a design system?',
    'How do you measure whether a design decision actually improved the product?',
  ],
  Product: [
    'How do you prioritize a roadmap when every stakeholder considers their request urgent?',
    'Describe how you validated a product bet with limited data.',
  ],
  General: [
    'Walk me through a project you are proud of, end to end, with the trade-offs you made.',
    'Tell me about a time a technical decision you made did not pan out. What happened next?',
  ],
}

const BEHAVIORAL_QUESTIONS = [
  'Tell me about a time you disagreed with a stakeholder. How did you resolve it?',
  'Describe a situation where you had to deliver under a tight deadline. What did you cut and why?',
  'When have you received difficult feedback? What did you do with it?',
  'Why are you interested in this company and this role specifically?',
]

function escapeRegExp(s: string) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

function countTerm(text: string, term: string): number {
  const re = new RegExp(`(?<![a-z0-9+#])${escapeRegExp(term)}(?![a-z0-9+#])`, 'g')
  return (text.match(re) ?? []).length
}

export function extractSkills(text: string): { skill: string; count: number }[] {
  if (!text) return []
  const lower = text.toLowerCase()
  const found: { skill: string; count: number }[] = []
  for (const entry of SKILLS) {
    let count = 0
    for (const alias of entry.aliases) count += countTerm(lower, alias)
    if (count > 0) found.push({ skill: entry.name, count })
  }
  return found.sort((a, b) => b.count - a.count)
}

function extractKeywords(text: string): string[] {
  const counts = new Map<string, number>()
  for (const raw of text.toLowerCase().split(/[^a-z0-9+#]+/)) {
    if (raw.length < 4 || raw.length > 24 || STOPWORDS.has(raw)) continue
    if (/^\d+$/.test(raw)) continue
    counts.set(raw, (counts.get(raw) ?? 0) + 1)
  }
  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, 10)
    .map(([word]) => word)
}

function detectSeniority(text: string): string {
  const t = text.slice(0, 500).toLowerCase()
  if (/\bprincipal\b|\bstaff\b/.test(t)) return 'Staff+'
  if (/\bdirector\b|\bvice president\b|\bvp\b|\bhead of\b/.test(t)) return 'Director+'
  if (/\blead\b|\bmanager\b/.test(t)) return 'Lead'
  if (/\bsenior\b|\bsr\.?\b/.test(t)) return 'Senior'
  if (/\bjunior\b|\bentry[- ]level\b|\bintern(ship)?\b|\bassociate\b/.test(t)) return 'Junior'
  return 'Mid-level'
}

function detectWorkMode(text: string): string {
  const t = text.toLowerCase()
  if (/\bremote\b/.test(t)) return 'Remote'
  if (/\bhybrid\b/.test(t)) return 'Hybrid'
  if (/\bon[- ]site\b|\bin[- ]office\b|\bin office\b/.test(t)) return 'On-site'
  return ''
}

function detectSalary(text: string): string {
  const lpaRange = text.match(
    /(?:₹|inr\s*)?(\d{1,3}(?:\.\d+)?)\s*(?:lpa|lakhs?|l)\s*(?:-|–|—|to)\s*(?:₹|inr\s*)?(\d{1,3}(?:\.\d+)?)\s*(?:lpa|lakhs?|l)\b/i,
  )
  if (lpaRange) return `₹${lpaRange[1]}L – ₹${lpaRange[2]}L`
  const lpaTrailing = text.match(
    /(?:₹|inr\s*)?(\d{1,3}(?:\.\d+)?)\s*(?:-|–|—|to)\s*(?:₹|inr\s*)?(\d{1,3}(?:\.\d+)?)\s*(?:lpa|lakhs?)\b/i,
  )
  if (lpaTrailing) return `₹${lpaTrailing[1]}L – ₹${lpaTrailing[2]}L`
  const lpa = text.match(/(?:₹|inr\s*)?(\d{1,3}(?:\.\d+)?)\s*(?:lpa|lakhs?)\b/i)
  if (lpa) return `~₹${lpa[1]}L`
  const toK = (s: string): number | null => {
    const n = parseFloat(s.replace(/[$,]/g, ''))
    if (Number.isNaN(n)) return null
    return n < 1000 ? Math.round(n) : Math.round(n / 1000)
  }
  const range = text.match(
    /(?:\$|usd\s*)(\d{2,3}(?:,\d{3})?k?)\s*(?:-|–|—|to)\s*(?:\$|usd\s*)?(\d{2,3}(?:,\d{3})?k?)/i,
  )
  if (range) {
    const min = toK(range[1])
    const max = toK(range[2])
    if (min != null && max != null) return `$${min}k – $${max}k`
  }
  const single = text.match(/(?:\$|usd\s*)(\d{2,3}(?:,\d{3})?)(?!\s*(?:-|–|to))/i)
  if (single) {
    const n = toK(single[1])
    if (n != null && n >= 40) return `~$${n}k`
  }
  return ''
}

function detectRoleFamily(text: string): string {
  for (const { family, patterns } of ROLE_FAMILIES) {
    if (patterns.test(text)) return family
  }
  return 'General'
}

function guessRoleTitle(jd: string): string {
  const lines = jd
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean)
  const titleLine = lines.find(
    (l) =>
      l.length >= 4 &&
      l.length <= 90 &&
      /engineer|developer|designer|manager|analyst|scientist|architect|lead/i.test(l),
  )
  if (titleLine) return titleLine.replace(/^#+\s*/, '').replace(/^[•\-*]\s*/, '')
  const inline = jd.match(
    /(?:hiring|seeking|looking for)\s+(?:an?\s+)?([A-Z][A-Za-z/+ ]{3,50}?)(?:\.|,|\s+to\b|\s+who\b)/,
  )
  if (inline?.[1]) return inline[1].trim()
  const leading = jd.match(
    /^[\s#•\-*]*([A-Za-z][^.\n,]{3,70}?\b(?:engineer|developer|designer|manager|analyst|scientist|architect|lead|specialist)\b[^.\n,]{0,20})/i,
  )
  return leading?.[1]?.trim() ?? ''
}

function generateQuestions(
  family: string,
  topSkills: string[],
  seniority: string,
): AIAnalysis['interviewQuestions'] {
  const technical = topSkills.slice(0, 3).map((s) => {
    const templates = [
      `How have you used ${s} in production, and where have you hit its limits?`,
      `Walk me through a technically challenging problem you solved involving ${s}.`,
      `What trade-offs do you weigh when introducing ${s} into an existing codebase?`,
    ]
    return templates[topSkills.indexOf(s) % templates.length]
  })

  const roleQuestions = ROLE_QUESTIONS[family] ?? ROLE_QUESTIONS.General
  const behavioral = [...BEHAVIORAL_QUESTIONS]

  const seniorityQuestions: string[] = []
  if (seniority === 'Senior' || seniority === 'Staff+' || seniority === 'Lead' || seniority === 'Director+') {
    seniorityQuestions.push(
      'Tell me about a time you set technical direction for a team. How did you get buy-in?',
      'How do you mentor engineers and raise the bar on code quality?',
    )
  }

  return [
    { category: 'Technical', questions: technical.length ? technical : ROLE_QUESTIONS.General.slice(0, 2) },
    { category: 'Role-specific', questions: roleQuestions },
    ...(seniorityQuestions.length ? [{ category: 'Leadership', questions: seniorityQuestions }] : []),
    { category: 'Behavioral', questions: behavioral },
  ]
}

export function analyzeJD(jd: string, profile: Profile): AIAnalysis {
  const text = jd.trim()
  const jdSkills = extractSkills(text)
  const resumeSkills = extractSkills(profile.resumeText || '')

  const userSkillMap = new Map<string, string>()
  for (const s of profile.skills) userSkillMap.set(s.trim().toLowerCase(), s.trim())
  for (const s of resumeSkills) {
    const key = s.skill.toLowerCase()
    if (!userSkillMap.has(key)) userSkillMap.set(key, s.skill)
  }

  const matchedSkills = jdSkills.filter((s) => userSkillMap.has(s.skill.toLowerCase())).map((s) => s.skill)
  const missingSkills = jdSkills.filter((s) => !userSkillMap.has(s.skill.toLowerCase())).map((s) => s.skill)

  const weight = (s: { count: number }) => 1 + Math.min(2, s.count - 1)
  const requiredWeight = jdSkills.reduce((sum, s) => sum + weight(s), 0)
  const matchedWeight = jdSkills
    .filter((s) => userSkillMap.has(s.skill.toLowerCase()))
    .reduce((sum, s) => sum + weight(s), 0)

  let score = requiredWeight ? Math.round((matchedWeight / requiredWeight) * 100) : 0

  const keywords = extractKeywords(text)
  const resumeLower = (profile.resumeText + ' ' + profile.skills.join(' ')).toLowerCase()
  const keywordHits = keywords.filter((k) => resumeLower.includes(k)).length
  if (keywords.length) score += Math.round((keywordHits / keywords.length) * 4)
  score = Math.max(jdSkills.length ? 4 : 0, Math.min(97, score))

  const family = detectRoleFamily(guessRoleTitle(text) + '\n' + text.slice(0, 800))
  const seniority = detectSeniority(text)
  const workMode = detectWorkMode(text)
  const salaryHint = detectSalary(text)
  const topSkills = jdSkills.slice(0, 5).map((s) => s.skill)

  const suggestions: string[] = []
  if (missingSkills.length) {
    suggestions.push(
      `Weave ${missingSkills.slice(0, 4).join(', ')} into your resume — add a project bullet that demonstrates each one.`,
    )
  }
  if (keywords.length) {
    suggestions.push(
      `Mirror the JD's exact phrasing where honest (e.g. "${keywords.slice(0, 3).join('", "')}") so ATS keyword matching works in your favor.`,
    )
  }
  if (score >= 75) {
    suggestions.push('Strong match — lead your resume with the two most relevant projects and quantified outcomes.')
  }
  suggestions.push('Quantify every bullet: percentages, dollars, latency, or time saved. Numbers survive skim-reading.')
  if (seniority === 'Senior' || seniority === 'Staff+' || seniority === 'Lead') {
    suggestions.push('For senior roles, emphasize scope and influence (team size, mentoring, cross-org impact), not just execution.')
  }
  if (!jdSkills.length) {
    suggestions.push('This job description mentions few recognizable skills — paste a fuller version for a sharper analysis.')
  }
  if (!profile.skills.length && !profile.resumeText) {
    suggestions.push('Add your skills and resume in Settings so future analyses can be matched against your profile.')
  }

  return {
    score,
    matchedSkills,
    missingSkills,
    keywords,
    seniority,
    workMode,
    salaryHint,
    roleFamily: family,
    roleTitle: guessRoleTitle(text),
    interviewQuestions: generateQuestions(family, topSkills, seniority),
    suggestions: suggestions.slice(0, 6),
    source: 'heuristic',
  }
}

export function verdictFor(score: number) {
  if (score >= 75) return 'Strong match'
  if (score >= 55) return 'Good match'
  if (score >= 35) return 'Fair match'
  return 'Needs tailoring'
}
