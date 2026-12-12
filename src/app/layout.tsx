import type { Metadata } from "next";
import { Space_Grotesk, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://mohamedabdulla.vercel.app"),
  title: {
    default: "Mohamed Abdulla | Full-Stack Engineer: Web, Mobile & Cloud",
    template: "%s | Mohamed Abdulla",
  },
  description:
    "Full-stack engineer building web apps, Flutter mobile apps and secure cloud infrastructure. 4 years of remote work with an Australian company. Open to full-time remote roles and select projects. Book a 15-minute call.",
  icons: {
    icon: "/assets/abd-desk-3d.jpg",
    shortcut: "/assets/abd-desk-3d.jpg",
    apple: "/assets/abd-desk-3d.jpg",
  },
  keywords: [
    "Mohamed Abdulla",
    "Full Stack Software Engineer",
    "Product Reliability Engineer",
    "Forward Deployed Engineer",
    "Remote Software Engineer",
    "TypeScript",
    "Python",
    "FastAPI",
    "NestJS",
    "Next.js",
    "Flutter",
    "Terraform",
    "AWS",
    "Oracle Cloud Infrastructure",
    "Kafka",
    "Keycloak",
    "Kong Gateway",
    "ELK Stack",
    "Uptime Kuma",
    "AI-Native Engineering",
  ],
  authors: [{ name: "Mohamed Abdulla", url: "https://github.com/Mohamed-Abdulla" }],
  creator: "Mohamed Abdulla",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Mohamed Abdulla | Full-Stack Engineer: Web, Mobile & Cloud",
    description:
      "Full-stack engineer building web apps, Flutter mobile apps and secure cloud infrastructure. 4 years of remote work with an Australian company. Open to full-time remote roles and select projects. Book a 15-minute call.",
    url: "https://mohamedabdulla.vercel.app",
    siteName: "Mohamed Abdulla Portfolio",
    images: [
      {
        url: "/assets/abd-desk-3d.jpg",
        width: 1024,
        height: 1024,
        alt: "Mohamed Abdulla, full-stack and cloud engineer",
      },
    ],
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mohamed Abdulla | Full-Stack Engineer: Web, Mobile & Cloud",
    description:
      "Full-stack engineer building web apps, Flutter mobile apps and secure cloud infrastructure. 4 years of remote work with an Australian company. Open to full-time remote roles and select projects. Book a 15-minute call.",
    images: ["/assets/abd-desk-3d.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      data-scroll-behavior="smooth"
      className={`${spaceGrotesk.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable} scroll-smooth`}
    >
      <body
        suppressHydrationWarning
        className="bg-background text-foreground min-h-screen flex flex-col font-sans select-none antialiased"
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Mohamed Abdulla",
              jobTitle: "Full Stack Software Engineer",
              url: "https://mohamedabdulla.vercel.app",
              sameAs: [
                "https://github.com/Mohamed-Abdulla",
                "https://www.linkedin.com/in/mohamed-abdulla-a4084922a/",
                "https://mohamed786.hashnode.dev/",
              ],
              knowsAbout: [
                "TypeScript",
                "Python",
                "FastAPI",
                "NestJS",
                "Next.js",
                "Flutter",
                "Terraform",
                "AWS",
                "Oracle Cloud Infrastructure",
                "Apache Kafka",
                "Keycloak",
                "Kong API Gateway",
                "ELK Stack",
              ],
            }),
          }}
        />
        {children}
      </body>
    </html>
  );
}
