
import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Button } from "@/components/ui/button";
import { BrainCircuit, Settings, Bell, Moon, Sun, MessageSquare } from 'lucide-react';
import { useIsMobile } from '@/hooks/use-mobile';
import { useToast } from '@/hooks/use-toast';

const Header = () => {
  const isMobile = useIsMobile();
  const { toast } = useToast();
  const [isDarkMode, setIsDarkMode] = React.useState(false);

  // Initialize theme based on localStorage or system preference
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
      setIsDarkMode(true);
      document.documentElement.classList.add('dark');
    } else {
      setIsDarkMode(false);
      document.documentElement.classList.remove('dark');
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = !isDarkMode ? 'dark' : 'light';
    setIsDarkMode(!isDarkMode);
    document.documentElement.classList.toggle('dark');
    localStorage.setItem('theme', newTheme);
    
    toast({
      title: `${newTheme.charAt(0).toUpperCase() + newTheme.slice(1)} mode activated`,
      description: `MindSphere is now in ${newTheme} mode for your comfort.`,
      duration: 3000,
    });
  };

  return (
    <header className="w-full backdrop-blur-md bg-background/70 border-b border-muted sticky top-0 z-50 px-4 py-3">
      <div className="container flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
            <BrainCircuit className="text-white h-5 w-5" />
          </div>
          <h1 className="font-poppins font-semibold text-lg md:text-xl bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            MindSphere
          </h1>
        </div>

        <div className="flex items-center gap-2">
          <Button 
            variant="ghost" 
            size="icon"
            onClick={toggleTheme}
            className="text-muted-foreground hover:text-foreground"
            title={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
          >
            {isDarkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </Button>
          
          <Button 
            variant="ghost" 
            size="icon"
            className="text-muted-foreground hover:text-foreground"
            title="Notifications"
          >
            <Bell className="h-5 w-5" />
          </Button>
          
          {!isMobile && (
            <Button 
              variant="ghost" 
              size="icon"
              className="text-muted-foreground hover:text-foreground"
              title="Settings"
            >
              <Settings className="h-5 w-5" />
            </Button>
          )}
          
          <Button 
            variant="outline" 
            size={isMobile ? "sm" : "default"}
            className="ml-2 animated-gradient-border"
            asChild
          >
            <Link to="/mood-chat" className="flex items-center gap-2">
              <MessageSquare className="h-4 w-4" />
              <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent font-medium">
                Mood Chat
              </span>
            </Link>
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Header;
