import Link from "next/link"
import Image from "next/image"
import { Facebook, Twitter, Instagram, Phone, Mail, MapPin } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-muted/30 border-t">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Image src="/images/dashbowl-logo.png" alt="DashBowl" width={32} height={32} className="w-8 h-8" />
              <span className="text-lg font-bold text-primary">DashBowl</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Kano State's premier on-demand delivery marketplace, connecting you with your favorite local restaurants
              and essential services.
            </p>
            <div className="flex space-x-4">
              <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Facebook className="w-5 h-5" />
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Twitter className="w-5 h-5" />
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Instagram className="w-5 h-5" />
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Quick Links</h3>
            <div className="space-y-2">
              <Link
                href="/marketplace"
                className="block text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                Browse Restaurants
              </Link>
              <Link
                href="/services"
                className="block text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                Our Services
              </Link>
              <Link
                href="/partner"
                className="block text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                Become a Partner
              </Link>
              <Link href="/about" className="block text-sm text-muted-foreground hover:text-primary transition-colors">
                About Us
              </Link>
            </div>
          </div>

          {/* Customer Support */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Customer Support</h3>
            <div className="space-y-2">
              <Link
                href="/contact"
                className="block text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                Contact Us
              </Link>
              <Link href="#" className="block text-sm text-muted-foreground hover:text-primary transition-colors">
                Help Center
              </Link>
              <Link href="#" className="block text-sm text-muted-foreground hover:text-primary transition-colors">
                Track Your Order
              </Link>
              <Link href="#" className="block text-sm text-muted-foreground hover:text-primary transition-colors">
                FAQs
              </Link>
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Contact Info</h3>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <MapPin className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                <span className="text-sm text-muted-foreground">First Gate Link 2, Kano State, Nigeria</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-primary flex-shrink-0" />
                <Link
                  href="mailto:dashbowl01@gmail.com"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  dashbowl01@gmail.com
                </Link>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-primary flex-shrink-0" />
                <span className="text-sm text-muted-foreground">Available 24/7</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t mt-8 pt-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-sm text-muted-foreground">© 2024 DashBowl. All rights reserved.</p>
          <div className="flex items-center space-x-4 text-xs text-muted-foreground">
            <Link href="#" className="hover:text-primary transition-colors">
              Privacy Policy
            </Link>
            <Link href="#" className="hover:text-primary transition-colors">
              Terms of Service
            </Link>
            <div className="flex items-center space-x-2">
              <span>Powered by</span>
              <Link href="https://www.greenskai.com" className="text-primary hover:underline">
                The GreenSkai Rewards Program
              </Link>
              <span>|</span>
              <Link href="https://rewards.greenskai.com/" className="text-primary hover:underline">
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
