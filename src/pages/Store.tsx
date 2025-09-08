import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "../components/ui/avatar";
import { ArrowLeft, Star, MapPin, Clock, Phone, Mail } from "lucide-react";
import Navbar from "./Navbar";
import { Skeleton } from "../components/ui/skeleton";

interface Store {
  id: string;
  name: string;
  description: string;
  owner: string;
  avatar: string;
  rating: number;
  location: string;
  phone: string;
  email: string;
  bio: string;
  instagram: string;
  youtube: string;
  isVerified: boolean;
  instagramReels?: string[];
  youtubeVideos?: string[];
  instagramFollowers?: number;
  youtubeSubscribers?: number;
  facebookFollowers?: number;
  image?: string | string[];
}

interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  description: string;
  category: string;
  stock: number;
}

const Store = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [store, setStore] = useState<Store | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUserAndProducts = async () => {
      try {
        // Fetch user data
        const userRes = await axios.get(`/api/creator/${id}`);
        setStore({
          id: userRes.data._id,
          name: userRes.data.name,
          description: userRes.data.bio || userRes.data.description || "",
          owner: userRes.data.name,
          avatar: userRes.data.avatar || userRes.data.image || (Array.isArray(userRes.data.image) ? userRes.data.image[0] : undefined) || "/placeholder.svg",
          location: `${userRes.data.addressLine1 || ""}, ${userRes.data.city || ""}, ${userRes.data.state || ""}, ${userRes.data.country || ""}, ${userRes.data.zip || ""}`,
          phone: userRes.data.phone || "",
          email: userRes.data.email || "",
          rating: userRes.data.rating || 0,
          // Add any other fields you want to show
          bio: userRes.data.bio,
          instagram: userRes.data.instagram,
          youtube: userRes.data.youtube,
          isVerified: userRes.data.isVerified,
          instagramFollowers: userRes.data.instagramFollowers,
          youtubeSubscribers: userRes.data.youtubeSubscribers,
          facebookFollowers: userRes.data.facebookFollowers,
        });

        // Fetch all products for this creator only
        const ownRes = await axios.get(`/api/creator-products/${id}`);
        const ownProducts = Array.isArray(ownRes.data) ? ownRes.data : [];
        setProducts(ownProducts.map(p => ({
          id: p._id,
          name: p.name,
          price: p.price,
          image: p.image || "/placeholder.svg",
          description: p.description,
          category: p.category,
          stock: p.stock
        })));
      } catch (error) {
        console.error("Error fetching user/products:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchUserAndProducts();
  }, [id]);

  const handleFollow = async (platform: 'instagram' | 'youtube' | 'facebook') => {
    if (!store) return;

    try {
      // Here you would typically make an API call to follow the user on the specified platform
      // For demonstration, we'll just log the action
      console.log(`Following ${store.name} on ${platform}`);

      // Optionally, you can update the local state to reflect the new follower count
      setStore(prevStore => {
        if (!prevStore) return null;
        return {
          ...prevStore,
          [`${platform}Followers`]: (prevStore[`${platform}Followers`] || 0) + 1
        };
      });
    } catch (error) {
      console.error(`Error following on ${platform}:`, error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-brand-neutral">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 py-8">
          <Skeleton className="h-8 w-32 mb-6" />
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1">
              <Skeleton className="h-64 w-full" />
            </div>
            <div className="lg:col-span-2">
              <Skeleton className="h-32 w-full" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-brand-neutral">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 py-8">
        <Button
          variant="ghost"
          onClick={() => navigate(-1)}
          className="mb-6 hover:bg-gray-100"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </Button>

        {store && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
            <Card className="lg:col-span-1">
              <CardHeader className="text-center">
                <Avatar className="w-24 h-24 mx-auto mb-4">
                  {store?.avatar ? (
                    <img src={typeof store.avatar === 'string' ? store.avatar : (Array.isArray(store.avatar) ? store.avatar[0] : '/placeholder.svg')} alt={store.name} className="w-24 h-24 rounded-full object-cover" />
                  ) : (
                    <AvatarFallback>{store && store.name ? store.name.charAt(0) : 'S'}</AvatarFallback>
                  )}
                </Avatar>
                <CardTitle className="text-2xl">{store.name}</CardTitle>
                <div className="flex items-center justify-center gap-1">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <span className="font-semibold">{store.rating}</span>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <MapPin className="w-4 h-4" />
                  {store.location}
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Phone className="w-4 h-4" />
                  {store.phone}
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Mail className="w-4 h-4" />
                  {store.email}
                </div>
              </CardContent>
            </Card>

            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>About {store.name}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 leading-relaxed">{store.bio || "No bio provided."}</p>
                <div className="mt-4">
                  <Badge variant="secondary">Owner: {store.owner}</Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        <div className="mb-8">
          <h3 className="text-xl font-bold mb-4">Social Media</h3>
          <div className="flex gap-6">
            <div>
              <span>Instagram: {store.instagramFollowers ?? 0} followers</span>
              <Button onClick={() => handleFollow('instagram')}>Follow</Button>
            </div>
            <div>
              <span>YouTube: {store.youtubeSubscribers ?? 0} subscribers</span>
              <Button onClick={() => handleFollow('youtube')}>Subscribe</Button>
            </div>
            <div>
              <span>Facebook: {store.facebookFollowers ?? 0} followers</span>
              <Button onClick={() => handleFollow('facebook')}>Follow</Button>
            </div>
          </div>
        </div>

        {store.instagramReels && store.instagramReels.length > 0 && (
          <div className="mb-8">
            <h3 className="text-xl font-bold mb-4">Instagram Reels</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {store.instagramReels.slice(0, 5).map((url, idx) => (
                <iframe key={idx} src={url} className="w-full h-64 rounded" title={`Insta Reel ${idx+1}`} allow="autoplay; encrypted-media" />
              ))}
            </div>
          </div>
        )}

        {store.youtubeVideos && store.youtubeVideos.length > 0 && (
          <div className="mb-8">
            <h3 className="text-xl font-bold mb-4">YouTube Videos</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {store.youtubeVideos.slice(0, 5).map((url, idx) => (
                <iframe key={idx} src={url} className="w-full h-64 rounded" title={`YouTube Video ${idx+1}`} allow="autoplay; encrypted-media" />
              ))}
            </div>
          </div>
        )}

        <div className="mb-8">
          <h3 className="text-xl font-bold text-brand-text mb-6">All Products</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => (
              <Card key={product.id} className="group hover:shadow-lg transition-all duration-300 overflow-hidden">
                <div className="aspect-square overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <CardTitle className="text-lg line-clamp-2">{product.name}</CardTitle>
                    <Badge variant="secondary">{product.category}</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">{product.description}</p>
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-2xl font-bold text-brand-primary">${product.price}</span>
                      <p className="text-xs text-gray-500">{product.stock} in stock</p>
                    </div>
                    <Button
                      onClick={() => navigate(`/checkout/${product.id}`)}
                      className="bg-brand-primary hover:bg-brand-primary/90"
                    >
                      Buy Now
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Store;