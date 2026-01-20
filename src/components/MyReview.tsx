import { FaTelegramPlane, FaDiscord } from "react-icons/fa";
import {
  FaWhatsapp,
  FaRegUserCircle,
  FaStar,
  FaStarHalf,
} from "react-icons/fa";
import React, { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

// Helper function to get random realistic timestamps
const getRandomTimestamp = () => {
  const timeOptions = [
    "5 minutes ago",
    "12 minutes ago",
    "35 minutes ago",
    "1 hour ago",
    "3 hours ago",
    "8 hours ago",
    "Yesterday",
    "2 days ago",
    "4 days ago",
    "1 week ago",
    "2 weeks ago",
    "3 weeks ago",
    "1 month ago",
    "2 months ago",
    "3 months ago",
  ];
  return timeOptions[Math.floor(Math.random() * timeOptions.length)];
};

// Helper function to format timestamp for display
const formatTimestamp = (timestamp: string) => {
  if (typeof timestamp === "string" && timestamp.includes("ago")) {
    return timestamp;
  }

  const date = new Date(timestamp);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / (1000 * 60));
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffMins < 1) return "Just now";
  if (diffMins < 60) return `${diffMins} minute${diffMins > 1 ? "s" : ""} ago`;
  if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? "s" : ""} ago`;
  if (diffDays === 1) return "Yesterday";
  if (diffDays < 7) return `${diffDays} days ago`;
  if (diffDays < 30)
    return `${Math.floor(diffDays / 7)} week${Math.floor(diffDays / 7) > 1 ? "s" : ""} ago`;
  if (diffDays < 365)
    return `${Math.floor(diffDays / 30)} month${Math.floor(diffDays / 30) > 1 ? "s" : ""} ago`;
  return `${Math.floor(diffDays / 365)} year${Math.floor(diffDays / 365) > 1 ? "s" : ""} ago`;
};

// Hardcoded original reviews
const initialReviews = [
  {
    name: "Avery Collins",
    review:
      "My account was delivered incredibly fast, and everything worked just as described. Great experience!",
    stars: 5,
    timestamp: "1 day ago",
  },
  {
    name: "Carlos Rivera",
    review:
      "Reasonable pricing and quick service. I would definitely use this again.",
    stars: 4,
    timestamp: "2 days ago",
  },
  {
    name: "Brandon Miller",
    review:
      "Hands down the best provider I’ve used. Received my Snapchat account almost instantly.",
    stars: 5,
    timestamp: "1 week ago",
  },
  {
    name: "Natalie",
    review:
      "The process was super smooth and easy to follow. Everything worked perfectly.",
    stars: 4,
    timestamp: "2 weeks ago",
  },
  {
    name: "Marcus Bennett",
    review:
      "Delivery was quick, and when I had a small login issue, support helped me right away.",
    stars: 4,
    timestamp: "3 weeks ago",
  },
  {
    name: "Diego Martinez",
    review:
      "I wasn’t sure at first, but this service turned out to be very reliable. Fast and fair pricing.",
    stars: 5,
    timestamp: "1 month ago",
  },
  {
    name: "Camila",
    review: "Everything went smoothly, no problems at all.",
    stars: 4,
    timestamp: "1 month ago",
  },
  {
    name: "Jordan",
    review:
      "The account worked flawlessly, and I even received helpful security tips. Really appreciated that.",
    stars: 5,
    timestamp: "2 months ago",
  },
  {
    name: "Valentina Perez",
    review:
      "Fast delivery, but I hope they add more payment methods in the future.",
    stars: 4,
    timestamp: "2 months ago",
  },
  {
    name: "Nathan Carter",
    review:
      "I’ve already recommended this service to others. Fast, affordable, and trustworthy.",
    stars: 5,
    timestamp: "3 months ago",
  },
  {
    name: "Grace Turner",
    review:
      "Got my Twitter account within minutes and logged in right away. Excellent service.",
    stars: 5,
    timestamp: "3 months ago",
  },
  {
    name: "Ryan Adams",
    review:
      "I was hesitant at first, but everything worked perfectly. Very happy with my purchase.",
    stars: 4,
    timestamp: "4 months ago",
  },
  {
    name: "Lena Parker",
    review:
      "Quick delivery and clear instructions. Setting up was completely stress-free.",
    stars: 4,
    timestamp: "4 months ago",
  },
  {
    name: "Derek",
    review:
      "I wish I had found this service sooner! It saved me so much time.",
    stars: 5,
    timestamp: "4 months ago",
  },
  {
    name: "Brianna Scott",
    review:
      "Best experience I’ve had buying an account. Fast and straightforward.",
    stars: 5,
    timestamp: "5 months ago",
  },
  {
    name: "Malik",
    review:
      "Overall good service. Delivery was quick, though support took a little longer to reply.",
    stars: 4,
    timestamp: "5 months ago",
  },
];


export const MyReview = () => {
  const [reviews, setReviews] = useState(initialReviews);
  const [newReview, setNewReview] = useState({
    name: "",
    review: "",
    stars: 0,
  });

  const loadUserReviews = () => {
    const storedReviews = localStorage.getItem("userReviews");
    if (storedReviews) {
      try {
        const parsedReviews = JSON.parse(storedReviews);
        if (Array.isArray(parsedReviews)) {
          setReviews([...initialReviews, ...parsedReviews]);
        }
      } catch (error) {
        console.error("Failed to parse reviews from localStorage:", error);
      }
    } else {
      setReviews(initialReviews);
    }
  };

  useEffect(() => {
    loadUserReviews();
  }, []);

  useEffect(() => {
    const handleStorageChange = (event: StorageEvent) => {
      if (event.key === "userReviews") {
        loadUserReviews();
      }
    };

    window.addEventListener("storage", handleStorageChange);
    return () => {
      window.removeEventListener("storage", handleStorageChange);
    };
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newReview.name.trim() && newReview.review.trim()) {
      const reviewWithTimestamp = {
        ...newReview,
        timestamp: new Date().toISOString(),
      };

      const newReviews = [...reviews, reviewWithTimestamp];
      const userOnlyReviews = newReviews.slice(initialReviews.length);

      localStorage.setItem("userReviews", JSON.stringify(userOnlyReviews));
      setReviews(newReviews);

      setNewReview({ name: "", review: "", stars: 0 });
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0D14] text-white">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/25 via-violet-500/20 to-indigo-600/15 blur-3xl" />

        <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-6xl lg:text-7xl font-black mb-6 tracking-tight bg-gradient-to-r from-indigo-400 to-violet-500 bg-clip-text text-transparent">
              XBorgMedia
            </h1>

            <p className="text-xl lg:text-2xl text-gray-300 mb-8 leading-relaxed max-w-3xl mx-auto">
              Premium TikTok, Twitter, and Snapchat accounts for sale
            </p>

            <div className="inline-flex items-center gap-2 bg-indigo-500 text-white px-6 py-3 rounded-full font-semibold shadow-lg">
              Join our happy customers who trust us!
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section className="py-20 bg-[#101523]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-6 tracking-tight">
              Contact{" "}
              <span className="bg-gradient-to-r from-indigo-400 to-violet-500 bg-clip-text text-transparent">
                Us
              </span>
            </h2>

            <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8 leading-relaxed">
              Contact us now through Discord, Telegram, or WhatsApp
              to select your best account.
            </p>

            <div className="inline-flex items-center gap-2 bg-indigo-500 text-white px-8 py-4 rounded-2xl font-bold text-lg shadow-lg">
              Delivery within 5 - 7 minutes after payment!
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <ContactCard
              icon={<FaTelegramPlane className="w-10 h-10" />}
              title="Telegram"
              contact="Xborgmedia"
              color="from-indigo-500 to-blue-500"
              delay="0s"
            />
            <ContactCard
              icon={<FaWhatsapp className="w-10 h-10" />}
              title="WhatsApp"
              contact="https://wa.link/qzg2s8"
              color="from-indigo-500 to-emerald-500"
              delay="0.2s"
            />
            <ContactCard
              icon={<FaDiscord className="w-10 h-10" />}
              title="Discord"
              contact="xborgmedia"
              color="from-indigo-500 to-violet-500"
              delay="0.4s"
            />
          </div>
        </div>
      </section>

      {/* REVIEWS SECTION */}
      <section className="py-20 bg-[#0A0D14]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-6 tracking-tight">
              Customer{" "}
              <span className="bg-gradient-to-r from-indigo-400 to-violet-500 bg-clip-text text-transparent">
                Reviews
              </span>
            </h2>

            <p className="text-xl text-gray-300 mb-8">
              Don't take our word for it, read what our customers have to say!
            </p>

            <div className="flex justify-center items-center gap-4 mb-8">
              <StarRating rating={4.8} size="large" />
              <div className="text-2xl font-bold text-white">4.3/5</div>
            </div>

            <p className="text-gray-400">
              Based on {reviews.length} reviews
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 mb-20 max-w-7xl mx-auto">
            {reviews.map((review, idx) => (
              <Card
                key={idx}
                className="p-6 bg-[#141A2A] border border-white/10 rounded-2xl"
              >
                <div className="flex items-center mb-4">
                  <FaRegUserCircle className="w-12 h-12 text-gray-400" />
                  <div className="ml-4 flex-1">
                    <div className="flex items-center justify-between">
                      <h4 className="text-lg font-semibold text-white">
                        {review.name}
                      </h4>
                      <span className="text-xs text-gray-400 bg-white/5 px-2 py-1 rounded-full">
                        {formatTimestamp(review.timestamp)}
                      </span>
                    </div>
                    <StarRating rating={review.stars} />
                  </div>
                </div>
                <p className="text-gray-300 leading-relaxed">
                  {review.review}
                </p>
              </Card>
            ))}
          </div>

          {/* NEW REVIEW FORM */}
          <div className="max-w-2xl mx-auto">
            <Card className="p-8 bg-[#141A2A] border border-white/10 rounded-2xl">
              <h3 className="text-3xl font-bold text-center mb-8">
                Leave a{" "}
                <span className="bg-gradient-to-r from-indigo-400 to-violet-500 bg-clip-text text-transparent">
                  Review
                </span>
              </h3>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-300">
                    Your Name
                  </label>
                  <Input
                    type="text"
                    placeholder="Enter your name"
                    className="h-12 bg-[#0A0D14] border-white/10 text-white"
                    value={newReview.name}
                    onChange={(e) =>
                      setNewReview({ ...newReview, name: e.target.value })
                    }
                    required
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-300">
                    Your Review
                  </label>
                  <Textarea
                    placeholder="Share your experience with us..."
                    className="min-h-24 bg-[#0A0D14] border-white/10 text-white resize-none"
                    value={newReview.review}
                    onChange={(e) =>
                      setNewReview({ ...newReview, review: e.target.value })
                    }
                    required
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-300">
                    Rating
                  </label>
                  <select
                    className="w-full h-12 px-4 border-white/10 rounded-lg bg-[#0A0D14] text-white"
                    value={newReview.stars}
                    onChange={(e) =>
                      setNewReview({
                        ...newReview,
                        stars: parseInt(e.target.value),
                      })
                    }
                  >
                    {[0, 1, 2, 3, 4, 5].map((num) => (
                      <option key={num} value={num}>
                        {"⭐".repeat(num)} {num} Star{num > 1 && "s"}
                      </option>
                    ))}
                  </select>
                </div>

                <Button
                  type="submit"
                  className="w-full h-14 text-lg font-semibold bg-indigo-500 hover:bg-indigo-600 text-white shadow-lg"
                >
                  Submit Review ✨
                </Button>
              </form>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};

// CONTACT CARD COMPONENT
interface ContactCardProps {
  icon: React.ReactNode;
  title: string;
  contact: string;
  color: string;
  delay: string;
}

const ContactCard: React.FC<ContactCardProps> = ({
  icon,
  title,
  contact,
  color,
  delay,
}) => (
  <Card
    className="bg-[#141A2A] border border-white/10 rounded-2xl overflow-hidden"
    style={{ animationDelay: delay }}
  >
    <div className="p-8 text-center relative">
      <div
        className={`inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br ${color} text-white mb-6 shadow-lg`}
      >
        {icon}
      </div>
      <h4 className="text-2xl font-bold text-white mb-2">{title}</h4>
      <p className="text-gray-300 font-medium text-lg">{contact}</p>
    </div>
  </Card>
);

// STAR RATING COMPONENT
interface StarRatingProps {
  rating: number;
  size?: "default" | "large";
}

const StarRating: React.FC<StarRatingProps> = ({
  rating,
  size = "default",
}) => {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 !== 0;
  const sizeClass = size === "large" ? "w-8 h-8" : "w-5 h-5";

  return (
    <div className="flex items-center gap-1">
      {[...Array(fullStars)].map((_, i) => (
        <FaStar key={i} className={`${sizeClass} text-yellow-400`} />
      ))}
      {hasHalfStar && (
        <FaStarHalf className={`${sizeClass} text-yellow-400`} />
      )}
      {[...Array(5 - fullStars - (hasHalfStar ? 1 : 0))].map((_, i) => (
        <FaStar key={i + fullStars} className={`${sizeClass} text-gray-600`} />
      ))}
    </div>
  );
};

export default MyReview;
