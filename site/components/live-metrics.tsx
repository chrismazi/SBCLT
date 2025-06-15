"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function LiveMetrics() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12 animate-fade-in-up">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Language Coverage</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our platform's focus on African language preservation and future expansion plans
          </p>
        </div>

        {/* Language Coverage Map */}
        <Card className="shadow-lg border-0 bg-gradient-to-br from-orange-50 to-amber-50">
          <CardContent className="p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Language Coverage Across Africa</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
              {[
                { name: "Kinyarwanda", country: "Rwanda", flag: "🇷🇼", status: "active" },
                { name: "Kirundi", country: "Burundi", flag: "🇧🇮", status: "coming" },
                { name: "Swahili", country: "Tanzania", flag: "🇹🇿", status: "coming" },
                { name: "Luganda", country: "Uganda", flag: "🇺🇬", status: "coming" },
                { name: "Yoruba", country: "Nigeria", flag: "🇳🇬", status: "coming" },
                { name: "Amharic", country: "Ethiopia", flag: "🇪🇹", status: "coming" },
                { name: "Hausa", country: "Niger", flag: "🇳🇪", status: "coming" },
                { name: "Igbo", country: "Nigeria", flag: "🇳🇬", status: "coming" },
                { name: "Zulu", country: "South Africa", flag: "🇿🇦", status: "coming" },
                { name: "Xhosa", country: "South Africa", flag: "🇿🇦", status: "coming" },
              ].map((lang) => (
                <div key={lang.name} className="text-center p-3 bg-white rounded-lg shadow-sm">
                  <div className="text-2xl mb-2">{lang.flag}</div>
                  <div className="font-medium text-gray-900 text-sm">{lang.name}</div>
                  <div className="text-xs text-gray-600 mb-2">{lang.country}</div>
                  <Badge
                    variant={lang.status === "active" ? "default" : lang.status === "beta" ? "secondary" : "outline"}
                    className={lang.status === "active" ? "bg-green-600" : ""}
                  >
                    {lang.status}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
