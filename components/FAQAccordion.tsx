"use client";

import { useState } from "react";
import { FAQItem } from "@/lib/mockData";

interface FAQAccordionProps {
  items: FAQItem[];
}

export default function FAQAccordion({ items }: FAQAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggleOpen = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <div className="space-y-3">
      {items.map((item) => (
        <div
          key={item.id}
          className="border border-gray-200 rounded-lg overflow-hidden bg-white hover:border-gray-300 transition-colors"
        >
          {/* Question Button */}
          <button
            onClick={() => toggleOpen(item.id)}
            className="w-full px-6 py-4 flex justify-between items-center hover:bg-gray-50 transition-colors"
          >
            <h4 className="font-semibold text-gray-900 text-left">
              {item.question}
            </h4>
            <span
              className={`text-2xl text-gray-600 transition-transform ${
                openId === item.id ? "rotate-45" : ""
              }`}
            >
              +
            </span>
          </button>

          {/* Answer */}
          {openId === item.id && (
            <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
              <p className="text-gray-700 leading-relaxed">{item.answer}</p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
