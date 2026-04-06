import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { loadStats } from "@/lib/game-data";

interface StatsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const StatsDialog = ({ open, onOpenChange }: StatsDialogProps) => {
  const stats = loadStats();
  const winPct = stats.gamesPlayed > 0 ? Math.round((stats.wins / stats.gamesPlayed) * 100) : 0;
  const maxDist = Math.max(...stats.guessDistribution, 1);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-center tracking-widest uppercase">Statistics</DialogTitle>
        </DialogHeader>

        {/* Summary stats */}
        <div className="grid grid-cols-4 gap-2 text-center py-2">
          {[
            { value: stats.gamesPlayed, label: "Played" },
            { value: winPct, label: "Win %" },
            { value: stats.currentStreak, label: "Current Streak" },
            { value: stats.maxStreak, label: "Max Streak" },
          ].map((s) => (
            <div key={s.label}>
              <p className="text-2xl font-bold text-foreground">{s.value}</p>
              <p className="text-[10px] text-muted-foreground leading-tight">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Guess Distribution */}
        <div className="pt-2">
          <p className="text-xs font-semibold text-foreground mb-2 uppercase tracking-wider">Guess Distribution</p>
          <div className="space-y-1.5">
            {stats.guessDistribution.map((count, i) => (
              <div key={i} className="flex items-center gap-2">
                <span className="text-sm font-semibold text-foreground w-4 text-right">{i < 5 ? i + 1 : "X"}</span>
                <div className="flex-1 flex items-center">
                  <div
                    className={`${i < 5 ? "bg-primary" : "bg-[hsl(var(--signal-yellow))]"} text-primary-foreground text-xs font-semibold px-2 py-0.5 rounded-sm text-right min-w-[24px]`}
                    style={{ width: `${Math.max((count / maxDist) * 100, 8)}%` }}
                  >
                    {count}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default StatsDialog;
