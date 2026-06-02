import "./globals.css";
import logo from "@/app/assets/images/logo.png";

export const metadata = {
  title: "OMS Monitoring Dashboard",
  description: "Dashboard monitoring OMS dengan data dummy berbasis Next.js",
  icons: {
    icon: logo.src,
    shortcut: logo.src,
    apple: logo.src
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var savedTheme = localStorage.getItem('oms-theme');
                  var systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
                  var theme = savedTheme || (systemDark ? 'dark' : 'light');
                  document.documentElement.setAttribute('data-theme', theme);
                } catch (error) {
                  document.documentElement.setAttribute('data-theme', 'light');
                }
              })();
            `
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
