export function IntroductionSection() {
  return (
    <section className="py-16 px-4 bg-gradient-to-b from-card/50 to-background">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-6 text-foreground">Welcome to Airdrop WFH</h2>
        <p className="text-lg text-muted-foreground mb-12 leading-relaxed">
          Airdrop WFH is your go-to community channel for discovering curated cryptocurrency airdrops. We carefully
          select and share the most promising airdrop opportunities to help you maximize your rewards while staying
          informed about the latest projects in the crypto space.
        </p>

        {/* Social Icons */}
        <div className="flex justify-center gap-6">
          <a
            href="https://t.me/AirdropWFHGroup"
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center gap-2 p-4 rounded-lg hover:bg-primary/10 transition-colors group"
          >
            <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center group-hover:from-primary/40 group-hover:to-secondary/40 transition-colors">
              <span className="text-xl">👥</span>
            </div>
            <span className="text-sm font-semibold">Telegram Group</span>
          </a>

          <a
            href="https://t.me/AirdropWFH"
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center gap-2 p-4 rounded-lg hover:bg-primary/10 transition-colors group"
          >
            <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-secondary/20 to-primary/20 flex items-center justify-center group-hover:from-secondary/40 group-hover:to-primary/40 transition-colors">
              <span className="text-xl">📢</span>
            </div>
            <span className="text-sm font-semibold">Telegram Channel</span>
          </a>

          <a
            href="https://x.com/AirdropWFH"
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center gap-2 p-4 rounded-lg hover:bg-primary/10 transition-colors group"
          >
            <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center group-hover:from-primary/40 group-hover:to-secondary/40 transition-colors">
              <span className="text-xl">𝕏</span>
            </div>
            <span className="text-sm font-semibold">X (Twitter)</span>
          </a>
        </div>
      </div>
    </section>
  )
}
