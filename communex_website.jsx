import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Users, Calendar, CreditCard, Bell } from "lucide-react";

export default function CommuneX() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-100">
      {/* Header */}
      <header className="flex justify-between items-center p-6 bg-white shadow-md sticky top-0 z-50">
        <h1 className="text-2xl font-bold text-indigo-600">CommuneX</h1>
        <nav className="space-x-6 text-gray-700 font-medium">
          <a href="#features">Features</a>
          <a href="#about">About</a>
          <a href="#pricing">Pricing</a>
          <Button className="rounded-2xl px-6">Get Started</Button>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="text-center py-20">
        <motion.h2 
          initial={{ opacity: 0, y: -20 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-6xl font-bold text-gray-800"
        >
          Smart Community Management, Simplified
        </motion.h2>
        <p className="mt-6 text-lg text-gray-600 max-w-2xl mx-auto">
          CommuneX helps communities manage visitors, staff, payments, events, and communication in one powerful, user-friendly app.
        </p>
        <Button className="mt-8 px-8 py-4 text-lg rounded-2xl">Download Now</Button>
      </section>

      {/* Features */}
      <section id="features" className="py-20 bg-white">
        <h3 className="text-3xl font-bold text-center text-indigo-700 mb-12">Key Features</h3>
        <div className="grid md:grid-cols-4 gap-8 px-10">
          <Card className="rounded-2xl shadow-lg">
            <CardContent className="text-center p-6">
              <Users className="w-12 h-12 mx-auto text-indigo-600" />
              <h4 className="mt-4 font-semibold text-lg">Visitor & Staff Management</h4>
              <p className="text-gray-600 mt-2">Seamlessly track visitors and staff entries with secure digital records.</p>
            </CardContent>
          </Card>
          <Card className="rounded-2xl shadow-lg">
            <CardContent className="text-center p-6">
              <CreditCard className="w-12 h-12 mx-auto text-indigo-600" />
              <h4 className="mt-4 font-semibold text-lg">Payments & Accounting</h4>
              <p className="text-gray-600 mt-2">Easy online payments, expense tracking, and transparent accounts.</p>
            </CardContent>
          </Card>
          <Card className="rounded-2xl shadow-lg">
            <CardContent className="text-center p-6">
              <Calendar className="w-12 h-12 mx-auto text-indigo-600" />
              <h4 className="mt-4 font-semibold text-lg">Event & Facility Booking</h4>
              <p className="text-gray-600 mt-2">Book community halls, gyms, and events instantly from the app.</p>
            </CardContent>
          </Card>
          <Card className="rounded-2xl shadow-lg">
            <CardContent className="text-center p-6">
              <Bell className="w-12 h-12 mx-auto text-indigo-600" />
              <h4 className="mt-4 font-semibold text-lg">Announcements & Chat</h4>
              <p className="text-gray-600 mt-2">Stay updated with community news and chat securely with members.</p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 bg-gradient-to-r from-indigo-100 to-purple-100">
        <h3 className="text-3xl font-bold text-center text-indigo-700 mb-12">Pricing Plans</h3>
        <div className="flex justify-center gap-10 flex-wrap px-6">
          <Card className="rounded-2xl shadow-xl w-80">
            <CardContent className="text-center p-8">
              <h4 className="font-bold text-xl">Free Trial</h4>
              <p className="text-gray-600 mt-2">Try all features for 14 days.</p>
              <p className="mt-6 text-3xl font-bold">₹0</p>
              <Button className="mt-6 w-full rounded-2xl">Start Free</Button>
            </CardContent>
          </Card>
          <Card className="rounded-2xl shadow-xl w-80">
            <CardContent className="text-center p-8">
              <h4 className="font-bold text-xl">Standard</h4>
              <p className="text-gray-600 mt-2">Perfect for small communities.</p>
              <p className="mt-6 text-3xl font-bold">₹499/mo</p>
              <Button className="mt-6 w-full rounded-2xl">Choose Plan</Button>
            </CardContent>
          </Card>
          <Card className="rounded-2xl shadow-xl w-80">
            <CardContent className="text-center p-8">
              <h4 className="font-bold text-xl">Premium</h4>
              <p className="text-gray-600 mt-2">Advanced tools for large communities.</p>
              <p className="mt-6 text-3xl font-bold">₹999/mo</p>
              <Button className="mt-6 w-full rounded-2xl">Choose Plan</Button>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-indigo-900 text-white text-center py-8 mt-10">
        <p>© 2025 CommuneX. All rights reserved.</p>
      </footer>
    </div>
  );
}
