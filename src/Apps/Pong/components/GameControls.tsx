// GameControls.tsx
import { Button } from "@/components/ui/button";
import { Pause, Play, RotateCcw, Settings } from "lucide-react";

interface GameControlsProps {
  isPaused: boolean;
  onPauseToggle: () => void;
  onRestart: () => void;
  onSettingsOpen: () => void;
}

const GameControls = ({ 
  isPaused, 
  onPauseToggle, 
  onRestart, 
  onSettingsOpen 
}: GameControlsProps) => {
  return (
    <div className="absolute bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2 sm:gap-3 bg-background/80 backdrop-blur-sm rounded-full px-3 sm:px-4 py-1.5 sm:py-2 shadow-lg border border-border/50">
      <Button
        size="icon"
        variant="ghost"
        onClick={onPauseToggle}
        className="hover:bg-primary/10"
        aria-label={isPaused ? "Resume game" : "Pause game"}
      >
        {isPaused ? (
          <Play className="h-4 w-4" />
        ) : (
          <Pause className="h-4 w-4" />
        )}
      </Button>
      
      <Button
        size="icon"
        variant="ghost"
        onClick={onRestart}
        className="hover:bg-destructive/10"
        aria-label="Restart game"
      >
        <RotateCcw className="h-4 w-4" />
      </Button>
      
      <div className="w-px h-6 bg-border/50"></div>
      
      <Button
        size="icon"
        variant="ghost"
        onClick={onSettingsOpen}
        className="hover:bg-accent/10"
        aria-label="Open settings"
      >
        <Settings className="h-4 w-4" />
      </Button>
    </div>
  );
};

export default GameControls;