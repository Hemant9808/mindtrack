
import { useState, useEffect } from 'react';

interface ConfettiTrigger {
  timestamp: string;
  reason: string;
  triggered: boolean;
}

export function useConfettiTrigger() {
  const [triggerData, setTriggerData] = useState<ConfettiTrigger | null>(null);
  const [shouldTrigger, setShouldTrigger] = useState(false);

  useEffect(() => {
    const checkTriggerFile = async () => {
      try {
        const response = await fetch('/src/data/confetti_trigger.json');
        if (!response.ok) {
          return;
        }
        
        const data = await response.json();
        setTriggerData(data);
        
        // If triggered is true, set shouldTrigger to true
        if (data.triggered) {
          setShouldTrigger(true);
          
          // In a real application, you would make an API call here to reset the trigger
          console.log(`Confetti triggered for reason: ${data.reason}`);
        }
      } catch (error) {
        console.error('Error checking confetti trigger:', error);
      }
    };
    
    // Check initially
    checkTriggerFile();
    
    // Check periodically
    const interval = setInterval(checkTriggerFile, 5000);
    return () => clearInterval(interval);
  }, []);
  
  // Function to reset the trigger state
  const resetTrigger = () => {
    setShouldTrigger(false);
  };
  
  return { triggerData, shouldTrigger, resetTrigger };
}
