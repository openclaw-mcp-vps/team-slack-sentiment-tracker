import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SlackMood – Track Team Morale Through Slack Sentiment",
  description: "Analyze Slack messages to detect team sentiment trends and alert managers to potential morale issues before they escalate."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="f32b5cff-1e69-4e3b-b240-73b35ad42039"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">
        {children}
      </body>
    </html>
  );
}
