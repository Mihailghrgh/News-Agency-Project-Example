import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Mail, Users, Clock, Award } from "lucide-react"

export function NewsletterSection() {
  return (
    <section className="py-16 px-4 bg-card/30">
      <div className="max-w-4xl mx-auto">
        <Card className="bg-gradient-to-r from-card to-card/80 border-primary/20">
          <CardContent className="p-8 md:p-12">
            <div className="text-center mb-8">
              <Mail className="h-12 w-12 text-primary mx-auto mb-4" />
              <h2 className="text-3xl md:text-4xl font-bold text-card-foreground mb-4">Stay Informed</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Get the latest Bucharest news delivered straight to your inbox. Join thousands of readers who trust us
                for accurate, timely reporting.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="text-center">
                <Users className="h-8 w-8 text-primary mx-auto mb-2" />
                <div className="text-2xl font-bold text-card-foreground">25K+</div>
                <div className="text-sm text-muted-foreground">Subscribers</div>
              </div>
              <div className="text-center">
                <Clock className="h-8 w-8 text-primary mx-auto mb-2" />
                <div className="text-2xl font-bold text-card-foreground">Daily</div>
                <div className="text-sm text-muted-foreground">Updates</div>
              </div>
              <div className="text-center">
                <Award className="h-8 w-8 text-primary mx-auto mb-2" />
                <div className="text-2xl font-bold text-card-foreground">Award</div>
                <div className="text-sm text-muted-foreground">Winning</div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <Input
                type="email"
                placeholder="Enter your email address"
                className="flex-1 bg-input border-border focus:border-primary"
              />
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90 px-8">Subscribe</Button>
            </div>

            <p className="text-xs text-muted-foreground text-center mt-4">
              No spam, unsubscribe at any time. We respect your privacy.
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
