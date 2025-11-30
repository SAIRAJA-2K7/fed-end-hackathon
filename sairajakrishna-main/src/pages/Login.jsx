import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Building2, User, Shield, Mail, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";

const Login = ({ setUser, setRole }) => {
  const navigate = useNavigate();
  const [selectedRole, setSelectedRole] = useState("citizen");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    if (!email || !password) {
      toast.error("Please fill in all fields");
      return;
    }

    const validCredentials = [
      { email: "admin@smartcity.gov", password: "demo123", role: "admin" },
      { email: "user@citizen.com", password: "demo123", role: "citizen" }
    ];

    const credential = validCredentials.find(
      c => c.email === email && c.password === password
    );

    if (credential) {
      setUser(email);
      setRole(selectedRole);
      toast.success("Login successful!");


      if (selectedRole === "admin") {
        navigate("/admin");
      } else {
        navigate("/dashboard");
      }
    } else {
      toast.error("Invalid credentials");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <Card className="w-full max-w-md shadow-lg">
        <CardHeader className="text-center space-y-2">
          <div className="flex justify-center mb-2">
            <Building2 className="h-12 w-12 text-primary" />
          </div>
          <CardTitle className="text-3xl font-bold text-primary">Smart City Portal</CardTitle>
          <CardDescription className="text-base">
            Access city services and manage urban infrastructure
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="text-sm font-medium mb-3 block">Select Your Role</label>
              <div className="flex gap-3 justify-center">
                <Button
                  type="button"
                  variant={selectedRole === "citizen" ? "default" : "outline"}
                  className="h-10 px-6"
                  onClick={() => setSelectedRole("citizen")}
                >
                  <User className="mr-2 h-4 w-4" />
                  Citizen
                </Button>
                <Button
                  type="button"
                  variant={selectedRole === "admin" ? "default" : "outline"}
                  className="h-10 px-6"
                  onClick={() => setSelectedRole("admin")}
                >
                  <Shield className="mr-2 h-4 w-4" />
                  Admin
                </Button>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-10"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-10"
                  required
                />
              </div>
            </div>

            <Button type="submit" className="w-full h-11 text-base font-medium">
              Sign In
            </Button>

            <div className="text-center text-sm text-muted-foreground space-y-1">
              <p className="font-medium">Demo credentials:</p>
              <p>admin@smartcity.gov / user@citizen.com</p>
              <p>Password: demo123</p>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default Login;
