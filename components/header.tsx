"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Menu } from "lucide-react"

export function Header() {
  const [isSignUpOpen, setIsSignUpOpen] = useState(false)

  return (
    <header className="bg-background border-b border-border px-4 py-3">
      <div className="flex items-center justify-between max-w-7xl mx-auto">
        {/* Hamburger Menu */}
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="text-foreground hover:bg-muted">
              <Menu className="h-5 w-5" />
              <span className="sr-only">Open menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-80">
            <nav className="flex flex-col space-y-4 mt-8">
              <a href="#" className="text-lg font-medium hover:text-accent transition-colors">
                Home
              </a>
              <a href="#" className="text-lg font-medium hover:text-accent transition-colors">
                Politics
              </a>
              <a href="#" className="text-lg font-medium hover:text-accent transition-colors">
                Culture
              </a>
              <a href="#" className="text-lg font-medium hover:text-accent transition-colors">
                Business
              </a>
              <a href="#" className="text-lg font-medium hover:text-accent transition-colors">
                Sports
              </a>
              <a href="#" className="text-lg font-medium hover:text-accent transition-colors">
                Weather
              </a>
            </nav>
          </SheetContent>
        </Sheet>

        {/* Logo */}
        <h1 className="text-accent [text-shadow:_1px_1px_0px_black] font-bold text-xl tracking-wide" style={{ fontFamily: "var(--font-heading)" }}>
          BUCURESTI CITY NEWS
        </h1>

        {/* Sign Up Button */}
        <Dialog open={isSignUpOpen} onOpenChange={setIsSignUpOpen}>
          <DialogTrigger asChild>
            <Button
              variant="outline"
              className="border-accent text-accent hover:bg-accent hover:text-accent-foreground bg-transparent"
            >
              SIGN UP
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Sign Up for City News</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" placeholder="Enter your email" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input id="password" type="password" placeholder="Create a password" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input id="name" type="text" placeholder="Enter your full name" />
              </div>
              <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">Create Account</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </header>
  )
}
