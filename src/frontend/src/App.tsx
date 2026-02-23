import { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Download, Smartphone, Zap, Users, X } from 'lucide-react';
import { SiX, SiFacebook, SiInstagram } from 'react-icons/si';

function App() {
  const [showVideo, setShowVideo] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const handleDownloadClick = () => {
    setShowVideo(true);
    // Play video after a short delay to ensure it's mounted
    setTimeout(() => {
      if (videoRef.current) {
        videoRef.current.play().catch(err => console.error('Video playback failed:', err));
      }
    }, 100);
  };

  const closeVideo = () => {
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
    setShowVideo(false);
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <Zap className="w-6 h-6 text-primary-foreground" />
            </div>
            <span className="text-2xl font-bold tracking-tight">StreetchTok</span>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <a href="#features" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              Features
            </a>
            <a href="#about" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              About
            </a>
            <a href="#contact" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              Contact
            </a>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-20 md:py-32 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-accent/5 to-background pointer-events-none" />
          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-4xl mx-auto text-center space-y-8">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/20 border border-accent/30 text-sm font-medium">
                <Zap className="w-4 h-4 text-accent-foreground" />
                <span>The Next Generation Social Experience</span>
              </div>
              
              <h1 className="text-5xl md:text-7xl font-black tracking-tight leading-tight">
                Connect with the
                <span className="block bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent animate-pulse">
                  Street Culture
                </span>
              </h1>
              
              <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                Experience authentic street content, connect with creators, and discover the pulse of urban culture.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                <Button 
                  size="lg" 
                  className="text-lg px-8 py-6 rounded-2xl shadow-lg hover:shadow-xl transition-all"
                  onClick={handleDownloadClick}
                >
                  <Download className="w-5 h-5 mr-2" />
                  Download Now
                </Button>
                <Button 
                  size="lg" 
                  variant="outline"
                  className="text-lg px-8 py-6 rounded-2xl"
                >
                  Learn More
                </Button>
              </div>

              <div className="flex items-center justify-center gap-8 pt-8 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Users className="w-5 h-5" />
                  <span>10M+ Users</span>
                </div>
                <div className="flex items-center gap-2">
                  <Smartphone className="w-5 h-5" />
                  <span>iOS & Android</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-20 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">Why StreetchTok?</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                The ultimate platform for street culture enthusiasts
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              <div className="bg-card p-8 rounded-3xl border border-border shadow-sm hover:shadow-md transition-shadow">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
                  <Zap className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-2xl font-bold mb-3">Lightning Fast</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Instant content loading and seamless scrolling for the best viewing experience.
                </p>
              </div>

              <div className="bg-card p-8 rounded-3xl border border-border shadow-sm hover:shadow-md transition-shadow">
                <div className="w-14 h-14 rounded-2xl bg-accent/10 flex items-center justify-center mb-6">
                  <Users className="w-7 h-7 text-accent-foreground" />
                </div>
                <h3 className="text-2xl font-bold mb-3">Global Community</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Connect with millions of creators and fans from around the world.
                </p>
              </div>

              <div className="bg-card p-8 rounded-3xl border border-border shadow-sm hover:shadow-md transition-shadow">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
                  <Smartphone className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-2xl font-bold mb-3">Mobile First</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Optimized for mobile with intuitive gestures and smooth animations.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center bg-gradient-to-br from-primary/10 via-accent/10 to-primary/10 rounded-3xl p-12 border border-primary/20">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Ready to Join?
              </h2>
              <p className="text-xl text-muted-foreground mb-8">
                Download StreetchTok today and start exploring the world of street culture.
              </p>
              <Button 
                size="lg" 
                className="text-lg px-10 py-6 rounded-2xl shadow-lg hover:shadow-xl transition-all"
                onClick={handleDownloadClick}
              >
                <Download className="w-5 h-5 mr-2" />
                Get Started Free
              </Button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-card/50 py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                  <Zap className="w-5 h-5 text-primary-foreground" />
                </div>
                <span className="text-xl font-bold">StreetchTok</span>
              </div>
              <p className="text-sm text-muted-foreground">
                The ultimate platform for street culture and urban creativity.
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">Features</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Pricing</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Download</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">About</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Careers</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Connect</h4>
              <div className="flex gap-3">
                <a href="#" className="w-10 h-10 rounded-lg bg-muted hover:bg-accent transition-colors flex items-center justify-center">
                  <SiX className="w-4 h-4" />
                </a>
                <a href="#" className="w-10 h-10 rounded-lg bg-muted hover:bg-accent transition-colors flex items-center justify-center">
                  <SiFacebook className="w-4 h-4" />
                </a>
                <a href="#" className="w-10 h-10 rounded-lg bg-muted hover:bg-accent transition-colors flex items-center justify-center">
                  <SiInstagram className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
            <p>© {new Date().getFullYear()} StreetchTok. All rights reserved.</p>
            <p>
              Built with love using{' '}
              <a 
                href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-foreground transition-colors"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </footer>

      {/* Video Overlay */}
      {showVideo && (
        <div 
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center"
        >
          <button
            onClick={closeVideo}
            className="absolute top-4 right-4 z-10 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-sm flex items-center justify-center transition-colors"
            aria-label="Close video"
          >
            <X className="w-6 h-6 text-white" />
          </button>
          <div className="relative w-full h-full flex items-center justify-center p-4">
            <video
              ref={videoRef}
              src="/assets/v12044gd0000ce2n6p3c77u6cdfvqdk0.mov"
              className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
              controls
              playsInline
              onClick={(e) => e.stopPropagation()}
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
