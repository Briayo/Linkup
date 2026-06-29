import type { Metadata } from "next";
import { ClerkProvider } from "@clerk/nextjs";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";  
import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";
// 🔑 Step 1: Import the Toaster component
import { Toaster } from "react-hot-toast";

export const metadata: Metadata = {
  title: "Socially",
  description: "A modern social media application powered by Next.js",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <html lang="en" suppressHydrationWarning>
        <head />
        <body className={`${GeistSans.variable} ${GeistMono.variable} antialiased`}>
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            {/* This wrapper div is what dynamically reads the light/dark background change */}
            <div className="min-h-screen bg-background text-foreground transition-colors duration-300">
              <Navbar />
              <main className="py-8">
                {/* container to center the content*/}
                <div className="max-w-7xl mx-auto px-4">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                    <div className="hidden lg:block lg:col-span-3">
                      <Sidebar />
                    </div>
                    <div className="lg:col-span-9">{children}</div>
                  </div>
                </div>
              </main>
            </div>
            
            {/* 🔑 Step 2: Render the global Toaster portal near the root level */}
            <Toaster 
              position="top-center" 
              toastOptions={{
                // Optional styling to make it mesh beautifully with shadcn/dark themes
                className: "bg-background text-foreground border border-border",
              }} 
            />
          </ThemeProvider>
        </body>
      </html>
    </ClerkProvider>
  );
}