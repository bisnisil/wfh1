import Link from "next/link"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

export const metadata = {
  title: "About | Airdrop WFH",
  description: "Learn more about Airdrop WFH platform and our mission to democratize crypto opportunities",
}

export default function AboutPage() {
  const features = [
    {
      title: "Curated Opportunities",
      description: "Hand-picked airdrops verified for legitimacy and potential",
      icon: "✓",
    },
    {
      title: "Real-Time Updates",
      description: "Get instant notifications about new and ending airdrops",
      icon: "⚡",
    },
    {
      title: "Community Driven",
      description: "Join thousands of crypto enthusiasts earning free tokens",
      icon: "👥",
    },
    {
      title: "Completely Free",
      description: "No fees, no hidden charges, just pure airdrop opportunities",
      icon: "💰",
    },
  ]

  const teamMembers = [
    {
      name: "Bisnisil",
      role: "Founder & CEO",
      bio: "Crypto enthusiast with 5+ years",
    },
    {
      name: "Judas0x",
      role: "Lead Developer",
      bio: "Full-stack engineer passionate about blockchain",
    },
    {
      name: "Clav",
      role: "Community Manager",
      bio: "Building bridges between projects and users",
    },
    {
      name: "Chris",
      role: "Community Manager",
      bio: "Building bridges between projects and users",
    },
  ]

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-background">
        <section className="py-20 px-4 text-center border-b border-border leading-3">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              About <span className="text-primary">Airdrop WFH</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8">
              Your gateway to discovering and participating in the most exciting crypto opportunities
            </p>
          </div>
        </section>

        <section className="py-16 px-4 bg-card/50">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-8">Our Mission</h2>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              Airdrop WFH was founded with a simple mission: to democratize access to cryptocurrency opportunities and
              enable work-from-home earning through legitimate crypto airdrops. We believe that everyone should have a
              fair chance to participate in the crypto revolution, regardless of their technical expertise or financial
              status.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Our platform serves as a bridge between innovative blockchain projects and the global crypto community. We
              carefully curate and verify each airdrop to ensure legitimacy, helping you avoid scams while maximizing
              your earning potential from home.
            </p>
          </div>
        </section>

        <section className="py-16 px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-12">Why Choose Us</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {features.map((feature, i) => (
                <div
                  key={i}
                  className="p-6 rounded-xl border border-border bg-card hover:border-primary/50 transition-colors"
                >
                  <div className="w-12 h-12 rounded-lg bg-primary/20 border border-primary/50 flex items-center justify-center text-2xl mb-4">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        

        <section className="py-16 px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-12">Meet Our Team</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {teamMembers.map((member, i) => (
                <div
                  key={i}
                  className="text-center p-6 rounded-xl border border-border bg-card hover:border-primary/50 transition-colors"
                >
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-secondary mx-auto mb-4 flex items-center justify-center text-2xl font-bold">
                    {member.name.charAt(0)}
                  </div>
                  <h3 className="text-xl font-bold mb-2">{member.name}</h3>
                  <p className="text-sm font-semibold text-primary mb-2">{member.role}</p>
                  <p className="text-muted-foreground text-sm">{member.bio}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 px-4 bg-card/50 border-y border-border">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-12">Our Values</h2>
            <div className="space-y-6">
              {[
                {
                  title: "Transparency",
                  description:
                    "We believe in complete transparency. Every airdrop is verified and detailed information is provided.",
                },
                {
                  title: "Security",
                  description:
                    "Your security is our priority. We never ask for private keys and warn against common scams.",
                },
                {
                  title: "Community",
                  description:
                    "We build with our community. Your feedback shapes our platform and the opportunities we list.",
                },
              ].map((value, i) => (
                <div key={i} className="flex gap-4 p-6 rounded-xl border border-border bg-background">
                  <div className="flex-shrink-0 text-2xl">{["🔍", "🔐", "🤝"][i]}</div>
                  <div>
                    <h3 className="font-bold text-lg mb-2">{value.title}</h3>
                    <p className="text-muted-foreground">{value.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 px-4 text-center">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-4xl font-bold mb-6">Ready to Start Earning?</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Join thousands of users already earning from home through our curated airdrop opportunities
            </p>
            <Link
              href="/"
              className="inline-block px-8 py-4 rounded-lg bg-primary text-primary-foreground font-semibold hover:shadow-lg hover-glow-primary transition-all"
            >
              Explore Airdrops →
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
