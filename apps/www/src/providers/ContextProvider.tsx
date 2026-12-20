import { AppProvider } from "@/contexts/useAppContext";

import type { FC, PropsWithChildren } from "react";

export const ContextProvider: FC<PropsWithChildren> = ({ children }) => {
  return <AppProvider>{children}</AppProvider>;
};
