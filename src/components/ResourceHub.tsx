
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { FileText, Video, Music, Dumbbell, Headphones } from 'lucide-react';

interface ResourceItem {
  id: string;
  title: string;
  description: string;
  type: 'article' | 'video' | 'meditation' | 'exercise' | 'podcast';
  url: string;
  tags: string[];
}

interface ResourceHubProps {
  recommendedResources: ResourceItem[];
}

const ResourceHub: React.FC<ResourceHubProps> = ({ recommendedResources }) => {
  const getResourceIcon = (type: string) => {
    switch (type) {
      case 'article':
        return <FileText className="h-4 w-4" />;
      case 'video':
        return <Video className="h-4 w-4" />;
      case 'meditation':
        return <Music className="h-4 w-4" />;
      case 'exercise':
        return <Dumbbell className="h-4 w-4" />;
      case 'podcast':
        return <Headphones className="h-4 w-4" />;
      default:
        return <FileText className="h-4 w-4" />;
    }
  };

  const getResourceColor = (type: string) => {
    switch (type) {
      case 'article':
        return 'text-blue-500 bg-blue-500/10';
      case 'video':
        return 'text-purple-500 bg-purple-500/10';
      case 'meditation':
        return 'text-green-500 bg-green-500/10';
      case 'exercise':
        return 'text-orange-500 bg-orange-500/10';
      case 'podcast':
        return 'text-pink-500 bg-pink-500/10';
      default:
        return 'text-gray-500 bg-gray-500/10';
    }
  };

  return (
    <Card className="h-full shadow-md">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg font-medium">Resource Hub</CardTitle>
        <CardDescription>Personalized resources for your wellbeing</CardDescription>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[calc(100%-2rem)] pr-4">
          <div className="space-y-4">
            {recommendedResources.map((resource) => (
              <a
                key={resource.id}
                href={resource.url}
                className="block p-3 rounded-lg border border-border hover:border-primary/50 transition-colors bg-card hover:bg-muted/20"
              >
                <div className="flex gap-3 items-start">
                  <div className={`rounded-md p-2 ${getResourceColor(resource.type)}`}>
                    {getResourceIcon(resource.type)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-medium line-clamp-1">{resource.title}</h3>
                    <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                      {resource.description}
                    </p>
                    <div className="flex flex-wrap gap-1 mt-2">
                      {resource.tags.map((tag) => (
                        <Badge key={tag} variant="outline" className="text-[10px] px-1.5 py-0 h-4">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </a>
            ))}
            
            <div className="p-3 rounded-lg border border-dashed border-border hover:border-primary/50 transition-colors text-center">
              <p className="text-xs text-muted-foreground">
                Looking for something specific? We can help find resources tailored to your needs.
              </p>
              <p className="text-xs font-medium text-primary mt-1 cursor-pointer">
                Request Custom Resources
              </p>
            </div>
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
};

export default ResourceHub;
