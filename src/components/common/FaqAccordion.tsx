import { useEffect, useState } from 'react';
import type { FaqEntry } from '../../types';
import { Icon } from './Icon';

interface FaqAccordionProps {
  items: FaqEntry[];
  className?: string;
}

export function FaqAccordion({ items, className = '' }: FaqAccordionProps) {
  const [openIndices, setOpenIndices] = useState<number[]>([0]);

  useEffect(() => {
    setOpenIndices([0]);
  }, [items]);

  const toggleItem = (index: number) => {
    setOpenIndices((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  return (
    <div className={`flex flex-col gap-3 ${className}`}>
      {items.map((item, index) => {
        const isOpen = openIndices.includes(index);
        return (
          <div
            key={item.question}
            className={`bg-white border rounded-[18px] overflow-hidden transition-[border-color,box-shadow] duration-200 ${isOpen ? 'border-purple-100 shadow-card' : 'border-line'
              }`}
          >
            <button
              type="button"
              className="w-full flex justify-between items-center gap-4 sm:gap-5 px-5 sm:px-6 py-[18px] sm:py-[22px] text-left font-bold text-[15.5px] sm:text-[16.5px] font-[family-name:var(--font-body)]"
              aria-expanded={isOpen}
              onClick={() => toggleItem(index)}
            >
              <span>{item.question}</span>
              <span
                className={`w-[34px] h-[34px] shrink-0 rounded-full flex items-center justify-center transition-all duration-300 ${isOpen
                  ? 'rotate-180 bg-purple text-white'
                  : 'bg-purple-50 text-purple'
                  }`}
              >
                <Icon name="chev" />
              </span>
            </button>
            <div
              className={`grid transition-[grid-template-rows] duration-[350ms] ease-out ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                }`}
            >
              <div className="overflow-hidden">
                <p className="px-5 sm:px-6 pb-[22px] text-muted text-[15px] sm:text-[15.5px]">
                  {item.answer}
                  {item.linkText && (
                    <a
                      href={item.linkHref ?? '#'}
                      target={
                        item.linkHref && item.linkHref !== '#'
                          ? '_blank'
                          : undefined
                      }
                      rel={
                        item.linkHref && item.linkHref !== '#'
                          ? 'noopener noreferrer'
                          : undefined
                      }
                      onClick={(e) => {
                        if (!item.linkHref || item.linkHref === '#') {
                          e.preventDefault();
                        }
                      }}
                      className="text-purple font-semibold underline inline-flex items-center gap-1"
                    >
                      {item.linkText}
                      {item.linkHref && item.linkHref !== '#' && (
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="w-3.5 h-3.5 inline-block shrink-0"
                          aria-hidden="true"
                        >
                          <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                          <path d="M15 3h6v6" />
                          <path d="M10 14 21 3" />
                        </svg>
                      )}
                    </a>
                  )}
                  {item.answerAfterLink}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
