import { useEffect, useState, type ReactNode } from 'react'
import { Download, FileText, Plus, Trash2, UserRound } from 'lucide-react'
import type { Profile } from '../lib/types'
import {
  blankResume,
  buildResumePdf,
  loadResume,
  saveResume,
  type ResumeData,
} from '../lib/resume'
import { Button } from './ui/button'
import { Field, Input, Textarea } from './ui/input'
import { ConfirmDialog } from './ui/dialog'
import { useToast } from '../providers/toast'

function SectionCard({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="rounded-xl border border-line bg-surface p-5">
      <h3 className="text-sm font-semibold text-ink">{title}</h3>
      <div className="mt-4">{children}</div>
    </section>
  )
}

function RemoveButton({ onClick, label }: { onClick: () => void; label: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="rounded-md p-1.5 text-muted transition-colors hover:bg-rose-500/10 hover:text-rose-500"
    >
      <Trash2 className="size-4" />
    </button>
  )
}

function PreviewSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="mt-4">
      <h3 className="border-b border-slate-200 pb-1 text-[9.5px] font-bold uppercase tracking-wider text-slate-700">
        {title}
      </h3>
      <div className="mt-1.5 text-[9.5px] leading-relaxed text-slate-600">{children}</div>
    </div>
  )
}

export function ResumeBuilder({ profile }: { profile: Profile }) {
  const { toast } = useToast()
  const [data, setData] = useState<ResumeData>(() => {
    const saved = loadResume()
    if (saved) return saved
    const base = blankResume()
    if (profile.fullName) {
      base.fullName = profile.fullName
      base.title = profile.headline
      base.skillsText = profile.skills.join(', ')
    }
    return base
  })
  const [confirmClear, setConfirmClear] = useState(false)

  useEffect(() => {
    saveResume(data)
  }, [data])

  useEffect(() => {
    if (!profile.fullName) return
    setData((d) => {
      if (d.fullName) return d
      return {
        ...d,
        fullName: profile.fullName,
        title: d.title || profile.headline,
        skillsText: d.skillsText || profile.skills.join(', '),
      }
    })
  }, [profile])

  function patch<K extends keyof ResumeData>(key: K, value: ResumeData[K]) {
    setData((d) => ({ ...d, [key]: value }))
  }

  function loadProfile() {
    setData((d) => ({
      ...d,
      fullName: profile.fullName || d.fullName,
      title: d.title || profile.headline,
      skillsText: profile.skills.length ? profile.skills.join(', ') : d.skillsText,
    }))
    toast('Profile details loaded into your resume', 'success')
  }

  async function download() {
    if (!data.fullName.trim()) {
      toast('Add your full name before downloading', 'error')
      return
    }
    if (!data.email.trim() && !data.phone.trim()) {
      toast('Add an email or phone number so recruiters can reach you', 'error')
      return
    }
    try {
      await buildResumePdf(data)
      toast('Resume PDF downloaded', 'success')
    } catch {
      toast('Could not generate the PDF. Please try again.', 'error')
    }
  }

  function clearAll() {
    setData(blankResume())
    setConfirmClear(false)
    toast('Resume builder cleared', 'success')
  }

  const contact = [data.email, data.phone, data.location, data.website, data.linkedin]
    .map((s) => s.trim())
    .filter(Boolean)
    .join(' · ')

  const experience = data.experience.filter((e) => e.role.trim() || e.company.trim())
  const education = data.education.filter((e) => e.degree.trim() || e.school.trim())
  const projects = data.projects.filter((p) => p.name.trim() || p.detail.trim())

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="flex items-center gap-2 text-lg font-semibold text-ink">
            <FileText className="size-4.5 text-accent" />
            Resume builder
          </h2>
          <p className="mt-0.5 text-sm text-muted">
            Fill in your details and export a clean, ATS-friendly PDF in one click.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Button variant="outline" size="sm" onClick={loadProfile}>
            <UserRound className="size-3.5" />
            Load profile
          </Button>
          <Button variant="ghost" size="sm" onClick={() => setConfirmClear(true)}>
            Clear
          </Button>
          <Button size="sm" onClick={download}>
            <Download className="size-3.5" />
            Download PDF
          </Button>
        </div>
      </div>

      <div className="grid items-start gap-5 xl:grid-cols-[minmax(0,1fr)_430px]">
        <div className="space-y-4">
          <SectionCard title="Personal details">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Full name" htmlFor="r-name">
                <Input
                  id="r-name"
                  value={data.fullName}
                  onChange={(e) => patch('fullName', e.target.value)}
                  placeholder="Aarav Mehta"
                />
              </Field>
              <Field label="Headline" htmlFor="r-title">
                <Input
                  id="r-title"
                  value={data.title}
                  onChange={(e) => patch('title', e.target.value)}
                  placeholder="Senior Frontend Engineer"
                />
              </Field>
              <Field label="Email" htmlFor="r-email">
                <Input
                  id="r-email"
                  type="email"
                  value={data.email}
                  onChange={(e) => patch('email', e.target.value)}
                  placeholder="aarav@example.com"
                />
              </Field>
              <Field label="Phone" htmlFor="r-phone">
                <Input
                  id="r-phone"
                  value={data.phone}
                  onChange={(e) => patch('phone', e.target.value)}
                  placeholder="+91 98xxx xxxxx"
                />
              </Field>
              <Field label="Location" htmlFor="r-location">
                <Input
                  id="r-location"
                  value={data.location}
                  onChange={(e) => patch('location', e.target.value)}
                  placeholder="Bengaluru, India"
                />
              </Field>
              <Field label="Portfolio / website" htmlFor="r-site">
                <Input
                  id="r-site"
                  value={data.website}
                  onChange={(e) => patch('website', e.target.value)}
                  placeholder="aarav.dev"
                />
              </Field>
              <Field label="LinkedIn" htmlFor="r-linkedin" className="sm:col-span-2">
                <Input
                  id="r-linkedin"
                  value={data.linkedin}
                  onChange={(e) => patch('linkedin', e.target.value)}
                  placeholder="linkedin.com/in/aaravmehta"
                />
              </Field>
            </div>
          </SectionCard>

          <SectionCard title="Professional summary">
            <Textarea
              rows={3}
              value={data.summary}
              onChange={(e) => patch('summary', e.target.value)}
              placeholder="2–3 lines about your experience, strengths and what you are looking for."
            />
          </SectionCard>

          <SectionCard title="Skills">
            <Textarea
              rows={2}
              value={data.skillsText}
              onChange={(e) => patch('skillsText', e.target.value)}
              placeholder="React, TypeScript, Node.js, Tailwind CSS, System Design"
            />
            <p className="mt-1.5 text-xs text-muted">Separate skills with commas.</p>
          </SectionCard>

          <SectionCard title="Work experience">
            <div className="space-y-4">
              {data.experience.map((exp, index) => (
                <div key={exp.id} className="rounded-lg border border-line bg-surface-2/40 p-4">
                  <div className="mb-3 flex items-center justify-between">
                    <span className="text-xs font-medium uppercase tracking-wide text-muted">
                      Experience {index + 1}
                    </span>
                    <RemoveButton
                      label="Remove experience"
                      onClick={() =>
                        patch(
                          'experience',
                          data.experience.filter((x) => x.id !== exp.id),
                        )
                      }
                    />
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <Field label="Job title">
                      <Input
                        value={exp.role}
                        onChange={(e) =>
                          patch(
                            'experience',
                            data.experience.map((x) =>
                              x.id === exp.id ? { ...x, role: e.target.value } : x,
                            ),
                          )
                        }
                        placeholder="Frontend Engineer"
                      />
                    </Field>
                    <Field label="Company">
                      <Input
                        value={exp.company}
                        onChange={(e) =>
                          patch(
                            'experience',
                            data.experience.map((x) =>
                              x.id === exp.id ? { ...x, company: e.target.value } : x,
                            ),
                          )
                        }
                        placeholder="Razorpay"
                      />
                    </Field>
                    <Field label="Location">
                      <Input
                        value={exp.location}
                        onChange={(e) =>
                          patch(
                            'experience',
                            data.experience.map((x) =>
                              x.id === exp.id ? { ...x, location: e.target.value } : x,
                            ),
                          )
                        }
                        placeholder="Bengaluru"
                      />
                    </Field>
                    <div className="grid grid-cols-2 gap-3">
                      <Field label="Start">
                        <Input
                          value={exp.start}
                          onChange={(e) =>
                            patch(
                              'experience',
                              data.experience.map((x) =>
                                x.id === exp.id ? { ...x, start: e.target.value } : x,
                              ),
                            )
                          }
                          placeholder="Jan 2022"
                        />
                      </Field>
                      <Field label="End">
                        <Input
                          value={exp.end}
                          onChange={(e) =>
                            patch(
                              'experience',
                              data.experience.map((x) =>
                                x.id === exp.id ? { ...x, end: e.target.value } : x,
                              ),
                            )
                          }
                          placeholder="Present"
                        />
                      </Field>
                    </div>
                    <Field
                      label="Achievements"
                      className="sm:col-span-2"
                      hint="One achievement per line — start with an action verb and add numbers."
                    >
                      <Textarea
                        rows={4}
                        value={exp.details}
                        onChange={(e) =>
                          patch(
                            'experience',
                            data.experience.map((x) =>
                              x.id === exp.id ? { ...x, details: e.target.value } : x,
                            ),
                          )
                        }
                        placeholder={'Built a design system used by 40+ engineers\nCut page load time by 38% with code-splitting'}
                      />
                    </Field>
                  </div>
                </div>
              ))}
              <Button
                variant="outline"
                size="sm"
                className="w-full border-dashed"
                onClick={() =>
                  patch('experience', [
                    ...data.experience,
                    {
                      id: crypto.randomUUID(),
                      role: '',
                      company: '',
                      location: '',
                      start: '',
                      end: '',
                      details: '',
                    },
                  ])
                }
              >
                <Plus className="size-3.5" />
                Add experience
              </Button>
            </div>
          </SectionCard>

          <SectionCard title="Education">
            <div className="space-y-4">
              {data.education.map((edu, index) => (
                <div key={edu.id} className="rounded-lg border border-line bg-surface-2/40 p-4">
                  <div className="mb-3 flex items-center justify-between">
                    <span className="text-xs font-medium uppercase tracking-wide text-muted">
                      Education {index + 1}
                    </span>
                    <RemoveButton
                      label="Remove education"
                      onClick={() =>
                        patch(
                          'education',
                          data.education.filter((x) => x.id !== edu.id),
                        )
                      }
                    />
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <Field label="Degree">
                      <Input
                        value={edu.degree}
                        onChange={(e) =>
                          patch(
                            'education',
                            data.education.map((x) =>
                              x.id === edu.id ? { ...x, degree: e.target.value } : x,
                            ),
                          )
                        }
                        placeholder="B.Tech, Computer Science"
                      />
                    </Field>
                    <Field label="Institution">
                      <Input
                        value={edu.school}
                        onChange={(e) =>
                          patch(
                            'education',
                            data.education.map((x) =>
                              x.id === edu.id ? { ...x, school: e.target.value } : x,
                            ),
                          )
                        }
                        placeholder="VIT Vellore"
                      />
                    </Field>
                    <Field label="Year">
                      <Input
                        value={edu.year}
                        onChange={(e) =>
                          patch(
                            'education',
                            data.education.map((x) =>
                              x.id === edu.id ? { ...x, year: e.target.value } : x,
                            ),
                          )
                        }
                        placeholder="2022"
                      />
                    </Field>
                    <Field label="CGPA / score">
                      <Input
                        value={edu.score}
                        onChange={(e) =>
                          patch(
                            'education',
                            data.education.map((x) =>
                              x.id === edu.id ? { ...x, score: e.target.value } : x,
                            ),
                          )
                        }
                        placeholder="8.6 / 10"
                      />
                    </Field>
                  </div>
                </div>
              ))}
              <Button
                variant="outline"
                size="sm"
                className="w-full border-dashed"
                onClick={() =>
                  patch('education', [
                    ...data.education,
                    { id: crypto.randomUUID(), degree: '', school: '', year: '', score: '' },
                  ])
                }
              >
                <Plus className="size-3.5" />
                Add education
              </Button>
            </div>
          </SectionCard>

          <SectionCard title="Projects">
            <div className="space-y-4">
              {data.projects.map((p) => (
                <div key={p.id} className="rounded-lg border border-line bg-surface-2/40 p-4">
                  <div className="flex items-start gap-3">
                    <div className="flex-1 space-y-3">
                      <Field label="Project name">
                        <Input
                          value={p.name}
                          onChange={(e) =>
                            patch(
                              'projects',
                              data.projects.map((x) =>
                                x.id === p.id ? { ...x, name: e.target.value } : x,
                              ),
                            )
                          }
                          placeholder="TalentFlow — hiring analytics dashboard"
                        />
                      </Field>
                      <Field label="Description">
                        <Textarea
                          rows={2}
                          value={p.detail}
                          onChange={(e) =>
                            patch(
                              'projects',
                              data.projects.map((x) =>
                                x.id === p.id ? { ...x, detail: e.target.value } : x,
                              ),
                            )
                          }
                          placeholder="Stack, impact and a link if available."
                        />
                      </Field>
                    </div>
                    <RemoveButton
                      label="Remove project"
                      onClick={() =>
                        patch(
                          'projects',
                          data.projects.filter((x) => x.id !== p.id),
                        )
                      }
                    />
                  </div>
                </div>
              ))}
              <Button
                variant="outline"
                size="sm"
                className="w-full border-dashed"
                onClick={() =>
                  patch('projects', [
                    ...data.projects,
                    { id: crypto.randomUUID(), name: '', detail: '' },
                  ])
                }
              >
                <Plus className="size-3.5" />
                Add project
              </Button>
            </div>
          </SectionCard>

          <SectionCard title="Certifications & achievements">
            <Textarea
              rows={2}
              value={data.certifications}
              onChange={(e) => patch('certifications', e.target.value)}
              placeholder="AWS Certified Developer — Associate, 2024"
            />
          </SectionCard>
        </div>

        <div className="xl:sticky xl:top-20">
          <div className="rounded-xl border border-line bg-surface p-3">
            <div className="mb-2 flex items-center justify-between px-1">
              <span className="text-xs font-medium text-muted">Live preview</span>
              <span className="text-[11px] uppercase tracking-wide text-muted">A4</span>
            </div>
            <div className="max-h-[calc(100vh-9rem)] overflow-y-auto rounded-lg border border-line bg-white shadow-sm">
              <div className="px-8 py-8 text-slate-800">
                <h2 className="text-[22px] font-bold leading-tight text-slate-900">
                  {data.fullName.trim() || 'Your Name'}
                </h2>
                {data.title.trim() && (
                  <p className="mt-0.5 text-[11.5px] font-semibold text-indigo-600">
                    {data.title}
                  </p>
                )}
                {contact && (
                  <p className="mt-1.5 text-[9px] leading-relaxed text-slate-500">{contact}</p>
                )}
                <div className="mt-3 border-b border-slate-200" />

                {data.summary.trim() && (
                  <PreviewSection title="Professional summary">
                    <p className="whitespace-pre-line">{data.summary}</p>
                  </PreviewSection>
                )}
                {data.skillsText.trim() && (
                  <PreviewSection title="Skills">
                    <p>{data.skillsText}</p>
                  </PreviewSection>
                )}
                {experience.length > 0 && (
                  <PreviewSection title="Work experience">
                    <div className="space-y-3">
                      {experience.map((e) => (
                        <div key={e.id}>
                          <div className="flex items-baseline justify-between gap-2">
                            <p className="font-bold text-slate-800">{e.role}</p>
                            <p className="shrink-0 text-[9px] text-slate-500">
                              {[e.start, e.end].filter(Boolean).join(' – ')}
                            </p>
                          </div>
                          <p className="italic text-slate-500">
                            {[e.company, e.location].filter(Boolean).join(' · ')}
                          </p>
                          {e.details.trim() && (
                            <ul className="mt-1 list-disc space-y-0.5 pl-4">
                              {e.details
                                .split('\n')
                                .map((l) => l.trim())
                                .filter(Boolean)
                                .map((l, i) => (
                                  <li key={i}>{l}</li>
                                ))}
                            </ul>
                          )}
                        </div>
                      ))}
                    </div>
                  </PreviewSection>
                )}
                {projects.length > 0 && (
                  <PreviewSection title="Projects">
                    <div className="space-y-2">
                      {projects.map((p) => (
                        <div key={p.id}>
                          <p className="font-bold text-slate-800">{p.name}</p>
                          {p.detail && <p>{p.detail}</p>}
                        </div>
                      ))}
                    </div>
                  </PreviewSection>
                )}
                {education.length > 0 && (
                  <PreviewSection title="Education">
                    <div className="space-y-2">
                      {education.map((e) => (
                        <div key={e.id} className="flex items-baseline justify-between gap-2">
                          <div>
                            <p className="font-bold text-slate-800">{e.degree}</p>
                            <p className="italic text-slate-500">
                              {[e.school, e.score].filter(Boolean).join(' · ')}
                            </p>
                          </div>
                          <p className="shrink-0 text-[9px] text-slate-500">{e.year}</p>
                        </div>
                      ))}
                    </div>
                  </PreviewSection>
                )}
                {data.certifications.trim() && (
                  <PreviewSection title="Certifications & achievements">
                    <p className="whitespace-pre-line">{data.certifications}</p>
                  </PreviewSection>
                )}
              </div>
            </div>
            <Button className="mt-3 w-full" onClick={download}>
              <Download className="size-4" />
              Download PDF resume
            </Button>
          </div>
        </div>
      </div>

      <ConfirmDialog
        open={confirmClear}
        title="Clear the resume builder?"
        description="All resume details you have entered will be removed from this browser."
        confirmLabel="Clear resume"
        danger
        onConfirm={clearAll}
        onClose={() => setConfirmClear(false)}
      />
    </div>
  )
}
