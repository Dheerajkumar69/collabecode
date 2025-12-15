import type { Metadata } from "next";
import "@/styles/globals.css";

export const metadata: Metadata = {
  title: "CollabCode - Code Together. Run Instantly. Collaborate Without Limits.",
  description: "A single workspace to write, run, communicate, manage, and document software — in real time. The next-generation collaborative development platform for modern teams.",
  keywords: ["collaborative coding", "real-time IDE", "code execution", "team collaboration", "online IDE"],
  authors: [{ name: "CollabCode" }],
  openGraph: {
    title: "CollabCode - Collaborative Development Platform",
    description: "Write code together, run it instantly, and collaborate without limits.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
