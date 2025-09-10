"use client";

import React from 'react';
import { TABS, useTabsState } from '../shared/utils';
import './ImprovedTabs.css';

const ImprovedTabs: React.FC = () => {
  const {
    activeTab,
    setActiveTab,
    containerRef,
    activeTabElementRef,
    tabRefs,
    handleKeyDown,
  } = useTabsState();

  React.useLayoutEffect(() => {
    const container = containerRef.current;

    if (activeTab && container) {
      const activeTabElement = activeTabElementRef.current;

      if (activeTabElement) {
        const {offsetLeft, offsetWidth} = activeTabElement;

        const containerStyles = window.getComputedStyle(container);
        const containerPaddingLeft = parseFloat(containerStyles.paddingLeft);

        const clipLeft = offsetLeft - containerPaddingLeft;
        const clipRight = offsetLeft + offsetWidth - containerPaddingLeft;

        const containerInnerWidth = container.offsetWidth - (containerPaddingLeft * 2);

        container.style.clipPath = `inset(0 ${Number(
          100 - (clipRight / containerInnerWidth) * 100,
        ).toFixed(2)}% 0 ${Number(
          (clipLeft / containerInnerWidth) * 100,
        ).toFixed(2)}% round 20px)`;
      }
    }
  }, [activeTab, activeTabElementRef, containerRef]);

  return (
    <div className={'improved-wrapper-container'}>
      <div className={'improved-wrapper'}>
        <ul className={'improved-list'} role={'tablist'} aria-label={'service categories'}>
          {TABS.map(tab => (
            <li key={tab.id}>
              <button
                data-tab={tab.id}
                ref={(el) => {
                  tabRefs.current[tab.name] = el;
                  if (activeTab === tab.name) {
                    activeTabElementRef.current = el;
                  }
                }}
                role={'tab'}
                className={'improved-button'}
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
        </ul>

        <div className={'improved-clip-path-container'} aria-hidden ref={containerRef}>
          <ul className={'improved-list improved-list-overlay'}>
            {TABS.map(tab => (
              <li key={tab.name}>
                <button
                  data-tab={tab.name}
                  className="improved-button-overlay button"
                  tabIndex={-1}
                  onClick={() => setActiveTab(tab.name)}
                >
                  {tab.name}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default ImprovedTabs;

