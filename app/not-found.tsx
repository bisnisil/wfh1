import Link from "next/link"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

export default function NotFound() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-background flex items-center justify-center px-4">
        <div className="max-w-lg w-full text-center">
          <div className="mb-8">
            <h1 className="text-8xl font-bold text-primary mb-4">404</h1>
            <div className="w-32 h-1 bg-gradient-to-r from-primary via-secondary to-primary mx-auto" />
          </div>

          <h2 className="text-4xl font-bold mb-4">Page Not Found</h2>
          <p className="text-lg text-muted-foreground mb-12">
            Sorry, the page you're looking for doesn't exist or has been moved. It might be a typo in the URL or the
            airdrop may have ended.
          </p>

          <div className="space-y-3 mb-8 p-6 rounded-xl bg-card border border-border">
            <p className="text-sm text-muted-foreground mb-3">Here are some helpful links:</p>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="text-primary hover:underline">
                  → Home Page
                </Link>
              </li>
              <li>
                <Link href="/#airdrops" className="text-primary hover:underline">
                  → Browse Airdrops
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-primary hover:underline">
                  → About Us
                </Link>
              </li>
            </ul>
          </div>

          <Link
            href="/"
            className="inline-block px-8 py-4 rounded-lg bg-primary text-primary-foreground font-semibold hover:shadow-lg hover-glow-primary transition-all"
          >
            Go Back Home
          </Link>
        </div>
      </main>

      <Footer />
    </>
  )
}
