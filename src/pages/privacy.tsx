import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { PublicShell } from '../components/layout/public-shell'

const UPDATED = 'December 19, 2026'
const CONTACT = 'https://github.com/Akberhussain01/careersync/issues'

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-8">
      <h2 className="text-lg font-semibold tracking-tight text-ink">{title}</h2>
      <div className="mt-2 space-y-3 text-sm leading-relaxed text-muted">{children}</div>
    </section>
  )
}

export default function PrivacyPage() {
  return (
    <PublicShell>
      <p className="text-xs font-semibold uppercase tracking-wider text-indigo-500">Legal</p>
      <h1 className="mt-1 text-3xl font-bold tracking-tight text-ink">Privacy Policy</h1>
      <p className="mt-2 text-xs text-muted">Last updated: {UPDATED}</p>

      <p className="mt-6 text-sm leading-relaxed text-muted">
        CareerSync (&ldquo;we&rdquo;, &ldquo;us&rdquo;, &ldquo;the Service&rdquo;) is a free job-search
        workspace available at{' '}
        <a
          href="https://careersync-six.vercel.app"
          className="font-medium text-indigo-500 hover:underline"
        >
          careersync-six.vercel.app
        </a>
        . This policy explains what information the Service handles, how it is stored and the choices
        you have. We designed CareerSync so that most of your data never leaves your device.
      </p>

      <Section title="1. Information stored on your device">
        <p>
          By default the Service runs entirely in your browser. When you create an account, your
          name, email address and a salted SHA-256 hash of your password are stored in your
          browser&apos;s local storage — we never see your plain-text password. Your job applications,
          profile, resume text and preferences are also stored in local storage on your device.
        </p>
        <p>
          We do not operate a server that collects or receives this information in the default
          configuration. You can delete it at any time by clearing site data for this domain in your
          browser settings, or by using the clear-data option in Settings. Note that data stored in
          your browser is not encrypted at rest and is accessible to anyone who uses your device and
          browser profile — avoid storing sensitive information such as government ID numbers.
        </p>
      </Section>

      <Section title="2. Optional AI features (OpenAI)">
        <p>
          If you choose to enter an OpenAI API key in Settings, the key is saved only in your
          browser&apos;s local storage and is sent directly from your browser to OpenAI&apos;s API
          when you use AI features (job-description analysis, answer grading or resume suggestions).
          The text you submit for those features is sent to OpenAI for processing under OpenAI&apos;s
          own privacy policy and terms. If you do not provide a key, these features run offline using
          built-in rules and no data is sent to OpenAI. We never receive your key.
        </p>
      </Section>

      <Section title="3. Optional cloud sync (Supabase)">
        <p>
          If the operator of a CareerSync deployment configures Supabase, authentication and
          workspace data are stored in that Supabase project instead of local storage so your
          pipeline can sync across devices. In that configuration Supabase processes account
          details and application data on behalf of the operator under Supabase&apos;s privacy
          policy. The public deployment described in this policy does not require an account on our
          servers and uses local storage by default.
        </p>
      </Section>

      <Section title="4. Advertising and cookies">
        <p>
          The Service is supported by advertising served by Google AdSense. Third-party vendors,
          including Google, use cookies to serve ads based on your prior visits to this website or
          other websites. Google&apos;s use of advertising cookies enables it and its partners to
          serve ads to you based on your visit to this site and/or other sites on the Internet.
        </p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            You can opt out of personalised advertising by visiting{' '}
            <a
              href="https://www.google.com/settings/ads"
              className="font-medium text-indigo-500 hover:underline"
            >
              Google Ads Settings
            </a>
            .
          </li>
          <li>
            You can opt out of some third-party vendors&apos; use of cookies for personalised
            advertising at{' '}
            <a
              href="https://www.aboutads.info"
              className="font-medium text-indigo-500 hover:underline"
            >
              aboutads.info
            </a>
            .
          </li>
          <li>
            Learn more about how Google uses information from sites that use its services at{' '}
            <a
              href="https://policies.google.com/technologies/ads"
              className="font-medium text-indigo-500 hover:underline"
            >
              policies.google.com/technologies/ads
            </a>
            .
          </li>
        </ul>
        <p>
          Google and its partners may also use cookies or web beacons to measure ad performance. We
          do not sell your personal information. If you are in the EEA, UK or Switzerland, Google
          may request consent for advertising cookies through its consent message.
        </p>
      </Section>

      <Section title="5. Server logs and hosting">
        <p>
          The Service is hosted on Vercel. Like most hosting providers, Vercel automatically
          receives standard technical information when you visit the site (such as IP address,
          browser type, requested page and timestamps) to deliver content and protect the service.
          This information is processed under Vercel&apos;s privacy policy.
        </p>
      </Section>

      <Section title="6. Children&apos;s privacy">
        <p>
          The Service is intended for job seekers and is not directed to children under 13 (or the
          minimum age required in your jurisdiction). We do not knowingly collect personal
          information from children.
        </p>
      </Section>

      <Section title="7. Changes to this policy">
        <p>
          We may update this policy as the Service evolves. Changes will be posted on this page with
          a revised &ldquo;last updated&rdquo; date. Continued use of the Service after an update
          means you accept the revised policy.
        </p>
      </Section>

      <Section title="8. Contact">
        <p>
          Questions about this policy? Open an issue at{' '}
          <a href={CONTACT} className="font-medium text-indigo-500 hover:underline">
            github.com/Akberhussain01/careersync/issues
          </a>{' '}
          or use the links in the site footer.
        </p>
      </Section>

      <p className="mt-10 text-xs text-muted">
        See also our{' '}
        <Link to="/terms" className="font-medium text-indigo-500 hover:underline">
          Terms of Service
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
