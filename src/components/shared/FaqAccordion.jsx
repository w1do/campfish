import React from 'react';
import * as Accordion from '@radix-ui/react-accordion';
import { ChevronDown } from 'lucide-react';

export default function FaqAccordion({ faqs }) {
  return (
    <Accordion.Root type="single" collapsible className="w-full space-y-4">
      {faqs.map((faq, index) => (
        <Accordion.Item
          key={index}
          value={`item-${index}`}
          className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm transition-all hover:border-orange-500/20"
        >
          <Accordion.Header>
            <Accordion.Trigger className="w-full flex items-center justify-between p-6 text-left group">
              <span class="text-lg font-bold text-slate-900 group-hover:text-orange-500 transition-colors">
                {faq.data.question}
              </span>
              <ChevronDown
                className="text-slate-400 group-data-[state=open]:rotate-180 transition-transform duration-300"
                size={20}
              />
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Content className="px-6 pb-6 text-slate-600 leading-relaxed data-[state=open]:animate-slideDown data-[state=closed]:animate-slideUp overflow-hidden">
            {faq.data.answer}
          </Accordion.Content>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  );
}
