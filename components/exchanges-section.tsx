export function ExchangesSection() {
  const exchanges = [
    { name: "Bybit", link: "https://bybit.com", icon: "🔷" },
    { name: "Binance", link: "https://binance.com", icon: "🟨" },
    { name: "KuCoin", link: "https://kucoin.com", icon: "🟦" },
    { name: "OKX", link: "https://okx.com", icon: "⬛" },
    { name: "Bitget", link: "https://bitget.com", icon: "🟧" },
    { name: "MEXC", link: "https://mexc.com", icon: "🔴" },
    { name: "Gate.io", link: "https://gate.io", icon: "🟫" },
    { name: "Pintu", link: "https://pintu.co.id", icon: "🟠" },
  ]

  return (
    <section className="py-20 px-4 border-t border-border">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Supported Exchanges</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {exchanges.map((exchange) => (
            <a
              key={exchange.name}
              href={exchange.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group p-6 bg-card border border-border rounded-lg hover:border-primary hover:bg-card/80 transition-all hover:shadow-lg"
            >
              <div className="text-3xl mb-3 group-hover:scale-110 transition-transform">{exchange.icon}</div>
              <h3 className="font-semibold text-foreground mb-3">{exchange.name}</h3>
              <button className="w-full px-4 py-2 bg-primary hover:bg-primary/90 text-primary-foreground text-sm font-semibold rounded transition-colors">
                Visit Exchange
              </button>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
