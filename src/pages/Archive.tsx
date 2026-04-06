import { useNavigate } from "react-router-dom";
import { getArchivePuzzles, getDailyPuzzle, getAttemptedPuzzles } from "@/lib/game-data";
import { useMemo } from "react";
import logo from "@/assets/logo.png";
import { ArrowLeft } from "lucide-react";

const Archive = () => {
  const navigate = useNavigate();
  const puzzles = useMemo(() => getArchivePuzzles(), []);
  const currentPuzzle = useMemo(() => getDailyPuzzle(), []);
  const attempted = useMemo(() => getAttemptedPuzzles(), []);

  const pastPuzzles = puzzles.filter((p) => p.id > 0);
  const samplePuzzles = puzzles.filter((p) => p.id < 0);

  const handlePlay = (puzzleId: number) => {
    navigate("/play", { state: { archivePuzzleId: puzzleId } });
  };

  return (
    <div className="flex min-h-full flex-col items-center px-4 py-6 sm:px-6">
      <div className="w-full max-w-lg">
        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <button
            onClick={() => navigate(-1)}
            className="p-2 rounded-full hover:bg-muted transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <a href="https://clueday.tanya.company">
            <img src={logo} alt="ClueDay" className="w-10 h-10" />
          </a>
          <h1
            className="text-2xl font-bold"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            ClueDay Archive
          </h1>
        </div>

        {/* Past Puzzles */}
        {pastPuzzles.length > 0 && (
          <div className="mb-8">
            <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-widest mb-3">
              Past Puzzles
            </h2>
            <div className="space-y-2">
              {pastPuzzles.map((p) => {
                const puzzleDate = new Date(
                  new Date(2026, 3, 4).getTime() + (p.id - 1) * 86400000
                );
                const dateStr = puzzleDate.toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                });
                return (
                  <button
                    key={p.id}
                    onClick={() => handlePlay(p.id)}
                    className={`w-full flex items-center justify-between p-4 rounded-xl border transition-colors text-left ${
                      attempted.has(p.id)
                        ? "border-border/50 bg-muted/50 opacity-60 hover:opacity-80"
                        : "border-border bg-card hover:bg-muted"
                    }`}
                  >
                    <div>
                      <span className="font-semibold">Puzzle #{p.id}</span>
                      <span className="text-sm text-muted-foreground ml-2">
                        {dateStr}
                      </span>
                    </div>
                    <span className="text-sm font-medium text-primary">
                      {attempted.has(p.id) ? "Replay →" : "Play →"}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Sample Puzzles */}
        <div>
          <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-widest mb-3">
            Sample Puzzles
          </h2>
          <div className="space-y-2">
            {samplePuzzles.map((p, i) => (
              <button
                key={p.id}
                onClick={() => handlePlay(p.id)}
                className={`w-full flex items-center justify-between p-4 rounded-xl border transition-colors text-left ${
                  attempted.has(p.id)
                    ? "border-border/50 bg-muted/50 opacity-60 hover:opacity-80"
                    : "border-border bg-card hover:bg-muted"
                }`}
              >
                <div>
                  <span className="font-semibold">Sample #{i + 1}</span>
                  <span className="text-sm text-muted-foreground ml-2">
                    Practice puzzle
                  </span>
                </div>
                <span className="text-sm font-medium text-primary">
                  {attempted.has(p.id) ? "Replay →" : "Play →"}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Archive;
