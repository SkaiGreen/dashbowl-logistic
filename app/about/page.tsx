"use client"

import Image from "next/image"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Users, Target, Heart, Award } from "lucide-react"

export default function AboutPage() {
  const values = [
    {
      icon: Users,
      title: "Community First",
      description:
        "We believe in supporting local businesses and creating opportunities for our community in Kano State.",
    },
    {
      icon: Target,
      title: "Excellence",
      description: "We strive for excellence in every delivery, ensuring quality food and reliable service every time.",
    },
    {
      icon: Heart,
      title: "Customer Care",
      description: "Our customers are at the heart of everything we do. We listen, adapt, and continuously improve.",
    },
    {
      icon: Award,
      title: "Innovation",
      description: "We embrace technology and innovation to make food delivery more convenient and accessible.",
    },
  ]

  const handleWhatsAppContact = () => {
    const message = "Hi DashBowl! I'd like to know more about your services. Can you help me?"
    window.open(`https://wa.me/?text=${encodeURIComponent(message)}`, "_blank")
  }

  return (
    <div className="min-h-screen">
      <Header />

      <main className="py-8">
        <div className="container mx-auto px-4">
          {/* Hero Section */}
          <div className="text-center space-y-6 mb-16">
            <h1 className="text-4xl lg:text-5xl font-bold text-foreground text-balance">About DashBowl</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
              Kano State's premier on-demand delivery marketplace, connecting hungry customers with their favorite local
              restaurants and essential service providers.
            </p>
          </div>

          {/* Story Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-foreground">Our Story</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  DashBowl was born from a simple idea: to make delicious food and essential items accessible to
                  everyone in Kano State. We recognized that busy lifestyles and limited time shouldn't prevent people
                  from enjoying great meals and getting what they need.
                </p>
                <p>
                  Starting as a small local initiative, we've grown into Kano State's most trusted delivery marketplace.
                  We're proud to support local businesses while providing convenient, reliable delivery services that
                  fit into your busy lifestyle.
                </p>
                <p>
                  Today, we partner with hundreds of restaurants and stores across Kano State, creating jobs and
                  opportunities while ensuring that great food and essential items are just a tap away.
                </p>
              </div>
            </div>
            <div className="relative aspect-square rounded-2xl overflow-hidden shadow-lg">
              <Image src="/images/dashbowl-hq.png" alt="DashBowl Headquarters" fill className="object-cover" />
            </div>
          </div>

          {/* Mission Section */}
          <div className="bg-muted/20 rounded-2xl p-8 mb-16">
            <div className="text-center space-y-6">
              <h2 className="text-3xl font-bold text-foreground">Our Mission</h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
                To revolutionize how people in Kano State access food and essential items by creating a seamless,
                efficient marketplace that benefits customers, vendors, and delivery partners alike.
              </p>
            </div>
          </div>

          {/* Values Section */}
          <div className="mb-16">
            <div className="text-center space-y-4 mb-12">
              <h2 className="text-3xl font-bold text-foreground">Our Values</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                These core values guide everything we do at DashBowl
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((value, index) => (
                <Card key={index} className="text-center p-6 hover:shadow-lg transition-shadow">
                  <CardContent className="space-y-4">
                    <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto">
                      <value.icon className="w-8 h-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold text-foreground">{value.title}</h3>
                    <p className="text-muted-foreground text-pretty">{value.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Services Overview */}
          <div className="mb-16">
            <div className="text-center space-y-4 mb-12">
              <h2 className="text-3xl font-bold text-foreground">Our Services</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Comprehensive delivery solutions for every need
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-foreground">On-Demand Food Delivery</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• Restaurant partnerships and menu management</li>
                  <li>• Real-time order tracking</li>
                  <li>• Multiple payment options</li>
                  <li>• Hot, fresh delivery guaranteed</li>
                  <li>• Customer ratings and reviews</li>
                </ul>
              </div>

              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-foreground">Essential Items Delivery</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• Grocery and supermarket delivery</li>
                  <li>• Pharmacy and health products</li>
                  <li>• Convenience store items</li>
                  <li>• Personal care and household essentials</li>
                  <li>• Same-day and scheduled delivery options</li>
                </ul>
              </div>

              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-foreground">Vendor Logistics Solutions</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• Restaurant and store onboarding</li>
                  <li>• Order management system</li>
                  <li>• Delivery fleet coordination</li>
                  <li>• Analytics and sales reporting</li>
                  <li>• Marketing and promotional support</li>
                </ul>
              </div>

              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-foreground">Online Marketplace Platform</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• Easy-to-use customer mobile app and website</li>
                  <li>• Vendor dashboard and management tools</li>
                  <li>• Secure payment processing</li>
                  <li>• Customer support and dispute resolution</li>
                  <li>• Review and rating systems</li>
                </ul>
              </div>
            </div>
          </div>

          {/* CTA Section */}
          <div className="bg-primary/5 rounded-2xl p-8 text-center space-y-4">
            <h2 className="text-2xl font-bold text-foreground">Ready to Experience DashBowl?</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Join thousands of satisfied customers who trust DashBowl for their food and essential delivery needs.
            </p>
            <Button size="lg" onClick={handleWhatsAppContact} className="px-8">
              Get Started Today
            </Button>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
