import Link from "next/link"

export function ExploreMoreSection() {
  return (
    <section className="py-20 px-4 bg-card/50">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Explore More</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Campaigns Box */}
          <Link
            href="#campaigns"
            className="aspect-square bg-gradient-to-br from-primary/20 to-secondary/20 border border-border rounded-lg p-8 flex flex-col items-center justify-center text-center hover:border-primary hover:from-primary/30 hover:to-secondary/30 transition-all group"
          >
            <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">📊</div>
            <h3 className="text-2xl font-bold mb-2">Visit Airdrop WFH Campaigns</h3>
            <p className="text-muted-foreground">Discover our exclusive campaign opportunities</p>
          </Link>

          {/* Telegram Box */}
          <a
            href="https://t.me/yourchannelname"
            target="_blank"
            rel="noopener noreferrer"
            className="aspect-square bg-gradient-to-br from-secondary/20 to-primary/20 border border-border rounded-lg p-8 flex flex-col items-center justify-center text-center hover:border-secondary hover:from-secondary/30 hover:to-primary/30 transition-all group"
          >
            <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">💬</div>
            <h3 className="text-2xl font-bold mb-2">Visit More Airdrops on Telegram Channel</h3>
            <p className="text-muted-foreground">Stay updated with real-time notifications</p>
          </a>
        </div>
      </div>
    </section>
  )
}
