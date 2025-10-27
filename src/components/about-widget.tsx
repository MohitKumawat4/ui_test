"use client";

import { useState, useRef, useEffect } from "react";
import { HelpCircle } from "lucide-react";

type TabValue = "about" | "experiences" | "recommended";

export default function AboutWidget() {
  const [activeTab, setActiveTab] = useState<TabValue>("about");
  const [indicatorStyle, setIndicatorStyle] = useState({ left: 0, width: 0 });
  const tabRefs = useRef<{ [key in TabValue]?: HTMLButtonElement }>({});
  const containerRef = useRef<HTMLDivElement>(null);

  // Update indicator position when active tab changes
  useEffect(() => {
    const activeButton = tabRefs.current[activeTab];
    const container = containerRef.current;
    
    if (activeButton && container) {
      const containerRect = container.getBoundingClientRect();
      const buttonRect = activeButton.getBoundingClientRect();
      
      setIndicatorStyle({
        left: buttonRect.left - containerRect.left,
        width: buttonRect.width,
      });
    }
  }, [activeTab]);

  const tabs = [
    { value: "about" as TabValue, label: "About Me" },
    { value: "experiences" as TabValue, label: "Experiences" },
    { value: "recommended" as TabValue, label: "Recommended" },
  ];

  const content = {
    about: (
      <>
        <p>
          Hello! I'm Dave, your sales rep here from Salesforce. I've been working at this awesome company for 3 years now.
        </p>
        <br />
        <p>
          I was born and raised in Albany, NY & have been living in Santa Carla for the past 10 years my wife Tiffany and my 4 year old twin daughters- Emma and Ella. Both of them are just starting school, so my calender is usually blocked between 9-10 AM. This is a...
        </p>
      </>
    ),
    experiences: (
      <>
        <p>
          Over the past 3 years at Salesforce, I've had the opportunity to work with diverse clients across various industries, helping them optimize their sales processes and achieve their business goals.
        </p>
        <br />
        <p>
          Prior to Salesforce, I spent 5 years in the tech industry, working with startups and established companies to build scalable solutions. My experience spans customer relationship management, sales automation, and business intelligence.
        </p>
      </>
    ),
    recommended: (
      <>
        <p>
          Based on your business needs, I'd recommend exploring our Enterprise tier which includes advanced analytics, AI-powered insights, and dedicated support. This tier has helped similar companies increase their sales efficiency by 40%.
        </p>
        <br />
        <p>
          I'd also suggest scheduling a demo of our new automation features that can save your team up to 15 hours per week on repetitive tasks.
        </p>
      </>
    ),
  };

  return (
    <div className="bg-[#363C43] rounded-[18.89px] p-6 shadow-[5.67px_5.67px_3.78px_0px_#00000066]">
      {/* Header with Question Mark Icon and Tabs */}
      <div className="flex items-center gap-4 mb-6">
        <div className="bg-[#171717] rounded-full p-2 w-10 h-10 flex items-center justify-center">
          <HelpCircle className="w-5 h-5 text-[#A3ADB2]" />
        </div>
        
        <div ref={containerRef} className="relative bg-[#171717] p-1 rounded-[23px] h-[62px] flex-1 flex items-center">
          {/* Animated sliding indicator */}
          <div
            className="absolute bg-[#28292F] rounded-[16px] h-[54px] shadow-[13.49px_16.87px_50.6px_8.43px_#00000066_inset,_-10.11px_-8.43px_16.87px_-3.37px_#FFFFFF26_inset] transition-all duration-500 ease-in-out"
            style={{
              left: `${indicatorStyle.left}px`,
              width: `${indicatorStyle.width}px`,
            }}
          />
          
          {/* Tab buttons */}
          {tabs.map((tab) => (
            <button
              key={tab.value}
              ref={(el) => {
                if (el) tabRefs.current[tab.value] = el;
              }}
              onClick={() => setActiveTab(tab.value)}
              className={`relative z-10 flex-1 px-6 py-3 text-base font-medium transition-colors duration-300 ${
                activeTab === tab.value ? "text-white" : "text-[#A3ADB2]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      <div className="overflow-y-auto max-h-[175px] pr-2 scrollbar-thin scrollbar-thumb-[#4A4E54] scrollbar-track-transparent">
        <div className="text-[#969696] text-base leading-relaxed">
          {content[activeTab]}
        </div>
      </div>
    </div>
  );
}
