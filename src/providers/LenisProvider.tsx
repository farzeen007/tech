"use client";

import { ReactLenis } from "lenis/react";
import { FC, ReactNode } from "react";

type LenisProviderProps = {
  children: ReactNode;
};

const LenisProvider: FC<LenisProviderProps> = ({ children }) => {
  return (
    <ReactLenis root options={{ lerp: 0.1, duration: 1.5 }}>
      {children}
    </ReactLenis>
  );
};

export default LenisProvider;
