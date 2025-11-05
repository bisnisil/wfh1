export function PartnershipSection() {
  return (
    <section id="partnership" className="py-20 px-4 bg-gradient-to-b from-background to-card/50">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-6 text-foreground">Partnership Opportunities</h2>
        <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
          Interested in partnering with Airdrop WFH? We welcome collaborations and partnerships with promising crypto
          projects. Get in touch with us through our community channels or fill out the partnership form below.
        </p>
        <a
          href="https://forms.google.com/yourform"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-8 py-3 bg-secondary hover:bg-secondary/90 text-secondary-foreground rounded-lg font-semibold transition-colors"
        >
          Fill Partnership Form
        </a>
      </div>
    </section>
  )
}
