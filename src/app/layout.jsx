import "@fontsource-variable/bricolage-grotesque";
import "@fontsource-variable/instrument-sans";
import "@fontsource-variable/jetbrains-mono";
import "./tailwind-entry.css";
import "./globals.css";
import Loader from "@/components/layout/Loader";
import Effects from "@/components/layout/Effects";
import Flow3D from "@/components/three/Flow3D";
import More from "@/components/layout/More";
import Footer from "@/components/layout/Footer";
import Palette from "@/components/layout/Palette";
import Navbar from "@/components/layout/Navbar";
import ThemeProvider from "@/components/ui/ThemeProvider";


export const metadata = { title: "Muhammad Selim Idris | Data engineering and AI", description: "Data engineering, analytics, business intelligence and AI projects by Muhammad Selim Idris." };

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="dark" data-scroll-behavior="smooth">
      <body>
        <ThemeProvider>
          
          <div className="aurora" aria-hidden="true" />
          <Loader />
          <Effects />
          <Flow3D />
          <Navbar />
          <Palette />
          <main>{children}<More /></main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
