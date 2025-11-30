import { useState } from "react";
import { Upload, MapPin, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";

const ReportIssue = () => {
  const [category, setCategory] = useState("");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");

  const issues = [
    {
      title: "Street Light Not Working",
      location: "Oak Street near Park",
      description: "The street light has been out for a week",
      submitted: "2024-01-14",
      status: "in-progress"
    },
    {
      title: "Garbage Collection Missed",
      location: "123 Residential Lane",
      description: "Weekly garbage collection was missed",
      submitted: "2024-01-10",
      status: "resolved"
    }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!category || !location || !description) {
      toast.error("Please fill in all fields");
      return;
    }
    toast.success("Issue reported successfully!");
    setCategory("");
    setLocation("");
    setDescription("");
  };

  return (
    <div>
      <h3 className="text-2xl font-bold mb-6">Report an Issue</h3>
      
      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium mb-2 block">Issue Category</label>
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger>
                <SelectValue placeholder="Select category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="street-light">Street Light</SelectItem>
                <SelectItem value="garbage">Garbage Collection</SelectItem>
                <SelectItem value="road">Road Damage</SelectItem>
                <SelectItem value="water">Water Supply</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <label className="text-sm font-medium mb-2 block">Location</label>
            <div className="relative">
              <MapPin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Enter location"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          <div>
            <label className="text-sm font-medium mb-2 block">Description</label>
            <Textarea
              placeholder="Describe the issue..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={4}
            />
          </div>

          <div>
            <label className="text-sm font-medium mb-2 block">Upload Photo (Optional)</label>
            <div className="border-2 border-dashed border-border rounded-lg p-6 text-center hover:border-primary transition-colors cursor-pointer">
              <Upload className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
              <p className="text-sm text-muted-foreground">Click to upload or drag and drop</p>
            </div>
          </div>

          <Button onClick={handleSubmit} className="w-full h-10">Submit Report</Button>
        </div>

        <div>
          <h4 className="font-semibold mb-4 flex items-center gap-2">
            <AlertTriangle className="h-5 w-5" />
            My Reported Issues
          </h4>
          <div className="space-y-4">
            {issues.map((issue, index) => (
              <div key={index} className="border rounded-lg p-4 space-y-2">
                <div className="flex items-start justify-between">
                  <h5 className="font-semibold">{issue.title}</h5>
                  <Badge variant={issue.status === "resolved" ? "success" : "default"}>
                    {issue.status}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground flex items-center gap-1">
                  <MapPin className="h-3 w-3" />
                  {issue.location}
                </p>
                <p className="text-sm">{issue.description}</p>
                <p className="text-xs text-muted-foreground">Submitted: {issue.submitted}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReportIssue;
