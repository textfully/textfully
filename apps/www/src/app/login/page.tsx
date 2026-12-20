"use client";

import { Footer } from "@/components/landing/footer";
import { NavBar } from "@/components/landing/nav-bar";
import { PhoneNotifications } from "@/components/landing/phone-notifications";
import { motion as m } from "framer-motion";

const links = [
  { name: "View on GitHub", href: "https://github.com/textfully" },
  { name: "Contact Us", href: "mailto:team@gtfol.dev" },
];

const fadeIn = (delay: number) => ({
  initial: { opacity: 0, y: 20, filter: "blur(4px)" },
  animate: { opacity: 1, y: 0, filter: "blur(0px)" },
  transition: { duration: 0.7, delay },
});

export default function HomePage() {
  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      <NavBar isFixed={true} />
      <div className="min-h-[calc(100vh-7.5rem)] max-w-3xl mx-auto flex items-center px-6 lg:px-4 pb-16">
        <m.div className="w-full text-center" {...fadeIn(0)}>
          <div
            style={{
              WebkitMaskImage:
                "linear-gradient(to bottom, black 80%, transparent 100%)",
            }}
            className="w-52 h-52 mx-auto overflow-hidden relative ring-2"
          >
            <PhoneNotifications />
          </div>
          <m.h1
            className="text-4xl sm:text-5xl font-[550] text-balance font-general"
            {...fadeIn(0.15)}
          >
            Textfully has shut down
          </m.h1>
          <m.p
            className="text-sm sm:text-base text-zinc-400 mt-6 max-w-lg mx-auto"
            {...fadeIn(0.25)}
          >
            We&apos;re no longer sending messages or accepting new accounts.
            Thank you to everyone who built with us.
          </m.p>
          <m.div
            className="flex justify-center gap-x-4 message-list mt-10"
            {...fadeIn(0.4)}
          >
            {links.map((link, index) => (
              <a
                key={link.name}
                href={link.href}
                className={`px-4 py-2.5 small shared rounded-full !text-white font-medium text-sm leading-none ${
                  index === 0 ? "bg-white received" : "sent"
                }`}
              >
                <p>{link.name}</p>
              </a>
            ))}
          </m.div>
        </m.div>
      </div>
      <Footer />
    </div>
  );
}
