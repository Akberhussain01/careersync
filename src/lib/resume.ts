export interface ResumeExperience {
  id: string
  role: string
  company: string
  location: string
  start: string
  end: string
  details: string
}

export interface ResumeEducation {
  id: string
  degree: string
  school: string
  year: string
  score: string
}

export interface ResumeProject {
  id: string
  name: string
  detail: string
}

export interface ResumeData {
  fullName: string
  title: string
  email: string
  phone: string
  location: string
  website: string
  linkedin: string
  summary: string
  skillsText: string
  experience: ResumeExperience[]
  education: ResumeEducation[]
  projects: ResumeProject[]
  certifications: string
}

const RESUME_KEY = 'careersync.resume'

export function blankResume(): ResumeData {
  return {
    fullName: '',
    title: '',
    email: '',
    phone: '',
    location: '',
    website: '',
    linkedin: '',
    summary: '',
    skillsText: '',
    experience: [
      { id: crypto.randomUUID(), role: '', company: '', location: '', start: '', end: '', details: '' },
    ],
    education: [
      { id: crypto.randomUUID(), degree: '', school: '', year: '', score: '' },
    ],
    projects: [],
    certifications: '',
  }
}

export function loadResume(): ResumeData | null {
  try {
    const raw = localStorage.getItem(RESUME_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as Partial<ResumeData>
    return { ...blankResume(), ...parsed }
  } catch {
    return null
  }
}

export function saveResume(data: ResumeData) {
  try {
    localStorage.setItem(RESUME_KEY, JSON.stringify(data))
  } catch {
    // storage full or unavailable — non-fatal
  }
}

const INK: [number, number, number] = [24, 28, 38]
const MUTED: [number, number, number] = [90, 99, 115]
const ACCENT: [number, number, number] = [79, 70, 229]
const RULE: [number, number, number] = [225, 228, 235]

export async function buildResumePdf(data: ResumeData) {
  const { jsPDF } = await import('jspdf')
  const doc = new jsPDF({ unit: 'pt', format: 'a4' })
  const pageW = doc.internal.pageSize.getWidth()
  const pageH = doc.internal.pageSize.getHeight()
  const margin = 48
  const contentW = pageW - margin * 2
  let y = margin

  const ensure = (needed: number) => {
    if (y + needed > pageH - margin) {
      doc.addPage()
      y = margin
    }
  }

  const wrap = (text: string, width: number) =>
    doc.splitTextToSize(text, width) as string[]

  const bulletLines = (details: string) =>
    details
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean)

  // Header
  doc.setTextColor(...INK)
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(22)
  doc.text(data.fullName.trim() || 'Your Name', margin, y + 18)
  y += 28

  if (data.title.trim()) {
    doc.setTextColor(...ACCENT)
    doc.setFont('helvetica', 'normal')
    doc.setFontSize(11.5)
    doc.text(data.title.trim(), margin, y)
    y += 16
  }

  const contact = [data.email, data.phone, data.location, data.website, data.linkedin]
    .map((s) => s.trim())
    .filter(Boolean)
    .join('   ·   ')
  if (contact) {
    doc.setTextColor(...MUTED)
    doc.setFont('helvetica', 'normal')
    doc.setFontSize(9)
    const lines = wrap(contact, contentW)
    for (const line of lines) {
      ensure(12)
      doc.text(line, margin, y)
      y += 12
    }
  }

  y += 4
  ensure(6)
  doc.setDrawColor(...RULE)
  doc.setLineWidth(1)
  doc.line(margin, y, pageW - margin, y)
  y += 4

  const section = (title: string) => {
    ensure(34)
    y += 14
    doc.setTextColor(...INK)
    doc.setFont('helvetica', 'bold')
    doc.setFontSize(10)
    doc.text(title.toUpperCase(), margin, y)
    y += 6
    doc.setDrawColor(...RULE)
    doc.setLineWidth(0.75)
    doc.line(margin, y, pageW - margin, y)
    y += 13
  }

  const paragraph = (text: string, size = 9.5) => {
    doc.setTextColor(...INK)
    doc.setFont('helvetica', 'normal')
    doc.setFontSize(size)
    for (const line of wrap(text, contentW)) {
      ensure(12.5)
      doc.text(line, margin, y)
      y += 12.5
    }
  }

  if (data.summary.trim()) {
    section('Professional summary')
    paragraph(data.summary.trim(), 9.5)
  }

  if (data.skillsText.trim()) {
    section('Skills')
    paragraph(data.skillsText.trim())
  }

  const experience = data.experience.filter((e) => e.role.trim() || e.company.trim())
  if (experience.length) {
    section('Work experience')
    experience.forEach((e, i) => {
      ensure(40)
      const role = e.role.trim() || 'Role'
      doc.setTextColor(...INK)
      doc.setFont('helvetica', 'bold')
      doc.setFontSize(10.5)
      doc.text(role, margin, y)

      const dates = [e.start.trim(), e.end.trim()].filter(Boolean).join(' – ')
      if (dates) {
        doc.setFont('helvetica', 'normal')
        doc.setFontSize(9)
        doc.setTextColor(...MUTED)
        doc.text(dates, pageW - margin, y, { align: 'right' })
      }
      y += 13

      const company = [e.company.trim(), e.location.trim()].filter(Boolean).join(' · ')
      if (company) {
        doc.setFont('helvetica', 'normal')
        doc.setFontSize(9.5)
        doc.setTextColor(...MUTED)
        ensure(12)
        doc.text(company, margin, y)
        y += 12
      }

      const bullets = bulletLines(e.details)
      if (bullets.length) {
        y += 2
        doc.setTextColor(...INK)
        doc.setFontSize(9.5)
        for (const bullet of bullets) {
          const lines = wrap(bullet, contentW - 12)
          lines.forEach((line, idx) => {
            ensure(12.5)
            if (idx === 0) {
              doc.setFillColor(...INK)
              doc.circle(margin + 2.5, y - 3, 1.4, 'F')
            }
            doc.text(line, margin + 12, y)
            y += 12.5
          })
        }
      }
      if (i < experience.length - 1) y += 8
    })
  }

  const projects = data.projects.filter((p) => p.name.trim() || p.detail.trim())
  if (projects.length) {
    section('Projects')
    projects.forEach((p, i) => {
      ensure(30)
      doc.setTextColor(...INK)
      doc.setFont('helvetica', 'bold')
      doc.setFontSize(10)
      doc.text(p.name.trim() || 'Project', margin, y)
      y += 12
      if (p.detail.trim()) paragraph(p.detail.trim(), 9.5)
      if (i < projects.length - 1) y += 6
    })
  }

  const education = data.education.filter((e) => e.degree.trim() || e.school.trim())
  if (education.length) {
    section('Education')
    education.forEach((e, i) => {
      ensure(34)
      doc.setTextColor(...INK)
      doc.setFont('helvetica', 'bold')
      doc.setFontSize(10.5)
      doc.text(e.degree.trim() || 'Degree', margin, y)
      if (e.year.trim()) {
        doc.setFont('helvetica', 'normal')
        doc.setFontSize(9)
        doc.setTextColor(...MUTED)
        doc.text(e.year.trim(), pageW - margin, y, { align: 'right' })
      }
      y += 12.5
      const school = [e.school.trim(), e.score.trim()].filter(Boolean).join(' · ')
      if (school) {
        doc.setFont('helvetica', 'normal')
        doc.setFontSize(9.5)
        doc.setTextColor(...MUTED)
        ensure(12)
        doc.text(school, margin, y)
        y += 12
      }
      if (i < education.length - 1) y += 6
    })
  }

  if (data.certifications.trim()) {
    section('Certifications & achievements')
    paragraph(data.certifications.trim())
  }

  const pages = doc.getNumberOfPages()
  for (let i = 1; i <= pages; i++) {
    doc.setPage(i)
    doc.setFont('helvetica', 'normal')
    doc.setFontSize(8)
    doc.setTextColor(150, 156, 168)
    const name = data.fullName.trim() || 'Resume'
    doc.text(`${name} — Page ${i} of ${pages}`, pageW / 2, pageH - 24, {
      align: 'center',
    })
  }

  const file = `${(data.fullName.trim() || 'resume').toLowerCase().replace(/[^a-z0-9]+/g, '-')}-resume.pdf`
  doc.save(file)
}
