import { useState } from "react";
import { Star, ThumbsUp, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";

const Feedback = () => {
  const [service, setService] = useState("");
  const [rating, setRating] = useState(0);
  const [feedback, setFeedback] = useState("");

  const recentFeedback = [
    {
      service: "Central Park",
      rating: 5,
      comment: "Beautiful park with great facilities!",
      author: "Anonymous",
      time: "2 days ago",
      helpful: true
    },
    {
      service: "Public Transport",
      rating: 4,
      comment: "Buses are mostly on time. Could use more routes.",
      author: "Anonymous",
      time: "3 days ago",
      helpful: true
    },
    {
      service: "City Hospital",
      rating: 4,
      comment: "Good medical care but long wait times.",
      author: "Anonymous",
      time: "4 days ago",
      helpful: false
    }
  ];

  const handleSubmit = () => {
    if (!service || rating === 0 || !feedback) {
      toast.error("Please fill in all fields");
      return;
    }
    toast.success("Feedback submitted successfully!");
    setService("");
    setRating(0);
    setFeedback("");
  };

  return (
    <div>
      <h3 className="text-2xl font-bold mb-4">Feedback Hub</h3>
      <p className="text-muted-foreground mb-6">Help us improve city services with your feedback</p>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium mb-2 block">Select Service/Amenity</label>
            <Select value={service} onValueChange={setService}>
              <SelectTrigger>
                <SelectValue placeholder="Choose what to rate" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="central-park">Central Park</SelectItem>
                <SelectItem value="public-transport">Public Transport</SelectItem>
                <SelectItem value="hospital">City Hospital</SelectItem>
                <SelectItem value="school">Public School</SelectItem>
                <SelectItem value="police">Police Station</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <label className="text-sm font-medium mb-2 block">Your Rating</label>
            <div className="flex gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  className="focus:outline-none transition-all"
                >
                  <Star
                    className={`h-8 w-8 ${star <= rating
                      ? "fill-warning text-warning"
                      : "text-muted-foreground"
                      }`}
                  />
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-sm font-medium mb-2 block">Your Feedback</label>
            <Textarea
              placeholder="Share your experience and suggestions..."
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
              rows={4}
            />
          </div>

          <Button onClick={handleSubmit} className="w-full gap-2 h-10">
            <MessageSquare className="h-4 w-4" />
            Submit Feedback
          </Button>
        </div>

        <div>
          <h4 className="font-semibold mb-4">Recent Community Feedback</h4>
          <div className="space-y-4">
            {recentFeedback.map((item, index) => (
              <div key={index} className="border rounded-lg p-4 space-y-2">
                <div className="flex items-start justify-between">
                  <h5 className="font-semibold">{item.service}</h5>
                  <div className="flex">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-warning text-warning" />
                    ))}
                  </div>
                </div>
                <p className="text-sm">{item.comment}</p>
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>{item.author} • {item.time}</span>
                  <button className="flex items-center gap-1 hover:text-foreground transition-colors">
                    <ThumbsUp className="h-3 w-3" />
                    Helpful
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Feedback;
