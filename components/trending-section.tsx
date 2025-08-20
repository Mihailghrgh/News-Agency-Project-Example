import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowRight, TrendingUp } from "lucide-react"

const trendingArticles = [
  {
    id: 1,
    title: "Tech Innovation Drives Economic Growth",
    category: "TECHNOLOGY",
    readTime: "3 min read",
    views: "2.5K",
    image: "/modern-tech-office.png",
  },
  {
    id: 2,
    title: "Climate Summit Reaches Historic Agreement",
    category: "ENVIRONMENT",
    readTime: "5 min read",
    views: "4.1K",
    image: "/climate-summit-hall.png",
  },
  {
    id: 3,
    title: "Local Sports Team Wins Championship",
    category: "SPORTS",
    readTime: "2 min read",
    views: "1.8K",
    image: "/placeholder-u34jg.png",
  },
  {
    id: 4,
    title: "New Cultural Center Opens Downtown",
    category: "CULTURE",
    readTime: "4 min read",
    views: "3.2K",
    image: "/modern-cultural-center.png",
  },
]

export function TrendingSection() {
  return (
    <section className="py-12 px-4 max-w-7xl mx-auto">
      <div className="flex items-center gap-3 mb-8">
        <TrendingUp className="h-6 w-6 text-primary" />
        <h2 className="text-2xl md:text-3xl font-bold text-foreground">Trending Now</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {trendingArticles.map((article, index) => (
          <Card
            key={article.id}
            className="group hover:scale-105 transition-all duration-300 bg-card border-border hover:border-primary/50 animate-slide-in"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <CardContent className="p-0">
              <div className="relative overflow-hidden rounded-t-lg">
                <img
                  src={article.image || "/placeholder.svg"}
                  alt={article.title}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <Badge className="absolute top-3 left-3 bg-primary text-primary-foreground">{article.category}</Badge>
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-card-foreground mb-3 line-clamp-2 group-hover:text-primary transition-colors">
                  {article.title}
                </h3>
                <div className="flex items-center justify-between text-sm text-muted-foreground mb-3">
                  <span>{article.readTime}</span>
                  <span>{article.views} views</span>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors"
                >
                  Read More
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  )
}
