import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import Image from "next/image"

export default function AboutPage() {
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
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">About NFTme</h1>
            <p className="text-white/60 text-lg md:text-xl mb-12">
              The premier digital marketplace for rare and unique NFT collections
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">Our Mission</h2>
              <p className="text-white/60 text-lg mb-6">
                We believe in empowering artists and creators by providing them with a platform to showcase and sell
                their digital artwork as NFTs.
              </p>
              <p className="text-white/60 text-lg">
                Our marketplace connects collectors with unique pieces from talented artists around the world, creating
                a vibrant community of digital art enthusiasts.
              </p>
            </div>
            <div className="relative rounded-3xl overflow-hidden">
              <Image
                src="/images/community-bg.jpg"
                alt="Our mission"
                width={600}
                height={400}
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 md:py-32 relative">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] rounded-full gradient-radial-purple" />
        </div>

        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            <div>
              <div className="text-5xl md:text-6xl font-bold text-white mb-4">32k+</div>
              <div className="text-white/60 text-lg">Digital Artworks</div>
              <p className="text-white/40 text-sm mt-2">Curated collection of unique pieces</p>
            </div>
            <div>
              <div className="text-5xl md:text-6xl font-bold text-white mb-4">20k+</div>
              <div className="text-white/60 text-lg">Active Auctions</div>
              <p className="text-white/40 text-sm mt-2">Live bidding on exclusive NFTs</p>
            </div>
            <div>
              <div className="text-5xl md:text-6xl font-bold text-white mb-4">10k+</div>
              <div className="text-white/60 text-lg">Verified Artists</div>
              <p className="text-white/40 text-sm mt-2">Talented creators worldwide</p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-4 lg:px-8">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-12 text-center">Our Values</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
              <div className="w-12 h-12 bg-[#8B00FF] rounded-full flex items-center justify-center mb-6">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-4">Authenticity</h3>
              <p className="text-white/60">
                Every piece is verified and authenticated to ensure genuine ownership and value.
              </p>
            </div>

            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
              <div className="w-12 h-12 bg-[#8B00FF] rounded-full flex items-center justify-center mb-6">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-4">Community</h3>
              <p className="text-white/60">
                Building a supportive ecosystem where artists and collectors thrive together.
              </p>
            </div>

            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
              <div className="w-12 h-12 bg-[#8B00FF] rounded-full flex items-center justify-center mb-6">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-4">Innovation</h3>
              <p className="text-white/60">Constantly pushing boundaries with cutting-edge blockchain technology.</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
