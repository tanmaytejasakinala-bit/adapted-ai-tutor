import "./globals.css";

export const metadata = {
  title: "AdaptEd — Your personal AI tutor on WhatsApp",
  description:
    "AdaptEd turns WhatsApp into a personalized, voice-first AI tutor that adapts every lesson to the learner's level and gives teachers a real-time map of class learning gaps.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
