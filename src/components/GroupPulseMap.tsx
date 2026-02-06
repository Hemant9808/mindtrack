
import React, { useEffect, useRef, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Users } from 'lucide-react';

interface GroupData {
  region: string;
  score: number;
  users: number;
}

interface GroupPulseMapProps {
  groupData: GroupData[];
}

// Particle class
class Particle {
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  color: string;
  alpha: number;
  decay: number;

  constructor(x: number, y: number, color: string) {
    this.x = x;
    this.y = y;
    this.size = Math.random() * 5 + 2;
    this.speedX = Math.random() * 2 - 1;
    this.speedY = Math.random() * 2 - 1;
    this.color = color;
    this.alpha = 0.7;
    this.decay = 0.01 + Math.random() * 0.02;
  }

  update() {
    this.x += this.speedX;
    this.y += this.speedY;
    this.alpha -= this.decay;
    if (this.alpha < 0) this.alpha = 0;
  }

  draw(ctx: CanvasRenderingContext2D) {
    ctx.globalAlpha = this.alpha;
    ctx.fillStyle = this.color;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
  }
}

const GroupPulseMap = ({ groupData }: GroupPulseMapProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const [maxUsers, setMaxUsers] = useState(0);
  
  // Calculate overall average mood score
  const averageMood = groupData.reduce((sum, region) => sum + region.score, 0) / groupData.length;
  
  // Get color based on mood score
  const getMoodColor = (score: number) => {
    if (score < 0.3) return '#ff5555';
    if (score < 0.7) return '#ffcc00';
    return '#00ccff';
  };

  useEffect(() => {
    // Find max users for scaling
    const max = Math.max(...groupData.map(data => data.users), 1);
    setMaxUsers(max);
    
    // Initialize canvas
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    // Set canvas dimensions
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
    
    // Create initial particles and store in ref so animation loop sees them
    const newParticles: Particle[] = [];
    groupData.forEach(region => {
      const regionColor = getMoodColor(region.score);
      const particleCount = Math.max(1, Math.floor((region.users / max) * 50));
      
      for (let i = 0; i < particleCount; i++) {
        const x = Math.random() * canvas.width;
        const y = Math.random() * canvas.height;
        newParticles.push(new Particle(x, y, regionColor));
      }
    });
    particlesRef.current = newParticles;
    
    // Animation loop
    let animationId: number;
    const animate = () => {
      const particles = particlesRef.current;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Draw region labels
      ctx.font = '14px sans-serif';
      ctx.textAlign = 'center';
      
      const regionSpacing = canvas.width / (groupData.length + 1);
      groupData.forEach((region, index) => {
        const x = regionSpacing * (index + 1);
        const y = canvas.height - 20;
        
        // Draw region name
        ctx.fillStyle = 'hsl(var(--foreground))';
        ctx.fillText(region.region, x, y);
        
        // Draw mood indicator dot
        ctx.beginPath();
        ctx.arc(x, y - 20, 8, 0, Math.PI * 2);
        ctx.fillStyle = getMoodColor(region.score);
        ctx.fill();
      });
      
      // Update and draw particles (iterate backwards so splice is safe)
      for (let i = particles.length - 1; i >= 0; i--) {
        const particle = particles[i];
        particle.update();
        particle.draw(ctx);
        
        if (particle.alpha <= 0) {
          particles.splice(i, 1);
          const randomRegion = groupData[Math.floor(Math.random() * groupData.length)];
          const regionColor = getMoodColor(randomRegion.score);
          particles.push(new Particle(Math.random() * canvas.width, Math.random() * canvas.height, regionColor));
        }
      }
      
      animationId = requestAnimationFrame(animate);
    };
    
    animate();
    
    // Cleanup
    return () => {
      cancelAnimationFrame(animationId);
    };
  }, [groupData]);
  
  // Get stress level text based on average mood
  const getStressLevel = () => {
    if (averageMood < 0.3) return 'High stress levels detected';
    if (averageMood < 0.7) return 'Moderate stress levels';
    return 'Community is thriving';
  };
  
  return (
    <Card className="w-full shadow-md">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg">Group Mood Pulse</CardTitle>
          <Users className="h-5 w-5 text-primary" />
        </div>
      </CardHeader>
      <CardContent>
        <div className="h-64 relative">
          <canvas 
            ref={canvasRef}
            className="w-full h-full rounded-md bg-background/50"
          />
          
          <div className="absolute top-4 left-0 right-0 text-center">
            <div className="text-sm font-medium">{getStressLevel()}</div>
            <div 
              className="text-xs mt-1 inline-block px-2 py-0.5 rounded-full"
              style={{ 
                backgroundColor: getMoodColor(averageMood),
                color: averageMood < 0.3 ? 'white' : 'black'
              }}
            >
              {averageMood < 0.3 ? 'High Alert' : 
               averageMood < 0.7 ? 'Be Mindful' : 'All Good'}
            </div>
          </div>
        </div>
        
        <div className="mt-4">
          <h4 className="text-sm font-medium mb-2">Community Insights</h4>
          <p className="text-xs text-muted-foreground">
            {averageMood < 0.3 
              ? 'The community is experiencing elevated stress. Consider joining a group activity or reaching out to others.' 
              : averageMood < 0.7 
                ? 'Moderate stress in your community. Sharing positive content can help improve collective wellbeing.'
                : 'Your community is doing well! Keep supporting each other and maintaining positive interactions.'}
          </p>
        </div>
      </CardContent>
    </Card>
  );
};

export default GroupPulseMap;
