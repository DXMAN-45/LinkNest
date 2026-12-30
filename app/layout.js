import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "LinkNest - all your links in one place",
  description: "LinkNest is a free and open-source link-in-bio platform that allows you to create a personalized landing page for all your links. With LinkNest, you can easily share your social media profiles, websites, and other important links with your audience in one convenient location.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full bg-navy text-text`}
    >
      <body className="min-h-full flex flex-col">
        {children}
        </body>
    </html>
  );
}
