import React from 'react';
import contributors from '@/data/contributors.json';
import { Metadata } from 'next';
import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import { SITE_NAME, SITE_URL, pageAlternates } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Contributors',
  description:
    'Community contributors who transcribed and corrected Deadlock voice lines for Voice Line Viewer.',
  alternates: pageAlternates('/contributors', '/contributors.md'),
  openGraph: {
    title: `Contributors | ${SITE_NAME}`,
    description:
      'Community contributors who transcribed and corrected Deadlock voice lines for Voice Line Viewer.',
    url: `${SITE_URL}/contributors`,
    type: 'website',
  },
};

export default function ContributorsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-900 text-white" style={{ backgroundColor: 'var(--bg-page)' }}>
      <header className="bg-gray-800 shadow-md" style={{ backgroundColor: 'var(--bg-header)' }}>
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <Link href="/" className="text-2xl font-bold text-blue-400 leading-none">
            Voice Line Viewer
          </Link>
          <nav aria-label="Primary" className="flex space-x-6">
            <Link href="/contributors" className="text-white font-medium transition-colors">
              Contributors
            </Link>
            <Link href="/blog" className="text-gray-300 hover:text-white font-medium transition-colors">
              Blog
            </Link>
          </nav>
        </div>
      </header>

      <main className="flex-grow container mx-auto px-4 py-12 max-w-4xl">
        <JsonLd
          data={{
            '@context': 'https://schema.org',
            '@type': 'CollectionPage',
            name: `${SITE_NAME} Contributors`,
            description:
              'Community contributors who transcribed and corrected Deadlock voice lines for Voice Line Viewer.',
            url: `${SITE_URL}/contributors`,
            isPartOf: { '@id': `${SITE_URL}/#website` },
          }}
        />
        <h1 className="mb-4 text-2xl font-bold text-white sm:text-3xl">Contributors</h1>
        <div className="overflow-hidden rounded-lg border border-gray-700 bg-gray-800">
          <table className="w-full table-fixed border-collapse text-left">
            <colgroup><col /><col className="w-28 sm:w-48" /></colgroup>
            <thead className="border-b border-gray-700 bg-gray-900/40 text-sm text-gray-300">
              <tr>
                <th scope="col" className="px-3 py-3 font-semibold sm:px-5">Contributor</th>
                <th scope="col" className="px-3 py-3 text-right font-semibold sm:px-5">Transcript contributions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-700">
              {contributors.map(({ name, details, portrait, creditCount }, index) => (
                <tr key={index}>
                  <th scope="row" className="px-3 py-3 align-top font-normal sm:px-5 sm:py-4">
                    <div className="flex items-start gap-3 sm:gap-4">
                      <div className="grid size-10 shrink-0 place-items-center overflow-hidden rounded-full bg-gray-700 text-sm font-semibold text-gray-200 sm:size-12" aria-hidden="true">
                        {portrait
                          // eslint-disable-next-line @next/next/no-img-element
                          ? <img src={portrait} alt="" width={48} height={48} loading="lazy" className="size-full object-cover" />
                          : Array.from(name).slice(0, 2).join('').toUpperCase()}
                      </div>
                      <div className="min-w-0 space-y-0.5 [overflow-wrap:anywhere]">
                        <div className="font-semibold text-white">{name}</div>
                        {details.map((line, i) => (
                          <div key={i} className="whitespace-pre-line text-sm text-gray-400">{line}</div>
                        ))}
                      </div>
                    </div>
                  </th>
                  <td className="px-3 py-3 text-right font-semibold tabular-nums text-gray-100 sm:px-5 sm:py-4">
                    {creditCount.toLocaleString('en-US')}
                  </td>
                </tr>
              ))}
              {!contributors.length && (
                <tr><td colSpan={2} className="px-5 py-6 text-gray-400">No transcript contributions to show yet.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </main>

      <footer className="bg-gray-800 py-6 mt-12" style={{ backgroundColor: 'var(--bg-footer)' }}>
        <div className="container mx-auto px-4">
          <div className="text-center text-gray-400 space-y-3">
            <p className="text-sm">
              Created by <a href="https://mcallbos.co" className="text-blue-400 hover:text-blue-300 transition-colors" target="_blank" rel="noopener noreferrer">Mcall</a>
            </p>
            <p className="pt-2">
              <a href="https://ko-fi.com/mcallbosco" className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg inline-flex items-center" target="_blank" rel="noopener noreferrer">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20 3H4v10c0 2.21 1.79 4 4 4h6c2.21 0 4-1.79 4-4v-3h2c1.11 0 2-.89 2-2V5c0-1.11-.89-2-2-2zm0 5h-2V5h2v3zM4 19h16v2H4z" />
                </svg>
                Buy me a coffee
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}