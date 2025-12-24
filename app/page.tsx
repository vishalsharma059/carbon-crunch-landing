import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import { Clock, Eye, Heart } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#0a0014] text-white">
      <Header />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 right-1/4 w-[800px] h-[800px] md:w-[1200px] md:h-[1200px] rounded-full gradient-radial-purple-lg opacity-80" />
        </div>

        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left Content */}
            <div>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-[1.1]">
                Discover Rare
                <br />
                Collections Of
                <br />
                Art & NFT's
              </h1>
              <p className="text-white/60 text-lg mb-10 max-w-md leading-relaxed">
                Digital marketplace for crypto collectibles & crypto Digital Art NFTs
              </p>
              <Button
                size="lg"
                className="bg-[#8B00FF] hover:bg-[#7000DD] text-white font-bold px-10 py-7 rounded-full text-base h-auto shadow-lg shadow-[#8B00FF]/30 transition-all hover:shadow-[#8B00FF]/50"
              >
                EXPLORE
              </Button>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-12 mt-20">
                <div>
                  <div className="text-4xl md:text-5xl font-bold text-white mb-2">32k+</div>
                  <div className="text-white/60 text-sm">Artworks</div>
                </div>
                <div>
                  <div className="text-4xl md:text-5xl font-bold text-white mb-2">20k+</div>
                  <div className="text-white/60 text-sm">Auction</div>
                </div>
                <div>
                  <div className="text-4xl md:text-5xl font-bold text-white mb-2">10k+</div>
                  <div className="text-white/60 text-sm">Artists</div>
                </div>
              </div>
            </div>

            {/* Right Content - NFT Card */}
            <div className="relative">
              <div className="relative z-10 transform hover:scale-105 transition-transform duration-300">
                <Image
                  src="/images/hero-nft.jpg"
                  alt="Featured NFT"
                  width={600}
                  height={700}
                  className="w-full h-auto rounded-3xl shadow-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bitcoin Art Work Section */}
      <section className="relative py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[900px] h-[900px] rounded-full gradient-radial-purple-lg opacity-70" />
        </div>

        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left - Image */}
            <div className="relative">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl transform hover:scale-105 transition-transform duration-300">
                <Image
                  src="/images/bitcoin-artwork.jpg"
                  alt="Bitcoin Art Work"
                  width={600}
                  height={700}
                  className="w-full h-auto"
                />
              </div>
            </div>

            {/* Right - Content */}
            <div>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
                Bitcoin
                <br />
                Art Work
              </h2>
              <p className="text-white/60 mb-3">
                Created By <span className="text-[#8B00FF]">@anderson_diana</span>
              </p>

              {/* Auction Details */}
              <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 mb-6 border border-white/10">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-white/60" />
                    <span className="text-white/60 text-sm">Auction ending in</span>
                  </div>
                </div>
                <div className="grid grid-cols-4 gap-4 mb-6">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-white">13</div>
                    <div className="text-white/60 text-xs">Hours</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-white">50</div>
                    <div className="text-white/60 text-xs">mins</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-white">02</div>
                    <div className="text-white/60 text-xs">secs</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-white">14</div>
                    <div className="text-white/60 text-xs">ms</div>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-white/60 text-sm mb-1">Current bid</div>
                    <div className="text-2xl font-bold text-white">1.09 ETH</div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-4 text-white/60">
                      <div className="flex items-center gap-1">
                        <Eye className="w-4 h-4" />
                        <span className="text-sm">18</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Heart className="w-4 h-4" />
                        <span className="text-sm">57</span>
                      </div>
                      <span className="text-sm">14</span>
                    </div>
                  </div>
                </div>
              </div>

              <Button className="bg-white text-[#0a0014] hover:bg-white/90 font-semibold px-8 py-6 rounded-full text-base h-auto w-full md:w-auto">
                Place Bid →
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Trending This Week Section */}
      <section className="py-20 md:py-32 relative overflow-hidden">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Trending This Week</h2>
            <p className="text-white/60 max-w-2xl">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et
              dolore magna aliqua.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Card 1 */}
            <div className="group cursor-pointer">
              <div className="relative rounded-2xl overflow-hidden mb-4">
                <Image
                  src="/images/trending-1.jpg"
                  alt="Sebastian artwork"
                  width={400}
                  height={400}
                  className="w-full h-auto transition-transform group-hover:scale-105"
                />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-white font-semibold text-lg">Sebastian</h3>
                  <p className="text-white/60 text-sm">Artist</p>
                </div>
                <div className="text-right">
                  <div className="text-white font-semibold">3.09 ETH</div>
                </div>
              </div>
            </div>

            {/* Card 2 */}
            <div className="group cursor-pointer">
              <div className="relative rounded-2xl overflow-hidden mb-4">
                <Image
                  src="/images/trending-2.jpg"
                  alt="Farhat Deniz artwork"
                  width={400}
                  height={400}
                  className="w-full h-auto transition-transform group-hover:scale-105"
                />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-white font-semibold text-lg">Farhat Deniz</h3>
                  <p className="text-white/60 text-sm">Artist</p>
                </div>
                <div className="text-right">
                  <div className="text-white font-semibold">2.50 ETH</div>
                </div>
              </div>
            </div>

            {/* Card 3 */}
            <div className="group cursor-pointer">
              <div className="relative rounded-2xl overflow-hidden mb-4">
                <Image
                  src="/images/trending-3.jpg"
                  alt="Javier Miranda artwork"
                  width={400}
                  height={400}
                  className="w-full h-auto transition-transform group-hover:scale-105"
                />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-white font-semibold text-lg">Javier Miranda</h3>
                  <p className="text-white/60 text-sm">Artist</p>
                </div>
                <div className="text-right">
                  <div className="text-white font-semibold">1.85 ETH</div>
                </div>
              </div>
            </div>

            {/* Card 4 */}
            <div className="group cursor-pointer">
              <div className="relative rounded-2xl overflow-hidden mb-4">
                <Image
                  src="/images/trending-4.jpg"
                  alt="Polina Kenderkhova artwork"
                  width={400}
                  height={400}
                  className="w-full h-auto transition-transform group-hover:scale-105"
                />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-white font-semibold text-lg">Polina Kenderkhova</h3>
                  <p className="text-white/60 text-sm">Artist</p>
                </div>
                <div className="text-right">
                  <div className="text-white font-semibold">4.20 ETH</div>
                </div>
              </div>
            </div>

            {/* Card 5 */}
            <div className="group cursor-pointer">
              <div className="relative rounded-2xl overflow-hidden mb-4">
                <Image
                  src="/images/trending-5.jpg"
                  alt="Manu Flikuten artwork"
                  width={400}
                  height={400}
                  className="w-full h-auto transition-transform group-hover:scale-105"
                />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-white font-semibold text-lg">Manu Flikuten</h3>
                  <p className="text-white/60 text-sm">Artist</p>
                </div>
                <div className="text-right">
                  <div className="text-white font-semibold">3.75 ETH</div>
                </div>
              </div>
            </div>

            {/* Card 6 */}
            <div className="group cursor-pointer">
              <div className="relative rounded-2xl overflow-hidden mb-4">
                <Image
                  src="/images/trending-6.jpg"
                  alt="Erick Butler artwork"
                  width={400}
                  height={400}
                  className="w-full h-auto transition-transform group-hover:scale-105"
                />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-white font-semibold text-lg">Erick Butler</h3>
                  <p className="text-white/60 text-sm">Artist</p>
                </div>
                <div className="text-right">
                  <div className="text-white font-semibold">2.95 ETH</div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-center mt-12">
            <Button
              variant="outline"
              className="bg-white text-[#0a0014] hover:bg-white/90 font-semibold px-8 py-6 rounded-full text-base h-auto"
            >
              Explore More →
            </Button>
          </div>
        </div>
      </section>

      {/* Popular Artists Section */}
      <section className="py-20 md:py-32 relative">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex items-center justify-between mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-white">Popular Artists</h2>
            <Button
              variant="outline"
              className="bg-white text-[#0a0014] hover:bg-white/90 font-semibold px-6 py-3 rounded-full text-sm h-auto hidden md:inline-flex"
            >
              View All Artists →
            </Button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {/* Artist 1 */}
            <div className="text-center group cursor-pointer">
              <div className="relative w-24 h-24 md:w-32 md:h-32 mx-auto mb-4">
                <Image
                  src="/images/artist-1.jpg"
                  alt="Farhat Deniz"
                  width={128}
                  height={128}
                  className="w-full h-full rounded-full object-cover border-4 border-[#8B00FF] transition-transform group-hover:scale-105"
                />
              </div>
              <h3 className="text-white font-semibold text-lg">Farhat Deniz</h3>
            </div>

            {/* Artist 2 */}
            <div className="text-center group cursor-pointer">
              <div className="relative w-24 h-24 md:w-32 md:h-32 mx-auto mb-4">
                <Image
                  src="/images/artist-2.jpg"
                  alt="Sebastian"
                  width={128}
                  height={128}
                  className="w-full h-full rounded-full object-cover border-4 border-[#8B00FF] transition-transform group-hover:scale-105"
                />
              </div>
              <h3 className="text-white font-semibold text-lg">Sebastian</h3>
            </div>

            {/* Artist 3 */}
            <div className="text-center group cursor-pointer">
              <div className="relative w-24 h-24 md:w-32 md:h-32 mx-auto mb-4">
                <Image
                  src="/images/artist-3.jpg"
                  alt="Javier Miranda"
                  width={128}
                  height={128}
                  className="w-full h-full rounded-full object-cover border-4 border-[#8B00FF] transition-transform group-hover:scale-105"
                />
              </div>
              <h3 className="text-white font-semibold text-lg">Javier Miranda</h3>
            </div>

            {/* Artist 4 */}
            <div className="text-center group cursor-pointer">
              <div className="relative w-24 h-24 md:w-32 md:h-32 mx-auto mb-4">
                <Image
                  src="/images/artist-4.jpg"
                  alt="Erick Butler"
                  width={128}
                  height={128}
                  className="w-full h-full rounded-full object-cover border-4 border-[#8B00FF] transition-transform group-hover:scale-105"
                />
              </div>
              <h3 className="text-white font-semibold text-lg">Erick Butler</h3>
            </div>
          </div>

          <div className="flex justify-center mt-8 md:hidden">
            <Button
              variant="outline"
              className="bg-white text-[#0a0014] hover:bg-white/90 font-semibold px-6 py-3 rounded-full text-sm h-auto"
            >
              View All Artists →
            </Button>
          </div>
        </div>
      </section>

      {/* Join Community Section */}
      <section className="py-20 md:py-32 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/4 w-[1200px] h-[1000px] rounded-full gradient-radial-purple-lg opacity-70" />
        </div>

        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left - Image */}
            <div className="relative rounded-3xl overflow-hidden">
              <Image
                src="/images/community-bg.jpg"
                alt="Join the community"
                width={600}
                height={600}
                className="w-full h-auto"
              />
            </div>

            {/* Right - Content */}
            <div>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-[1.1]">
                <span className="block text-balance">Join The Community</span>
                <span className="block text-balance">And Get The Best NFT</span>
                <span className="block text-balance">Collection</span>
              </h2>
              <Button
                size="lg"
                className="bg-[#8B00FF] hover:bg-[#7000DD] text-white font-bold px-10 py-7 rounded-full text-base h-auto shadow-lg shadow-[#8B00FF]/30 transition-all hover:shadow-[#8B00FF]/50"
              >
                JOIN COMMUNITY
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
