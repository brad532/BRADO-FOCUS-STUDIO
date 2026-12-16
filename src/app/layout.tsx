import "./globals.css";
export const metadata = { title: "Brado Multistream Studio", description: "Broadcast once. Reach every audience." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
