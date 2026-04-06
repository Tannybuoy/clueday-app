import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Switch } from "@/components/ui/switch";
import type { GameSettings } from "@/lib/settings";

interface SettingsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  settings: GameSettings;
  onToggle: (key: keyof GameSettings) => void;
}

const settingsOptions: { key: keyof GameSettings; label: string; description: string }[] = [
  { key: "hardMode", label: "Hard Mode", description: "Any revealed hints must be used in subsequent guesses" },
  { key: "darkTheme", label: "Dark Theme", description: "Switch to a dark color scheme" },
  { key: "highContrast", label: "High Contrast Mode", description: "Contrast and colorblindness improvements" },
  { key: "onscreenOnly", label: "Onscreen Keyboard Input Only", description: "Ignore key input except from the onscreen keyboard. Most helpful for users using speech recognition or other assistive devices." },
];

const SettingsDialog = ({ open, onOpenChange, settings, onToggle }: SettingsDialogProps) => {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-center tracking-widest uppercase">Settings</DialogTitle>
        </DialogHeader>
        <div className="divide-y divide-border">
          {settingsOptions.map((opt) => (
            <div key={opt.key} className="flex items-center justify-between py-4 gap-4">
              <div className="flex-1">
                <p className="text-sm font-semibold text-foreground">{opt.label}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{opt.description}</p>
              </div>
              <Switch
                checked={settings[opt.key]}
                onCheckedChange={() => onToggle(opt.key)}
              />
            </div>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default SettingsDialog;
