"use client";

import React from 'react';
import clsx from 'clsx';
import { TABS, useTabsState } from '../shared/utils';
import './DeelTabs.css';

const DeelTabs: React.FC = () => {
  const {
    activeTab,
    setActiveTab,
    containerRef,
    activeTabElementRef,
    tabRefs,
    handleKeyDown,
  } = useTabsState();

  const tabIndicatorRef = React.useRef<HTMLSpanElement | null>(null);

  React.useLayoutEffect(() => {
    const container = containerRef.current;
    const tabIndicator = tabIndicatorRef.current;

    if (container && tabIndicator) {
      const updateIndicator = () => {
        const activeTabElement = activeTabElementRef.current;

        if (activeTabElement) {
          const containerRect = container.getBoundingClientRect();
          const activeTabRect = activeTabElement.getBoundingClientRect();

          const leftPosition = activeTabRect.left - containerRect.left;
          const leftPercent = (leftPosition / container.offsetWidth) * 100;
          const widthPercent = (activeTabElement.offsetWidth / container.offsetWidth) * 100;

          tabIndicator.style.left = `${leftPercent}%`;
          tabIndicator.style.width = `${widthPercent}%`;
        }
      };

      requestAnimationFrame(updateIndicator);
    }
  }, [activeTab, activeTabElementRef, containerRef]);

  return (
    <div className={'wrapper-container'}>
      <div className={'wrapper'} ref={containerRef}>
        <ul className={'list relative'} role={'tablist'} aria-label={'service categories'}>
          {TABS.map(tab => (
            <li key={tab.id} className={'z-20'}>
              <button
                data-tab={tab.id}
                ref={(el) => {
                  tabRefs.current[tab.name] = el;
                  if (activeTab === tab.name) {
                    activeTabElementRef.current = el;
                  }
                }}
                role={'tab'}
                className={clsx('button text-[#1b1b1b]', {
                  ['text-white']: activeTab === tab.name,
                })}
                id={tab.id}
                aria-selected={activeTab === tab.name}
                tabIndex={activeTab === tab.name ? 0 : -1}
                onClick={() => setActiveTab(tab.name)}
                onKeyDown={handleKeyDown}
              >
                {tab.name}
              </button>
            </li>
          ))}
          <span className="tab-indicator" ref={tabIndicatorRef} />
        </ul>
      </div>
    </div>
  );
};

export default DeelTabs;

