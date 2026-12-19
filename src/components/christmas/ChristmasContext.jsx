"use client";

import React, { createContext, useContext } from "react";

const ChristmasContext = createContext(false);

export function ChristmasProvider({ enabled = false, children }) {
  return (
    <ChristmasContext.Provider value={Boolean(enabled)}>
      {children}
    </ChristmasContext.Provider>
  );
}

export function useChristmas() {
  return useContext(ChristmasContext);
}
