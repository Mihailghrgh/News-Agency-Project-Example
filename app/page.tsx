import { Header } from "@/components/header"
import { ArticleCard } from "@/components/article-card"
import { TrendingSection } from "@/components/trending-section"
import { NewsletterSection } from "@/components/newsletter-section"
import { StatsSection } from "@/components/stats-section"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Featured Article - Hero Section */}
      <div className="w-full">
        <ArticleCard
          title="Housing Crisis Deepens: New Report Shows 30% Increase in Rental Prices"
          description=""
          category="FEATURED"
          timeAgo="2 HOURS AGO"
          views="100 VIEWS"
          imageUrl="/modern-living-room.png"
          featured={true}
        />
      </div>

      <TrendingSection />

      <main className="max-w-4xl mx-auto px-4 py-8">
        <div className="space-y-8 md:space-y-12 mt-8 md:mt-12">
          <ArticleCard
            title="City Council Approves New Climate Action Plan"
            description="Ambitious goals set for carbon neutrality by 2030, including major investments in public transportation and green infrastructure"
            category="POLITICS"
            timeAgo="3 HOURS AGO"
            views="75 VIEWS"
            imageUrl="/city-council-meeting.png"
            layout="text-right"
          />

          <ArticleCard
            title="Local Art Festival Draws Record Crowds"
            description="Downtown streets transformed into vibrant showcase as annual arts festival celebrates its 10th anniversary"
            category="CULTURE"
            timeAgo="5 HOURS AGO"
            views="120 VIEWS"
            imageUrl="/art-festival-street.png"
            layout="text-left"
          />

          <ArticleCard
            title="Tech Startup Hub Opens in Historic District"
            description="New innovation center promises to bring hundreds of tech jobs and revitalize the city's historic warehouse district"
            category="BUSINESS"
            timeAgo="8 HOURS AGO"
            views="95 VIEWS"
            imageUrl="/modern-tech-office.png"
            layout="text-right"
          />
        </div>
      </main>

      <NewsletterSection />

      <StatsSection />

      {/* Footer */}
      <footer className="bg-card border-t border-border mt-16">
        <div className="max-w-4xl mx-auto px-4 py-8">
          <div className="mb-6">
            <h3 className="text-xl text-primary font-bold mb-2" style={{ fontFamily: "var(--font-heading)" }}>
              CITY NEWS
            </h3>
            <p className="text-muted-foreground">Essential local news, delivered daily.</p>
          </div>
          <div className="flex flex-wrap gap-6 text-sm">
            <a href="#" className="text-muted-foreground hover:text-accent transition-colors">
              About Us
            </a>
            <a href="#" className="text-muted-foreground hover:text-accent transition-colors">
              Contact
            </a>
            <a href="#" className="text-muted-foreground hover:text-accent transition-colors">
              Advertise
            </a>
            <a href="#" className="text-muted-foreground hover:text-accent transition-colors">
              Ethics Policy
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}
