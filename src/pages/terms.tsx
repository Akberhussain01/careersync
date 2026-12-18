import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { PublicShell } from '../components/layout/public-shell'

const UPDATED = 'December 19, 2026'
const CONTACT_EMAIL = 'akberhussain040@gmail.com'

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-8">
      <h2 className="text-lg font-semibold tracking-tight text-ink">{title}</h2>
      <div className="mt-2 space-y-3 text-sm leading-relaxed text-muted">{children}</div>
    </section>
  )
}

export default function TermsPage() {
  return (
    <PublicShell>
      <p className="text-xs font-semibold uppercase tracking-wider text-indigo-500">Legal</p>
      <h1 className="mt-1 text-3xl font-bold tracking-tight text-ink">Terms of Service</h1>
      <p className="mt-2 text-xs text-muted">Last updated: {UPDATED}</p>

      <p className="mt-6 text-sm leading-relaxed text-muted">
        By accessing or using CareerSync (the &ldquo;Service&rdquo;) you agree to these Terms of
        Service. If you do not agree, please do not use the Service.
      </p>

      <Section title="1. What CareerSync is">
        <p>
          CareerSync is a free tool for organising a job search: an application tracker, a pipeline
          dashboard, a resume builder, job-description analysis and a virtual AI mock interview with
          answer scoring. The Service is provided for general career-preparation purposes only.
        </p>
      </Section>

      <Section title="2. No guarantees">
        <p>
          CareerSync does not guarantee interviews, job offers, accuracy of AI-generated analysis,
          scores or suggestions, or that resumes generated with the tool will pass any particular
          applicant tracking system. AI feedback is advisory and may be incomplete or wrong — always
          use your own judgement. Nothing on the Service is legal, immigration or professional
          career advice.
        </p>
      </Section>

      <Section title="3. Your account and data">
        <p>
          In the default configuration your account and workspace data are stored in your browser.
          You are responsible for keeping your device and browser secure and for remembering your
          password — there is no email-based password reset for local-only accounts, and clearing
          browser storage deletes your local data permanently. Do not share your account or use
          another person&apos;s account without permission.
        </p>
      </Section>

      <Section title="4. Acceptable use">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>Do not use the Service for unlawful purposes or to harass, defraud or misrepresent yourself.</li>
          <li>Do not submit sensitive data such as passwords, bank details or government ID numbers into free-text fields.</li>
          <li>Do not attempt to disrupt, overload or reverse-engineer the Service or bypass its security.</li>
          <li>Do not resell the Service or remove attribution where required by law.</li>
        </ul>
      </Section>

      <Section title="5. Third-party services and advertising">
        <p>
          The Service may use third-party services such as Google AdSense for advertising, Vercel
          for hosting and, if you provide a key, OpenAI for AI features. Their use of information is
          governed by their own terms and privacy policies as described in our Privacy Policy. We
          are not responsible for the content of third-party websites or advertisements.
        </p>
      </Section>

      <Section title="6. Limitation of liability">
        <p>
          To the maximum extent permitted by law, the Service is provided &ldquo;as is&rdquo; and
          &ldquo;as available&rdquo; without warranties of any kind. We are not liable for any
          indirect, incidental or consequential loss, including lost data, lost opportunities or
          decisions made based on the Service&apos;s output.
        </p>
      </Section>

      <Section title="7. Changes and termination">
        <p>
          We may modify, suspend or discontinue the Service, in whole or in part, at any time. These
          Terms may be updated from time to time; the revised version will be posted on this page.
        </p>
      </Section>

      <Section title="8. Contact">
        <p>
          Questions about these Terms? Email us at{' '}
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="font-medium text-indigo-500 hover:underline"
          >
            {CONTACT_EMAIL}
          </a>
          .
        </p>
      </Section>

      <p className="mt-10 text-xs text-muted">
        See also our{' '}
        <Link to="/privacy" className="font-medium text-indigo-500 hover:underline">
          Privacy Policy
        </Link>{' '}
        and{' '}
        <Link to="/guides" className="font-medium text-indigo-500 hover:underline">
          career guides
        </Link>
        .
      </p>
    </PublicShell>
  )
}
