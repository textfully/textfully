"use client";

import Link from "next/link";
import { motion as m } from "framer-motion";
import clsx from "clsx";
import Logo from "@/assets/logo";
import { useAppContext } from "@/contexts/useAppContext";

interface NavBarProps {
  shouldAnimate?: boolean;
  isFixed?: boolean;
}

export const NavBar = ({
  shouldAnimate = true,
  isFixed = false,
}: NavBarProps) => {
  const { shouldLoadAnimation } = useAppContext();

  return (
    <>
      <m.nav
        initial={
          shouldAnimate && shouldLoadAnimation ? { opacity: 0, y: -20 } : false
        }
        animate={
          shouldAnimate && shouldLoadAnimation ? { opacity: 1, y: 0 } : false
        }
        transition={{ duration: 0.2 }}
        className={clsx(
          "flex items-center justify-between p-4 px-6",
          isFixed && "fixed top-0 left-0 right-0 z-30 bg-zinc-950"
        )}
      >
        <Link href="/">
          <div className="flex gap-x-2 items-center">
            <div className="w-5 h-5 text-primary">
              <Logo />
            </div>
            <p className="text-base font-semibold text-white font-general">
              Textfully
            </p>
          </div>
        </Link>
      </m.nav>
      {isFixed && <div className="h-14" />}
    </>
  );
};
