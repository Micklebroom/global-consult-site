import type { Metadata } from "next";
import Script from "next/script";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://kantora.eu"),
  title: "Global Consulting",
  description: "Business registration, accounting and tax consulting in Bulgaria and EU.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="bg">
      <head>
        <link rel="stylesheet" href="/chatbot/chatbot.css" />
      </head>
      <body className="antialiased">
        {children}
        <Script src="/chatbot/chatbot-config.js" strategy="afterInteractive" />
        <Script src="/chatbot/chatbot-i18n.js" strategy="afterInteractive" />
        <Script src="/chatbot/mock-api.js" strategy="afterInteractive" />
        <Script src="/chatbot/chatbot.js" strategy="afterInteractive" />
        <Script id="gc-chatbot-init" strategy="afterInteractive">
          {`(function initGCChatbot(){
              function boot(){
                if (window.GlobalConsultChatbot && typeof window.GlobalConsultChatbot.init === 'function') {
                  window.GlobalConsultChatbot.init();
                  return true;
                }
                return false;
              }

              if (!boot()) {
                var tries = 0;
                var timer = setInterval(function(){
                  tries += 1;
                  if (boot() || tries > 20) {
                    clearInterval(timer);
                  }
                }, 150);
              }
            })();`}
        </Script>
      </body>
    </html>
  );
}
