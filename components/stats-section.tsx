import { Card, CardContent } from "@/components/ui/card"
import { Eye, MessageCircle, Share2, BookOpen } from "lucide-react"

const stats = [
  {
    icon: Eye,
    value: "2.5M+",
    label: "Monthly Readers",
    description: "Trusted by citizens across Bucharest",
  },
  {
    icon: BookOpen,
    value: "500+",
    label: "Articles Published",
    description: "Comprehensive local coverage",
  },
  {
    icon: MessageCircle,
    value: "15K+",
    label: "Community Comments",
    description: "Active reader engagement",
  },
  {
    icon: Share2,
    value: "50K+",
    label: "Social Shares",
    description: "Stories that matter to you",
  },
]

export function StatsSection() {
  return (
    <section className="py-16 px-4 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Bucharest's Most Trusted News Source</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Delivering accurate, timely, and relevant news to our community for over a decade.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <Card
              key={index}
              className="group hover:scale-105 transition-all duration-300 bg-card border-border hover:border-primary/50 animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="p-6 text-center">
                <stat.icon className="h-12 w-12 text-primary mx-auto mb-4 group-hover:scale-110 transition-transform" />
                <div className="text-3xl font-bold text-card-foreground mb-2">{stat.value}</div>
                <div className="text-lg font-semibold text-card-foreground mb-2">{stat.label}</div>
                <p className="text-sm text-muted-foreground">{stat.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
