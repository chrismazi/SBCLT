"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Heart, MessageCircle, Star, Users, Gift, Calendar } from "lucide-react"

export default function CommunityPreview() {
  const upcomingFeatures = [
    {
      title: "Contribute a Translation",
      description: "Help improve our models by contributing translations and corrections",
      icon: Heart,
      status: "Coming Soon",
      eta: "Q2 2024",
    },
    {
      title: "Community Discussions",
      description: "Join conversations about language preservation and AI ethics",
      icon: MessageCircle,
      status: "Beta",
      eta: "Available Now",
    },
    {
      title: "Translation Challenges",
      description: "Participate in weekly challenges to test your language skills",
      icon: Star,
      status: "Coming Soon",
      eta: "Q3 2024",
    },
  ]

  const communityStats = [
    { label: "Community Members", value: "2,847", icon: Users },
    { label: "Contributions This Week", value: "156", icon: Gift },
    { label: "Languages Represented", value: "23", icon: MessageCircle },
    { label: "Events This Month", value: "8", icon: Calendar },
  ]

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-amber-50 via-orange-50 to-red-50 pattern-weave">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12 animate-fade-in-up">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Community Preview</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Join our growing community of language enthusiasts, researchers, and cultural preservationists
          </p>
        </div>

        {/* Community Stats */}
        {/* Upcoming Features */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {upcomingFeatures.map((feature) => (
            <Card
              key={feature.title}
              className="shadow-lg border-0 bg-white/80 backdrop-blur-sm hover:shadow-xl transition-shadow"
            >
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-orange-100 rounded-lg">
                      <feature.icon className="h-5 w-5 text-orange-600" />
                    </div>
                    <CardTitle className="text-lg">{feature.title}</CardTitle>
                  </div>
                  <Badge
                    variant={feature.status === "Available Now" ? "default" : "secondary"}
                    className={feature.status === "Available Now" ? "bg-green-600" : ""}
                  >
                    {feature.status}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">{feature.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-orange-600 font-medium">{feature.eta}</span>
                  <Button variant="outline" size="sm" className="border-orange-300 text-orange-700 hover:bg-orange-50">
                    Learn More
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Call to Action */}
        <Card className="shadow-2xl border-0 bg-gradient-to-r from-orange-600 to-red-600 text-white">
          <CardContent className="p-12 text-center">
            <h3 className="text-3xl font-bold mb-4">Ready to Join Our Community?</h3>
            <p className="text-xl text-orange-100 mb-8 max-w-2xl mx-auto">
              Be part of the movement to preserve and celebrate African languages through technology
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg" className="bg-white text-orange-600 hover:bg-orange-50 px-8 py-4">
                <Users className="h-5 w-5 mr-2" />
                Join Community
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
