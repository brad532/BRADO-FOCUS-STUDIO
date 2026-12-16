import "./globals.css";

export const metadata = {
  title: "BRADO STREAMS | Broadcast once. Reach every audience.",
  description: "A creator-first multistreaming platform powered by Brado Focus Studio.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
