"use client"

import { useState } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, MapPin, Clock, Star } from "lucide-react"

export function HeroSection() {
  const [searchQuery, setSearchQuery] = useState("")

  const handleWhatsAppOrder = () => {
    const message = "Hi DashBowl! I'd like to place an order. Can you help me get started?"
    window.open(`https://wa.me/?text=${encodeURIComponent(message)}`, "_blank")
  }

  const handleWhatsAppPartner = () => {
    const message =
      "Hi! I'm interested in partnering with DashBowl for my restaurant/store. Can we discuss the details?"
    window.open(`https://wa.me/?text=${encodeURIComponent(message)}`, "_blank")
  }

  return (
    <section className="relative bg-gradient-to-br from-background via-card to-muted/20 py-16 lg:py-24">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl lg:text-6xl font-bold text-foreground leading-tight text-balance">
                Your Favorite Food & More, <span className="text-primary">Delivered Fast</span>
              </h1>
              <p className="text-lg text-muted-foreground text-pretty">
                Order from the best restaurants and stores in Kano State. Fresh food, essential items, and everything
                you need delivered to your doorstep.
              </p>
            </div>

            {/* Search Bar */}
            <div className="relative max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
              <Input
                type="text"
                placeholder="Search for restaurants or dishes..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 py-3 text-base"
              />
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" onClick={handleWhatsAppOrder} className="text-base px-8">
                Order Now
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={handleWhatsAppPartner}
                className="text-base px-8 bg-transparent"
              >
                Become a Partner
              </Button>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-6 pt-4">
              <div className="flex items-center space-x-2">
                <div className="bg-primary/10 p-2 rounded-full">
                  <Clock className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">30 min</p>
                  <p className="text-xs text-muted-foreground">Average delivery</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <div className="bg-primary/10 p-2 rounded-full">
                  <Star className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">4.8/5</p>
                  <p className="text-xs text-muted-foreground">Customer rating</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <div className="bg-primary/10 p-2 rounded-full">
                  <MapPin className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">Kano State</p>
                  <p className="text-xs text-muted-foreground">Service area</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Content - Food Images */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="relative aspect-square rounded-2xl overflow-hidden shadow-lg">
                  <Image
                    src="/images/hero-food-1.jpg"
                    alt="Delicious Nigerian rice dish"
                    fill
                    className="object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-lg">
                  <Image
                    src="/images/grilled-plantain.jpg"
                    alt="Grilled plantain with peppers"
                    fill
                    className="object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-lg">
                  <Image
                    src="/images/hero-food-2.jpg"
                    alt="Traditional Nigerian meal"
                    fill
                    className="object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="relative aspect-square rounded-2xl overflow-hidden shadow-lg">
                  <Image
                    src="/images/jollof-rice.jpg"
                    alt="Jollof rice with chicken"
                    fill
                    className="object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
              </div>
            </div>

            {/* Floating Badge */}
            <div className="absolute -top-4 -right-4 bg-secondary text-secondary-foreground px-4 py-2 rounded-full shadow-lg">
              <span className="text-sm font-semibold">Free Delivery</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
