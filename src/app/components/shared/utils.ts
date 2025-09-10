export const TABS = [
  {
    id: 'global-hiring',
    name: 'Global Hiring',
  },
  {
    id: 'global-payroll',
    name: 'Global Payroll',
  },
  {
    id: 'compliance',
    name: 'Compliance',
  },
  {
    id: 'employee-relocation',
    name: 'Employee Relocation',
  },
  {
    id: 'mergers-acquisitions',
    name: 'Mergers/Acquisitions',
  },
];

// Hooks and keyboard handlers omitted here as in the source; they are provided via useTabsState below

import React, { KeyboardEvent, useCallback, useRef, useState } from 'react';

export const useTabsState = () => {
  const [activeTab, setActiveTab] = useState(TABS[0].name);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const activeTabElementRef = useRef<HTMLButtonElement | null>(null);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const handleKeyDown = useCallback(
    (event: KeyboardEvent<HTMLButtonElement>) => {
      const currentIndex = TABS.findIndex(tab => tab.name === activeTab);
      let newIndex: number | undefined;

      switch (event.key) {
        case 'ArrowRight':
          event.preventDefault();
          newIndex = (currentIndex + 1) % TABS.length;
          break;
        case 'ArrowLeft':
          event.preventDefault();
          newIndex = currentIndex === 0 ? TABS.length - 1 : currentIndex - 1;
          break;
        default:
          return;
      }

      const newTab = TABS[newIndex].name;
      setActiveTab(newTab);
      tabRefs.current[newTab]?.focus();
    },
    [activeTab]
  );

  return {
    activeTab,
    setActiveTab,
    containerRef,
    activeTabElementRef,
    tabRefs,
    handleKeyDown,
  };
};

