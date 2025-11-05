export function SocialLinks() {
  const socials = [
    {
      name: "Telegram Group",
      icon: "📱",
      link: "https://t.me/yourgroup",
    },
    {
      name: "Telegram Channel",
      icon: "📢",
      link: "https://t.me/yourchannelname",
    },
    {
      name: "X (Twitter)",
      icon: "𝕏",
      link: "https://x.com/yourhandle",
    },
  ]

  return (
    <section className="py-20 px-4 bg-card/50 border-y border-border">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-2 text-foreground">Follow Our Socials Now!</h2>
          <p className="text-lg text-muted-foreground">Our Social Links</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {socials.map((social) => (
            <a
              key={social.name}
              href={social.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group p-6 bg-background border border-border rounded-lg hover:border-primary hover:bg-card transition-all hover:shadow-lg"
            >
              <div className="text-4xl mb-3 group-hover:scale-110 transition-transform">{social.icon}</div>
              <h3 className="font-semibold text-foreground mb-2">{social.name}</h3>
              <p className="text-sm text-muted-foreground group-hover:text-primary transition-colors">Follow us</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
