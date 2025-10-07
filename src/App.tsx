import { useState } from 'react';
import { Upload, Sparkles, User, MessageCircle, X } from 'lucide-react';

function App() {
  const [isDragging, setIsDragging] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = () => setUploadedImage(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => setUploadedImage(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const sampleRecommendations = [
    { id: 1, name: 'Floral Summer Dress', price: '$89.99', image: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=400' },
    { id: 2, name: 'Chic Blazer Set', price: '$129.99', image: 'https://images.pexels.com/photos/1055691/pexels-photo-1055691.jpeg?auto=compress&cs=tinysrgb&w=400' },
    { id: 3, name: 'Casual Denim Look', price: '$79.99', image: 'https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg?auto=compress&cs=tinysrgb&w=400' },
    { id: 4, name: 'Elegant Evening Gown', price: '$199.99', image: 'https://images.pexels.com/photos/1721558/pexels-photo-1721558.jpeg?auto=compress&cs=tinysrgb&w=400' },
    { id: 5, name: 'Street Style Outfit', price: '$94.99', image: 'https://images.pexels.com/photos/1462637/pexels-photo-1462637.jpeg?auto=compress&cs=tinysrgb&w=400' },
    { id: 6, name: 'Boho Maxi Dress', price: '$109.99', image: 'https://images.pexels.com/photos/1631181/pexels-photo-1631181.jpeg?auto=compress&cs=tinysrgb&w=400' },
  ];

  return (
    <div className="min-h-screen bg-[#FADADD]">
      {/* Navbar */}
      <nav className="bg-[#FADADD] shadow-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <Sparkles className="w-7 h-7 text-white" />
              <h1 className="text-2xl font-semibold tracking-tight text-white" style={{ fontFamily: 'Poppins, sans-serif' }}>
                Fashion <span className="font-bold">Buddy</span>
              </h1>
            </div>
            <div className="hidden md:flex space-x-8 items-center">
              <a href="#home" className="text-white hover:text-gray-100 transition-colors font-medium">Home</a>
              <a href="#try" className="text-white hover:text-gray-100 transition-colors font-medium">Try Now</a>
              <a href="#about" className="text-white hover:text-gray-100 transition-colors font-medium">About</a>
              <button className="p-2 rounded-full hover:bg-white/20 transition-colors">
                <User className="w-5 h-5 text-white" />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative h-[600px] overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/1466856/pexels-photo-1466856.jpeg?auto=compress&cs=tinysrgb&w=1200"
            alt="Fashion Model"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-transparent"></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-6 h-full flex items-center">
          <div className="text-white max-w-2xl">
            <h2 className="text-5xl md:text-6xl font-bold mb-6 leading-tight" style={{ fontFamily: 'Poppins, sans-serif' }}>
              Your AI Fashion Companion
            </h2>
            <p className="text-xl md:text-2xl mb-8 text-gray-100">
              Upload a look, get similar styles instantly.
            </p>
            <a href="#try">
              <button className="bg-sky-400 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-sky-500 transition-all transform hover:scale-105 shadow-lg">
                Try It Now
              </button>
            </a>
          </div>
        </div>
      </section>

      {/* Upload Section */}
      <section id="try" className="py-20 bg-[#FADADD]">
        <div className="max-w-4xl mx-auto px-6">
          <h3 className="text-4xl font-bold text-center mb-4 text-gray-800" style={{ fontFamily: 'Poppins, sans-serif' }}>
            Upload Your Style
          </h3>
          <p className="text-center text-gray-600 mb-12 text-lg">
            Let our AI find the perfect matches for your fashion taste
          </p>

          <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={`bg-white rounded-3xl p-16 border-4 border-dashed transition-all ${
              isDragging ? 'border-sky-400 bg-sky-50' : 'border-sky-300'
            } hover:border-sky-400 hover:shadow-xl`}
          >
            <div className="flex flex-col items-center justify-center space-y-6">
              {uploadedImage ? (
                <div className="relative">
                  <img src={uploadedImage} alt="Uploaded" className="max-h-64 rounded-2xl shadow-lg" />
                  <button
                    onClick={() => setUploadedImage(null)}
                    className="absolute -top-3 -right-3 bg-sky-400 text-white p-2 rounded-full hover:bg-sky-500 transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              ) : (
                <>
                  <div className="w-24 h-24 bg-sky-400 rounded-full flex items-center justify-center">
                    <Upload className="w-12 h-12 text-white" />
                  </div>
                  <div className="text-center">
                    <p className="text-xl font-semibold text-gray-800 mb-2">
                      Drop your outfit image here
                    </p>
                    <p className="text-gray-500 mb-4">or click to browse from your device</p>
                    <label className="cursor-pointer">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleFileInput}
                        className="hidden"
                      />
                      <span className="inline-block bg-sky-400 text-white px-6 py-3 rounded-full font-semibold hover:bg-sky-500 transition-colors">
                        Browse Files
                      </span>
                    </label>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Recommendations Section */}
      <section className="py-20 bg-[#FADADD]">
        <div className="max-w-7xl mx-auto px-6">
          <h3 className="text-4xl font-bold text-center mb-4 text-gray-800" style={{ fontFamily: 'Poppins, sans-serif' }}>
            Recommended For You
          </h3>
          <p className="text-center text-gray-600 mb-12 text-lg">
            Curated styles that match your aesthetic
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {sampleRecommendations.map((item) => (
              <div key={item.id} className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2">
                <div className="aspect-[3/4] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <h4 className="text-lg font-semibold text-gray-800 mb-2">{item.name}</h4>
                  <p className="text-2xl font-bold text-sky-500 mb-4">{item.price}</p>
                  <button className="w-full bg-sky-400 text-white py-3 rounded-full font-semibold hover:bg-sky-500 transition-all">
                    View Similar
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-[#FADADD]">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h3 className="text-4xl font-bold mb-6 text-gray-800" style={{ fontFamily: 'Poppins, sans-serif' }}>
            About Fashion Buddy
          </h3>
          <p className="text-lg text-gray-600 leading-relaxed">
            Fashion Buddy is your personal AI stylist, helping you discover similar styles and elevate your wardrobe.
            Simply upload any outfit photo and let our intelligent algorithm find matching pieces tailored to your taste.
            Whether you're looking for everyday casual or special occasion elegance, we've got you covered.
          </p>
        </div>
      </section>

      {/* Chat Assistant */}
      {chatOpen && (
        <div className="fixed bottom-24 right-6 w-96 bg-white rounded-3xl shadow-2xl overflow-hidden z-50">
          <div className="bg-sky-400 text-white p-6 flex justify-between items-center">
            <div>
              <h4 className="font-semibold text-lg">AI Stylist</h4>
              <p className="text-sm text-sky-100">Ask me anything about fashion</p>
            </div>
            <button onClick={() => setChatOpen(false)} className="hover:bg-sky-500 p-2 rounded-full transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>
          <div className="p-6 h-96 overflow-y-auto">
            <div className="space-y-4">
              <div className="bg-[#F3F3F3] p-4 rounded-2xl rounded-tl-none">
                <p className="text-gray-700">Hi! I'm your AI fashion assistant. How can I help you today?</p>
              </div>
            </div>
          </div>
          <div className="p-4 border-t border-gray-200">
            <input
              type="text"
              placeholder="Type your message..."
              className="w-full px-4 py-3 rounded-full border border-gray-300 focus:outline-none focus:border-sky-400"
            />
          </div>
        </div>
      )}

      <button
        onClick={() => setChatOpen(!chatOpen)}
        className="fixed bottom-6 right-6 w-16 h-16 bg-sky-400 rounded-full flex items-center justify-center shadow-2xl hover:bg-sky-500 transition-all transform hover:scale-110 z-50"
      >
        <MessageCircle className="w-7 h-7 text-white" />
      </button>

      {/* Footer */}
      <footer className="bg-sky-400 text-white py-8">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-sm">
            © 2025 Fashion Buddy. Designed with love.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
