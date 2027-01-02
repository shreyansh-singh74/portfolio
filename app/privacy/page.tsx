import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy — CodeBhadra Desktop",
  robots: { index: false, follow: false },
};

export default function Privacy() {
  return (
    <main className="mx-auto max-w-2xl px-6 py-16 space-y-6">
      <h1 className="text-3xl font-semibold">Privacy Policy — CodeBhadra Desktop</h1>
      <p className="text-sm opacity-75">
        <strong>Last updated:</strong> January 2, 2027
      </p>
      <p>
        CodeBhadra Desktop (<code>codebhadra desktop</code>) is a private,
        personal-use desktop tool built by Shreyansh Singh solely to view
        analytics and manage the <code>@CodeBhadra</code> YouTube channel.
      </p>

      <section className="space-y-2">
        <h2 className="text-xl font-medium">What Data Is Accessed</h2>
        <p>
          With explicit Google OAuth consent, the tool accesses YouTube Data API
          and YouTube Analytics API data (channel metadata, videos, playlists,
          comments, captions, and analytics/reporting data) for the authorized
          channel only.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-medium">How Data Is Stored and Used</h2>
        <ul className="list-disc pl-6 space-y-1">
          <li>OAuth credentials and tokens are stored locally on the owner&apos;s computer only.</li>
          <li>Data is used exclusively to inspect channel performance, draft/update metadata, and support content planning for <code>@CodeBhadra</code>.</li>
          <li>No Google or YouTube user data is sold, rented, shared with third parties, or used for advertising.</li>
          <li>This app&apos;s use and transfer of information received from Google APIs adheres to the Google API Services User Data Policy, including the Limited Use requirements.</li>
        </ul>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-medium">Revoking Access &amp; Data Deletion</h2>
        <p>
          You can revoke this app&apos;s access at any time at{" "}
          <a
            href="https://myaccount.google.com/permissions"
            className="underline"
          >
            myaccount.google.com/permissions
          </a>{" "}
          and delete local token files from the device.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-medium">Contact</h2>
        <p>
          Questions about this policy:{" "}
          <a href="mailto:sriyanshdon2005@gmail.com" className="underline">
            sriyanshdon2005@gmail.com
          </a>
        </p>
      </section>
    </main>
  );
}
