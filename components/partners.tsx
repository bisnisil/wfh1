export function Partners() {
  const partners = [
    { name: "Echo Protocol", logo: "/echo-protocol-logo.jpg" },
    { name: "Nexus Finance", logo: "/nexus-finance-logo.jpg" },
    { name: "Prism NFT", logo: "/prism-nft-logo.jpg" },
    { name: "Void Gaming", logo: "/void-gaming-logo.jpg" },
    { name: "Aurora L2", logo: "/aurora-layer-2-logo.jpg" },
    { name: "Sentience AI", logo: "/sentience-ai-logo.jpg" },
  ]

  return (
    <section className="py-16 px-4 border-y border-border">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-2xl font-bold text-center mb-12">
          Featured <span className="text-primary">Projects</span>
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {partners.map((partner) => (
            <div
              key={partner.name}
              className="aspect-square rounded-lg border border-border bg-card hover:border-primary/50 hover:bg-card/80 transition-all flex items-center justify-center p-4 group cursor-pointer"
            >
              <div className="w-full h-full relative overflow-hidden rounded-lg">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={partner.logo || "/placeholder.svg"}
                  alt={partner.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
