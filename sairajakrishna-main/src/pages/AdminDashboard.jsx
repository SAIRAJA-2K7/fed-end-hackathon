import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Building2, User, LogOut, AlertCircle, Users, CheckCircle2, XCircle, Clock, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";

const AdminDashboard = ({ user, setUser }) => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("overview");

  const handleLogout = () => {
    setUser(null);
    toast.success("Logged out successfully");
    navigate("/");
  };

  const stats = [
    { label: "Total Reports", value: "156", icon: AlertCircle, color: "text-info", trend: "+12%" },
    { label: "Active Users", value: "1,234", icon: Users, color: "text-success", trend: "+5%" },
    { label: "Resolved Today", value: "23", icon: CheckCircle2, color: "text-success", trend: "+8%" },
    { label: "Pending Issues", value: "45", icon: Clock, color: "text-warning", trend: "-3%" }
  ];

  const recentReports = [
    {
      id: "RPT-001",
      title: "Street Light Not Working",
      location: "Oak Street near Park",
      citizen: "John Doe",
      status: "pending",
      priority: "high",
      date: "2024-01-19",
      category: "Infrastructure"
    },
    {
      id: "RPT-002",
      title: "Garbage Collection Missed",
      location: "123 Residential Lane",
      citizen: "Jane Smith",
      status: "in-progress",
      priority: "medium",
      date: "2024-01-18",
      category: "Sanitation"
    },
    {
      id: "RPT-003",
      title: "Road Pothole",
      location: "Main Street",
      citizen: "Bob Wilson",
      status: "pending",
      priority: "high",
      date: "2024-01-19",
      category: "Infrastructure"
    },
    {
      id: "RPT-004",
      title: "Water Supply Issue",
      location: "456 Park Avenue",
      citizen: "Alice Brown",
      status: "resolved",
      priority: "low",
      date: "2024-01-17",
      category: "Utilities"
    }
  ];

  const users = [
    { id: "USR-001", name: "John Doe", email: "john@citizen.com", role: "citizen", status: "active", joined: "2023-11-15" },
    { id: "USR-002", name: "Jane Smith", email: "jane@citizen.com", role: "citizen", status: "active", joined: "2023-12-01" },
    { id: "USR-003", name: "Bob Wilson", email: "bob@citizen.com", role: "citizen", status: "active", joined: "2024-01-05" },
    { id: "USR-004", name: "Alice Brown", email: "alice@citizen.com", role: "citizen", status: "inactive", joined: "2023-10-20" }
  ];

  const handleUpdateStatus = (reportId, newStatus) => {
    toast.success(`Report ${reportId} status updated to ${newStatus}`);
  };

  const handleToggleUserStatus = (userId, currentStatus) => {
    const newStatus = currentStatus === "active" ? "inactive" : "active";
    toast.success(`User ${userId} status changed to ${newStatus}`);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "pending": return "bg-warning text-white";
      case "in-progress": return "bg-info text-white";
      case "resolved": return "bg-success text-white";
      default: return "bg-secondary";
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "high": return "destructive";
      case "medium": return "default";
      case "low": return "secondary";
      default: return "secondary";
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="bg-header-bg text-header-foreground shadow-md">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Building2 className="h-6 w-6 text-primary" />
            <h1 className="text-xl font-bold">Smart City Portal - Admin</h1>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-sm">
              <User className="h-4 w-4" />
              <span>{user || "Admin"}</span>
              <Badge variant="secondary" className="ml-2">Admin</Badge>
            </div>
            <Button variant="outline" size="sm" onClick={handleLogout} className="bg-white text-foreground hover:bg-secondary">
              <LogOut className="h-4 w-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <h2 className="text-3xl font-bold mb-6">Admin Dashboard</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((stat, index) => (
            <div key={index} className="bg-statCard rounded-lg shadow p-6">
              <div className="flex items-center justify-between mb-2">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
                  <p className="text-2xl font-bold">{stat.value}</p>
                </div>
                <stat.icon className={`h-8 w-8 ${stat.color}`} />
              </div>
              <div className="flex items-center gap-1 text-sm">
                <TrendingUp className="h-3 w-3 text-success" />
                <span className="text-success font-medium">{stat.trend}</span>
                <span className="text-muted-foreground">vs last week</span>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-statCard rounded-lg shadow">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <div className="border-b px-6">
              <TabsList className="h-14 bg-transparent">
                <TabsTrigger value="overview" className="text-base">Overview</TabsTrigger>
                <TabsTrigger value="reports" className="text-base">Manage Reports</TabsTrigger>
                <TabsTrigger value="users" className="text-base">User Management</TabsTrigger>
                <TabsTrigger value="analytics" className="text-base">Analytics</TabsTrigger>
              </TabsList>
            </div>
            
            <div className="p-6">
              <TabsContent value="overview" className="mt-0">
                <div className="space-y-6">
                  <div>
                    <h3 className="text-xl font-bold mb-4">Recent Activity</h3>
                    <div className="space-y-3">
                      {recentReports.slice(0, 3).map((report) => (
                        <div key={report.id} className="border rounded-lg p-4 flex items-center justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <span className="font-semibold text-sm">{report.id}</span>
                              <Badge className={getStatusColor(report.status)}>
                                {report.status.replace("-", " ").toUpperCase()}
                              </Badge>
                              <Badge variant={getPriorityColor(report.priority)}>
                                {report.priority.toUpperCase()}
                              </Badge>
                            </div>
                            <p className="font-medium mb-1">{report.title}</p>
                            <p className="text-sm text-muted-foreground">{report.location} • by {report.citizen}</p>
                          </div>
                          <Button size="sm" onClick={() => setActiveTab("reports")}>
                            View Details
                          </Button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="reports" className="mt-0">
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xl font-bold">All Reports</h3>
                    <div className="flex gap-2">
                      <Select defaultValue="all">
                        <SelectTrigger className="w-[150px]">
                          <SelectValue placeholder="Filter by status" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Status</SelectItem>
                          <SelectItem value="pending">Pending</SelectItem>
                          <SelectItem value="in-progress">In Progress</SelectItem>
                          <SelectItem value="resolved">Resolved</SelectItem>
                        </SelectContent>
                      </Select>
                      <Select defaultValue="all">
                        <SelectTrigger className="w-[150px]">
                          <SelectValue placeholder="Filter by priority" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Priority</SelectItem>
                          <SelectItem value="high">High</SelectItem>
                          <SelectItem value="medium">Medium</SelectItem>
                          <SelectItem value="low">Low</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-3">
                    {recentReports.map((report) => (
                      <div key={report.id} className="border rounded-lg p-4">
                        <div className="grid md:grid-cols-5 gap-4 items-center">
                          <div className="md:col-span-2">
                            <div className="flex items-center gap-2 mb-2">
                              <span className="font-semibold text-sm">{report.id}</span>
                              <Badge variant="outline">{report.category}</Badge>
                            </div>
                            <p className="font-medium mb-1">{report.title}</p>
                            <p className="text-sm text-muted-foreground">{report.location}</p>
                            <p className="text-xs text-muted-foreground mt-1">Reported by: {report.citizen} • {report.date}</p>
                          </div>

                          <div className="flex gap-2">
                            <Badge className={getStatusColor(report.status)}>
                              {report.status.replace("-", " ").toUpperCase()}
                            </Badge>
                            <Badge variant={getPriorityColor(report.priority)}>
                              {report.priority.toUpperCase()}
                            </Badge>
                          </div>

                          <div>
                            <Select 
                              defaultValue={report.status}
                              onValueChange={(value) => handleUpdateStatus(report.id, value)}
                            >
                              <SelectTrigger className="w-[140px]">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="pending">Pending</SelectItem>
                                <SelectItem value="in-progress">In Progress</SelectItem>
                                <SelectItem value="resolved">Resolved</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>

                          <div className="flex gap-2">
                            <Button size="sm" variant="outline">
                              View Details
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="users" className="mt-0">
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xl font-bold">User Management</h3>
                    <Button size="sm">
                      <User className="h-4 w-4 mr-2" />
                      Add New User
                    </Button>
                  </div>

                  <div className="space-y-3">
                    {users.map((user) => (
                      <div key={user.id} className="border rounded-lg p-4">
                        <div className="grid md:grid-cols-6 gap-4 items-center">
                          <div className="md:col-span-2">
                            <p className="font-semibold mb-1">{user.name}</p>
                            <p className="text-sm text-muted-foreground">{user.email}</p>
                            <p className="text-xs text-muted-foreground mt-1">ID: {user.id}</p>
                          </div>

                          <div>
                            <Badge variant="outline">{user.role.toUpperCase()}</Badge>
                          </div>

                          <div>
                            <Badge variant={user.status === "active" ? "default" : "secondary"}>
                              {user.status.toUpperCase()}
                            </Badge>
                          </div>

                          <div>
                            <p className="text-sm text-muted-foreground">Joined</p>
                            <p className="text-sm font-medium">{user.joined}</p>
                          </div>

                          <div className="flex gap-2 justify-end">
                            <Button 
                              size="sm" 
                              variant="outline"
                              onClick={() => handleToggleUserStatus(user.id, user.status)}
                            >
                              {user.status === "active" ? "Deactivate" : "Activate"}
                            </Button>
                            <Button size="sm" variant="outline">
                              Edit
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="analytics" className="mt-0">
                <div className="space-y-6">
                  <div>
                    <h3 className="text-xl font-bold mb-4">System Analytics</h3>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="border rounded-lg p-6">
                        <h4 className="font-semibold mb-4">Reports by Category</h4>
                        <div className="space-y-3">
                          <div>
                            <div className="flex justify-between text-sm mb-1">
                              <span>Infrastructure</span>
                              <span className="font-medium">45%</span>
                            </div>
                            <div className="w-full bg-secondary rounded-full h-2">
                              <div className="bg-primary h-2 rounded-full" style={{ width: "45%" }}></div>
                            </div>
                          </div>
                          <div>
                            <div className="flex justify-between text-sm mb-1">
                              <span>Sanitation</span>
                              <span className="font-medium">30%</span>
                            </div>
                            <div className="w-full bg-secondary rounded-full h-2">
                              <div className="bg-primary h-2 rounded-full" style={{ width: "30%" }}></div>
                            </div>
                          </div>
                          <div>
                            <div className="flex justify-between text-sm mb-1">
                              <span>Utilities</span>
                              <span className="font-medium">25%</span>
                            </div>
                            <div className="w-full bg-secondary rounded-full h-2">
                              <div className="bg-primary h-2 rounded-full" style={{ width: "25%" }}></div>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="border rounded-lg p-6">
                        <h4 className="font-semibold mb-4">Resolution Rate</h4>
                        <div className="flex items-center justify-center">
                          <div className="text-center">
                            <div className="text-4xl font-bold text-success mb-2">78%</div>
                            <p className="text-sm text-muted-foreground">Issues resolved within 48h</p>
                          </div>
                        </div>
                        <div className="mt-6 space-y-2">
                          <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground">Average resolution time</span>
                            <span className="font-medium">36 hours</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground">Citizen satisfaction</span>
                            <span className="font-medium">4.5/5</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </TabsContent>
            </div>
          </Tabs>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
