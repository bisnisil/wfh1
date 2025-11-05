"use client"

import { useState } from "react"

const faqs = [
  {
    question: "What is a crypto airdrop?",
    answer:
      "A crypto airdrop is when a blockchain project distributes free tokens to community members or wallet holders. It's a way projects reward early supporters and grow their user base.",
  },
  {
    question: "How do I participate in an airdrop?",
    answer:
      "Each airdrop has specific requirements like following social media, joining Discord, or holding tokens. Simply complete the requirements listed and claim your tokens when the airdrop ends.",
  },
  {
    question: "Are airdrops really free?",
    answer:
      "Yes, most airdrops are completely free. However, be cautious of scams. Never share your private keys or send money to claim an airdrop on this platform.",
  },
  {
    question: "How often are new airdrops added?",
    answer:
      "We update our airdrop list daily with new opportunities. Check back regularly to discover the latest projects and opportunities.",
  },
  {
    question: "What if I missed an airdrop?",
    answer:
      "Don't worry! We constantly add new airdrops to our platform. You can always find more opportunities, and many projects run multiple airdrop phases.",
  },
  {
    question: "Is there a fee for using this platform?",
    answer:
      "No, our platform is completely free to use. We don't charge any fees for listing or participating in airdrops.",
  },
]

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section className="py-20 px-4">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12">
          Frequently Asked <span className="text-primary">Questions</span>
        </h2>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="rounded-lg border border-border bg-card overflow-hidden hover:border-primary/50 transition-colors"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-4 text-left font-semibold flex items-center justify-between hover:bg-muted/50 transition-colors"
              >
                <span>{faq.question}</span>
                <span className={`text-primary transition-transform ${openIndex === index ? "rotate-180" : ""}`}>
                  ↓
                </span>
              </button>
              {openIndex === index && (
                <div className="px-6 py-4 border-t border-border text-muted-foreground bg-card/50">{faq.answer}</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
