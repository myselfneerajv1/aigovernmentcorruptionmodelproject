import { motion } from "framer-motion";
import { SlidersHorizontal, User, Bell, Palette, Shield, Database, Save } from "lucide-react";

const Settings = () => {
  return (
    <div className="space-y-6 max-w-[1000px]">
      <div>
        <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
          <SlidersHorizontal className="w-6 h-6 text-primary" /> Settings
        </h1>
        <p className="text-sm text-muted-foreground mt-1">Manage your account preferences and system configurations</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Settings Navigation */}
        <div className="space-y-1">
            {[
                { label: "Profile", icon: User, active: true },
                { label: "Notifications", icon: Bell, active: false },
                { label: "Appearance", icon: Palette, active: false },
                { label: "Security", icon: Shield, active: false },
                { label: "Data Management", icon: Database, active: false }
            ].map((item, idx) => (
                <button 
                  key={idx} 
                  className={`flex items-center gap-3 w-full px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                      item.active 
                      ? "bg-primary/10 text-primary" 
                      : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                  }`}
                >
                    <item.icon className="w-4 h-4" />
                    {item.label}
                </button>
            ))}
        </div>

        {/* Settings Content */}
        <motion.div initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} className="md:col-span-2 space-y-6">
            
            <div className="glass-card rounded-xl p-6 border border-border">
                <h2 className="text-lg font-semibold text-foreground mb-4">Profile Information</h2>
                <div className="space-y-4">
                    <div className="flex items-center gap-4 mb-6">
                        <div className="w-16 h-16 rounded-full gradient-primary flex items-center justify-center text-xl font-bold text-primary-foreground">
                            NK
                        </div>
                        <div>
                            <button className="px-3 py-1.5 bg-secondary text-secondary-foreground text-xs font-semibold rounded-lg hover:bg-secondary/80 transition-colors">
                                Change Avatar
                            </button>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                            <label className="text-xs font-medium text-muted-foreground">Full Name</label>
                            <input type="text" defaultValue="neeraj kumar" className="w-full flex h-10 w-full rounded-md border border-border bg-background px-3 py-2 text-sm ring-offset-background disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2" />
                        </div>
                        <div className="space-y-1.5">
                            <label className="text-xs font-medium text-muted-foreground">Email Address</label>
                            <input type="email" defaultValue="neeraj@cag.gov.in" className="w-full flex h-10 w-full rounded-md border border-border bg-background px-3 py-2 text-sm ring-offset-background disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2" disabled />
                        </div>
                        <div className="space-y-1.5">
                            <label className="text-xs font-medium text-muted-foreground">Department / Organization</label>
                            <input type="text" defaultValue="CAG Office" className="w-full flex h-10 w-full rounded-md border border-border bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2" />
                        </div>
                        <div className="space-y-1.5">
                            <label className="text-xs font-medium text-muted-foreground">Role</label>
                            <input type="text" defaultValue="Admin" className="w-full flex h-10 w-full rounded-md border border-border bg-secondary/50 px-3 py-2 text-sm text-muted-foreground disabled:cursor-not-allowed" disabled />
                        </div>
                    </div>
                </div>
            </div>

            <div className="glass-card rounded-xl p-6 border border-border">
                <h2 className="text-lg font-semibold text-foreground mb-4">Preferences</h2>
                <div className="space-y-4">
                    <div className="flex items-center justify-between py-2 border-b border-border/50">
                        <div>
                            <p className="font-medium text-sm text-foreground">Weekly Digest Email</p>
                            <p className="text-xs text-muted-foreground mt-0.5">Receive a summary of system alerts every Monday.</p>
                        </div>
                        <button className="w-10 h-5 bg-primary rounded-full relative transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background">
                            <span className="block w-4 h-4 rounded-full bg-white absolute right-0.5 top-0.5 shadow-sm"></span>
                        </button>
                    </div>
                    <div className="flex items-center justify-between py-2">
                        <div>
                            <p className="font-medium text-sm text-foreground">Compact UI Mode</p>
                            <p className="text-xs text-muted-foreground mt-0.5">Reduce padding and spacing to show more data.</p>
                        </div>
                        <button className="w-10 h-5 bg-muted rounded-full relative transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background">
                            <span className="block w-4 h-4 rounded-full bg-white absolute left-0.5 top-0.5 border border-border shadow-sm"></span>
                        </button>
                    </div>
                </div>
            </div>

            <div className="flex justify-end gap-3 pt-2">
                <button className="px-4 py-2 rounded-lg bg-secondary text-secondary-foreground text-sm font-medium hover:bg-secondary/80 transition-colors">
                    Discard Changes
                </button>
                <button className="flex items-center gap-2 px-4 py-2 rounded-lg gradient-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity">
                    <Save className="w-4 h-4" /> Save Preferences
                </button>
            </div>

        </motion.div>
      </div>
    </div>
  );
};

export default Settings;
