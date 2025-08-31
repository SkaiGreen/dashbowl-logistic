"use client"

import { useState } from "react"
import Image from "next/image"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Search, Clock, Star, MapPin } from "lucide-react"

export default function MarketplacePage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")

  const categories = ["All", "Restaurants", "Groceries", "Pharmacy", "Convenience"]

  const vendors = [
    {
      name: "Mama Kano Kitchen",
      image: "/images/hero-food-1.jpg",
      category: "Restaurants",
      cuisine: "Traditional Nigerian",
      rating: 4.8,
      reviews: 324,
      deliveryTime: "25-35 min",
      deliveryFee: "₦200",
      minOrder: "₦1,500",
      isOpen: true,
    },
    {
      name: "Jollof Palace",
      image: "/images/jollof-rice.jpg",
      category: "Restaurants",
      cuisine: "Rice & Grills",
      rating: 4.9,
      reviews: 567,
      deliveryTime: "20-30 min",
      deliveryFee: "Free",
      minOrder: "₦2,000",
      isOpen: true,
    },
    {
      name: "Fresh Mart Grocery",
      image: "/grocery-store-fresh-vegetables.png",
      category: "Groceries",
      cuisine: "Fresh Produce & Essentials",
      rating: 4.6,
      reviews: 189,
      deliveryTime: "45-60 min",
      deliveryFee: "₦300",
      minOrder: "₦3,000",
      isOpen: true,
    },
    {
      name: "Suya Spot",
      image: "/images/grilled-plantain.jpg",
      category: "Restaurants",
      cuisine: "Grills & BBQ",
      rating: 4.7,
      reviews: 298,
      deliveryTime: "30-40 min",
      deliveryFee: "₦150",
      minOrder: "₦1,000",
      isOpen: false,
    },
    {
      name: "HealthPlus Pharmacy",
      image: "/modern-pharmacy-medicine-health.png",
      category: "Pharmacy",
      cuisine: "Health & Wellness",
      rating: 4.8,
      reviews: 156,
      deliveryTime: "30-45 min",
      deliveryFee: "₦250",
      minOrder: "₦1,000",
      isOpen: true,
    },
    {
      name: "Royal Feast",
      image: "/images/hero-food-2.jpg",
      category: "Restaurants",
      cuisine: "Continental & Local",
      rating: 4.6,
      reviews: 412,
      deliveryTime: "35-45 min",
      deliveryFee: "₦250",
      minOrder: "₦2,500",
      isOpen: true,
    },
  ]

  const filteredVendors = vendors.filter((vendor) => {
    const matchesCategory = selectedCategory === "All" || vendor.category === selectedCategory
    const matchesSearch =
      vendor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      vendor.cuisine.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const handleWhatsAppOrder = (vendorName: string) => {
    const message = `Hi DashBowl! I'd like to order from ${vendorName}. Can you help me with their menu?`
    window.open(`https://wa.me/?text=${encodeURIComponent(message)}`, "_blank")
  }

  const handleWhatsAppPartner = () => {
    const message =
      "Hi! I'm interested in partnering with DashBowl for my restaurant/store. Can we discuss the details?"
    window.open(`https://wa.me/?text=${encodeURIComponent(message)}`, "_blank")
  }

  return (
    <div className="min-h-screen">
      <Header />

      <main className="py-8">
        <div className="container mx-auto px-4">
          {/* Page Header */}
          <div className="text-center space-y-4 mb-8">
            <h1 className="text-3xl lg:text-4xl font-bold text-foreground text-balance">
              Discover Amazing Food & More Near You
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
              Browse thousands of items from your favorite local restaurants and stores
            </p>
          </div>

          {/* Search and Filters */}
          <div className="space-y-6 mb-8">
            <div className="relative max-w-md mx-auto">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
              <Input
                type="text"
                placeholder="Search restaurants, stores, or dishes..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 py-3 text-base"
              />
            </div>

            <div className="flex flex-wrap justify-center gap-2">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(category)}
                  className="px-4"
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>

          {/* Vendor Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {filteredVendors.map((vendor, index) => (
              <Card key={index} className="group hover:shadow-lg transition-all duration-300 overflow-hidden">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={vendor.image || "/placeholder.svg"}
                    alt={vendor.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-3 left-3">
                    <Badge variant={vendor.isOpen ? "default" : "secondary"}>{vendor.isOpen ? "Open" : "Closed"}</Badge>
                  </div>
                  <div className="absolute top-3 right-3 bg-background/90 backdrop-blur-sm px-2 py-1 rounded-full">
                    <div className="flex items-center space-x-1">
                      <Star className="w-3 h-3 text-yellow-500 fill-current" />
                      <span className="text-xs font-medium">{vendor.rating}</span>
                      <span className="text-xs text-muted-foreground">({vendor.reviews})</span>
                    </div>
                  </div>
                </div>

                <CardContent className="p-4 space-y-3">
                  <div>
                    <h3 className="font-semibold text-foreground text-lg">{vendor.name}</h3>
                    <p className="text-sm text-muted-foreground">{vendor.cuisine}</p>
                  </div>

                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <div className="flex items-center space-x-1">
                      <Clock className="w-3 h-3" />
                      <span>{vendor.deliveryTime}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <MapPin className="w-3 h-3" />
                      <span>{vendor.deliveryFee}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">Min: {vendor.minOrder}</span>
                    <Button
                      size="sm"
                      onClick={() => handleWhatsAppOrder(vendor.name)}
                      disabled={!vendor.isOpen}
                      className="text-xs px-4"
                    >
                      {vendor.isOpen ? "Order Now" : "Closed"}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Partner CTA */}
          <div className="bg-primary/5 rounded-2xl p-8 text-center space-y-4">
            <h2 className="text-2xl font-bold text-foreground">Want to Partner with DashBowl?</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Join hundreds of restaurants and stores already growing their business with DashBowl. Reach more customers
              and increase your sales today.
            </p>
            <Button size="lg" onClick={handleWhatsAppPartner} className="px-8">
              Become a Partner
            </Button>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
