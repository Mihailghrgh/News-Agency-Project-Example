import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Clock, Eye } from "lucide-react"

interface ArticleCardProps {
  title: string
  description: string
  category: string
  timeAgo: string
  views: string
  imageUrl: string
  featured?: boolean
  layout?: "text-left" | "text-right"
}

export function ArticleCard({
  title,
  description,
  category,
  timeAgo,
  views,
  imageUrl,
  featured = false,
  layout,
}: ArticleCardProps) {
  if (featured) {
    return (
      <Card className="relative overflow-hidden bg-card border-border mb-8">
        <div className="relative h-64 md:h-96 bg-cover bg-center" style={{ backgroundImage: `url(${imageUrl})` }}>
          <div className="absolute inset-0 bg-black/50" />
          <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6 text-white">
            <Badge className="mb-2 md:mb-3 bg-accent text-black text-xs md:text-sm">{category}</Badge>
            <h2
              className="text-xl md:text-3xl font-bold mb-2 leading-tight"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              {title}
            </h2>
            <div className="flex items-center gap-3 md:gap-4 text-xs md:text-sm text-white/80">
              <div className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                {timeAgo}
              </div>
              <div className="flex items-center gap-1">
                <Eye className="h-4 w-4" />
                {views}
              </div>
            </div>
          </div>
        </div>
      </Card>
    )
  }

  return (
    <div
      className={`flex flex-col gap-4 md:gap-8 items-start md:items-center ${
        layout === "text-right" ? "md:flex-row-reverse" : "md:flex-row"
      }`}
    >
      {layout === "text-right" && (
        <div
          className="w-full md:w-80 h-48 md:h-48 bg-cover bg-center rounded-lg flex-shrink-0 md:order-1"
          style={{ backgroundImage: `url(${imageUrl})` }}
        />
      )}

      <div className="flex-1">
        <Badge className="mb-2 md:mb-3 bg-accent text-black text-xs md:text-sm">{category}</Badge>
        <h3
          className="font-bold text-lg md:text-2xl mb-2 md:mb-3 leading-tight text-foreground"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          {title}
        </h3>
        <p className="text-muted-foreground text-sm md:text-base mb-3 md:mb-4 leading-relaxed hidden sm:block">
          {description}
        </p>
        <div className="flex items-center gap-3 md:gap-4 text-xs md:text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <Clock className="h-4 w-4" />
            {timeAgo}
          </div>
          <div className="flex items-center gap-1">
            <Eye className="h-4 w-4" />
            {views}
          </div>
        </div>
      </div>

      {layout === "text-left" && (
        <div
          className="w-full md:w-80 h-48 md:h-48 bg-cover bg-center rounded-lg flex-shrink-0"
          style={{ backgroundImage: `url(${imageUrl})` }}
        />
      )}
    </div>
  )
}
