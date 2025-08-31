import { Truck, Clock, Shield, Users, Star, MapPin } from "lucide-react"

export function WhyChooseUs() {
  const features = [
    {
      icon: Clock,
      title: "Fast Delivery",
      description: "Average delivery time of 30 minutes or less across Kano State",
    },
    {
      icon: Star,
      title: "Quality Assured",
      description: "Partnered with the best restaurants and verified vendors",
    },
    {
      icon: Shield,
      title: "Reliable Service",
      description: "Secure payments and guaranteed delivery with order tracking",
    },
    {
      icon: Users,
      title: "Local Partners",
      description: "Supporting local businesses and creating job opportunities",
    },
    {
      icon: MapPin,
      title: "Wide Coverage",
      description: "Serving all major areas across Kano State",
    },
    {
      icon: Truck,
      title: "24/7 Support",
      description: "Customer service available around the clock",
    },
  ]

  return (
    <section className="py-16 bg-muted/20">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground text-balance">Why Choose DashBowl?</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            We're committed to providing the best food delivery experience in Kano State
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="text-center space-y-4 p-6 rounded-lg bg-background/50 hover:bg-background transition-colors"
            >
              <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto">
                <feature.icon className="w-8 h-8 text-primary" />
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-semibold text-foreground">{feature.title}</h3>
                <p className="text-muted-foreground text-pretty">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
