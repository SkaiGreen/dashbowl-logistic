"use client"

import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Clock, Star, MapPin } from "lucide-react"

export function FeaturedCategories() {
  const restaurants = [
    {
      name: "Mama Kano Kitchen",
      image: "/images/hero-food-1.jpg",
      cuisine: "Traditional Nigerian",
      rating: 4.8,
      deliveryTime: "25-35 min",
      deliveryFee: "₦200",
      minOrder: "₦1,500",
    },
    {
      name: "Jollof Palace",
      image: "/images/jollof-rice.jpg",
      cuisine: "Rice & Grills",
      rating: 4.9,
      deliveryTime: "20-30 min",
      deliveryFee: "Free",
      minOrder: "₦2,000",
    },
    {
      name: "Suya Spot",
      image: "/images/grilled-plantain.jpg",
      cuisine: "Grills & BBQ",
      rating: 4.7,
      deliveryTime: "30-40 min",
      deliveryFee: "₦150",
      minOrder: "₦1,000",
    },
    {
      name: "Royal Feast",
      image: "/images/hero-food-2.jpg",
      cuisine: "Continental & Local",
      rating: 4.6,
      deliveryTime: "35-45 min",
      deliveryFee: "₦250",
      minOrder: "₦2,500",
    },
  ]

  const handleWhatsAppOrder = (restaurantName: string) => {
    const message = `Hi DashBowl! I'd like to order from ${restaurantName}. Can you help me with their menu?`
    window.open(`https://wa.me/?text=${encodeURIComponent(message)}`, "_blank")
  }

  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground text-balance">Featured Restaurants</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Discover the best local restaurants and their signature dishes
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {restaurants.map((restaurant, index) => (
            <Card key={index} className="group hover:shadow-lg transition-all duration-300 overflow-hidden">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={restaurant.image || "/placeholder.svg"}
                  alt={restaurant.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-3 right-3 bg-background/90 backdrop-blur-sm px-2 py-1 rounded-full">
                  <div className="flex items-center space-x-1">
                    <Star className="w-3 h-3 text-yellow-500 fill-current" />
                    <span className="text-xs font-medium">{restaurant.rating}</span>
                  </div>
                </div>
              </div>

              <CardContent className="p-4 space-y-3">
                <div>
                  <h3 className="font-semibold text-foreground text-lg">{restaurant.name}</h3>
                  <p className="text-sm text-muted-foreground">{restaurant.cuisine}</p>
                </div>

                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <div className="flex items-center space-x-1">
                    <Clock className="w-3 h-3" />
                    <span>{restaurant.deliveryTime}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <MapPin className="w-3 h-3" />
                    <span>{restaurant.deliveryFee}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">Min: {restaurant.minOrder}</span>
                  <Button size="sm" onClick={() => handleWhatsAppOrder(restaurant.name)} className="text-xs px-4">
                    Order Now
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button variant="outline" size="lg" className="px-8 bg-transparent">
            View All Restaurants
          </Button>
        </div>
      </div>
    </section>
  )
}
