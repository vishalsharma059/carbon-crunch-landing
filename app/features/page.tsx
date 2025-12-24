import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Shield, Zap, Globe, Lock, TrendingUp, Users } from "lucide-react"

export default function FeaturesPage() {
  return (
    <div className="min-h-screen bg-[#0a0014]">
      <Header />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-32">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full gradient-radial-purple-lg" />
        </div>

        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">Platform Features</h1>
            <p className="text-white/60 text-lg md:text-xl mb-12">
              Everything you need to create, buy, and sell NFTs in one powerful platform
            </p>
          </div>
        </div>
      </section>

      {/* Main Features Grid */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 hover:border-[#8B00FF] transition-colors">
              <div className="w-16 h-16 bg-[#8B00FF] rounded-2xl flex items-center justify-center mb-6">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Secure Transactions</h3>
              <p className="text-white/60 text-lg">
                Industry-leading security with blockchain technology ensures safe and transparent transactions for all
                users.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 hover:border-[#8B00FF] transition-colors">
              <div className="w-16 h-16 bg-[#8B00FF] rounded-2xl flex items-center justify-center mb-6">
                <Zap className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Instant Minting</h3>
              <p className="text-white/60 text-lg">
                Create and mint your NFTs in seconds with our streamlined process and low gas fees.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 hover:border-[#8B00FF] transition-colors">
              <div className="w-16 h-16 bg-[#8B00FF] rounded-2xl flex items-center justify-center mb-6">
                <Globe className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Global Marketplace</h3>
              <p className="text-white/60 text-lg">
                Reach collectors worldwide with our international platform supporting multiple currencies.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 hover:border-[#8B00FF] transition-colors">
              <div className="w-16 h-16 bg-[#8B00FF] rounded-2xl flex items-center justify-center mb-6">
                <Lock className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Smart Contracts</h3>
              <p className="text-white/60 text-lg">
                Automated royalty payments and secure ownership transfers powered by smart contracts.
              </p>
            </div>

            {/* Feature 5 */}
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 hover:border-[#8B00FF] transition-colors">
              <div className="w-16 h-16 bg-[#8B00FF] rounded-2xl flex items-center justify-center mb-6">
                <TrendingUp className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Analytics Dashboard</h3>
              <p className="text-white/60 text-lg">
                Track your collection&apos;s performance with detailed analytics and market insights.
              </p>
            </div>

            {/* Feature 6 */}
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 hover:border-[#8B00FF] transition-colors">
              <div className="w-16 h-16 bg-[#8B00FF] rounded-2xl flex items-center justify-center mb-6">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Community Tools</h3>
              <p className="text-white/60 text-lg">
                Connect with artists and collectors through our built-in social features and forums.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Creator Tools Section */}
      <section className="py-20 md:py-32 relative">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 right-1/4 w-[600px] h-[600px] rounded-full gradient-radial-purple" />
        </div>

        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-12 text-center">
              Powerful Creator Tools
            </h2>

            <div className="space-y-8">
              <div className="flex gap-6 items-start">
                <div className="w-12 h-12 bg-[#8B00FF] rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold text-xl">1</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">Easy Upload Process</h3>
                  <p className="text-white/60">
                    Upload your artwork in multiple formats including images, videos, and 3D models with drag-and-drop
                    simplicity.
                  </p>
                </div>
              </div>

              <div className="flex gap-6 items-start">
                <div className="w-12 h-12 bg-[#8B00FF] rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold text-xl">2</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">Customizable Listings</h3>
                  <p className="text-white/60">
                    Set your own prices, create auctions, and customize your NFT&apos;s metadata and properties.
                  </p>
                </div>
              </div>

              <div className="flex gap-6 items-start">
                <div className="w-12 h-12 bg-[#8B00FF] rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold text-xl">3</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">Royalty Management</h3>
                  <p className="text-white/60">
                    Earn ongoing royalties from secondary sales automatically through smart contracts.
                  </p>
                </div>
              </div>

              <div className="flex gap-6 items-start">
                <div className="w-12 h-12 bg-[#8B00FF] rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold text-xl">4</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">Marketing Support</h3>
                  <p className="text-white/60">
                    Get featured on our homepage and promoted to our community of collectors and enthusiasts.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex justify-center mt-12">
              <Button
                size="lg"
                className="bg-[#8B00FF] hover:bg-[#7000DD] text-white font-semibold px-8 py-6 rounded-full text-base h-auto"
              >
                Start Creating
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
