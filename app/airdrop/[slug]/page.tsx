"use client"

import { useParams } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { getAirdropBySlug, airdrops } from "@/lib/airdrops"
import { notFound } from "next/navigation"

export default function AirdropDetailPage() {
  const params = useParams()
  const slug = params?.slug as string
  const airdrop = getAirdropBySlug(slug)

  if (!airdrop) {
    notFound()
  }

  const relatedAirdrops = airdrops.filter((a) => a.category === airdrop.category && a.id !== airdrop.id).slice(0, 3)

  const statusColors = {
    active: "bg-green-500/20 text-green-400 border-green-500/50",
    upcoming: "bg-blue-500/20 text-blue-400 border-blue-500/50",
    ended: "bg-red-500/20 text-red-400 border-red-500/50",
  }

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-background">
        {relatedAirdrops.length > 0 && (
          <section className="py-16 px-4 bg-card/50 border-y border-border">
            <div className="max-w-7xl mx-auto">
              <h2 className="text-3xl font-bold mb-8">
                Related <span className="text-primary">{airdrop.category}</span> Airdrops
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {relatedAirdrops.map((related) => (
                  <Link key={related.id} href={`/airdrop/${related.slug}`} className="group">
                    <div className="h-full p-6 rounded-xl border border-border bg-card hover:border-primary/50 hover:bg-card/80 transition-all cursor-pointer group-hover:shadow-lg">
                      <Image
                        src={related.logo || "/placeholder.svg"}
                        alt={related.name}
                        width={48}
                        height={48}
                        className="mb-4 rounded"
                      />
                      <h3 className="font-bold mb-2 group-hover:text-primary transition-colors">{related.name}</h3>
                      <p className="text-sm text-muted-foreground mb-4">{related.description}</p>
                      <p className="text-sm font-semibold text-secondary">{related.reward}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>

      <Footer />
    </>
  )
}
