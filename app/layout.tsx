import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Interview Prep Generator — Role-Specific Questions from Job Descriptions',
  description: 'Generate tailored technical and behavioral interview questions with scoring rubrics from any job description. Built for hiring managers, recruiters, and HR teams.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="3e338cf0-ae33-4a48-bfa7-21b4d64f1028"></script>
      </head>
      <body>{children}</body>
    </html>
  )
}
