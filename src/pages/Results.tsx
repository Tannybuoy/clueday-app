import { useMemo } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { getDailyPuzzle, loadStats, getResultMessage, getClueColor, getClueEmoji } from "@/lib/game-data";
import { toast } from "sonner";
import logo from "@/assets/logo.png";

type LetterStatus = "correct" | "present" | "absent";
interface PastGuess {
  letters: string[];
  colors: LetterStatus[];
}

const MAX_GUESSES = 5;

const colorMap: Record<LetterStatus | "empty", string> = {
  correct: "bg-[hsl(var(--signal-green))] text-white border-[hsl(var(--signal-green))]",
  present: "bg-[hsl(var(--signal-yellow))] text-white border-[hsl(var(--signal-yellow))]",
  absent: "bg-muted-foreground/60 text-white border-muted-foreground/60",
  empty: "bg-card border-border",
};

const Results = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { won = false, cluesUsed = 6, mistakes = 0, guesses = [], isArchive = false } = (location.state as any) || {};
  const puzzle = useMemo(() => getDailyPuzzle(), []);
  const WORD_LENGTH = puzzle.answer.length;
  const pastGuesses: PastGuess[] = guesses;
  const stats = loadStats();

  const winPct = stats.gamesPlayed > 0 ? Math.round((stats.wins / stats.gamesPlayed) * 100) : 0;
  const message = getResultMessage(cluesUsed, won);

  const handleShare = () => {
    const emojiMap: Record<string, string> = { correct: "🟦", present: "🟧", absent: "⬛" };
    const guessGrid = pastGuesses
      .map((g) => g.colors.map((c) => emojiMap[c] || "⬜").join(""))
      .join("\n");
    const score = won ? `${pastGuesses.length}/${MAX_GUESSES}` : `X/${MAX_GUESSES}`;
    const text = `ClueDay #${puzzle.id} ${score}\n\n${guessGrid}\nhttps://clueday.tanya.company`;
    navigator.clipboard.writeText(text);
    toast.success("Results copied to clipboard!");
  };

  const rows: { letters: string[]; colors: (LetterStatus | "empty")[] }[] = [];
  for (let i = 0; i < MAX_GUESSES; i++) {
    if (i < pastGuesses.length) {
      rows.push(pastGuesses[i]);
    } else {
      rows.push({ letters: Array(WORD_LENGTH).fill(""), colors: Array(WORD_LENGTH).fill("empty") });
    }
  }

  return (
    <div className="flex min-h-full flex-col items-center px-4 py-6 sm:px-6">
      <div className="flex flex-1 w-full flex-col items-center justify-center">
      <div className="w-full max-w-lg">
        {/* Result */}
        <div className="text-center mb-5">
          <a href="/"><img src={logo} alt="ClueDay" className="w-14 h-14 mx-auto mb-2" /></a>
          <h1
            className="text-3xl font-bold mb-1"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            {message}
          </h1>
          <p className="text-base font-semibold text-foreground uppercase tracking-widest mt-1">
            Word of the Day: {puzzle.answer}
          </p>
          {won && (
            <p className="text-sm text-muted-foreground mt-1">
              Solved in {cluesUsed} clue{cluesUsed > 1 ? "s" : ""} with {mistakes} mistake{mistakes !== 1 ? "s" : ""}
            </p>
          )}
        </div>

        {/* Guess Grid - no letters, compact */}
        <div className="mb-5 flex flex-col items-center">
          <div className="space-y-1">
            {rows.map((row, ri) => (
              <div key={ri} className="flex gap-1">
                {row.colors.map((status, li) => (
                  <div
                    key={li}
                    className={`w-8 h-8 rounded border ${colorMap[status]}`}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-4 gap-4 mb-6">
          {[
            { label: "Played", value: stats.gamesPlayed },
            { label: "Win %", value: winPct },
            { label: "Streak", value: stats.currentStreak },
            { label: "Max", value: stats.maxStreak },
          ].map((s) => (
            <div key={s.label} className="text-center">
              <div className="text-2xl font-bold" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                {s.value}
              </div>
              <div className="text-xs text-muted-foreground mt-0.5">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Share */}
        <button
          onClick={handleShare}
          className="w-full bg-primary text-primary-foreground py-3 rounded-full font-semibold text-base hover:opacity-90 transition-opacity"
        >
          Share Your Results
        </button>
        {isArchive ? (
          <>
            <button
              onClick={() => navigate("/archive")}
              className="w-full mt-3 border border-border text-foreground py-3 rounded-full font-semibold text-base hover:bg-muted transition-colors"
            >
              Back to Archive
            </button>
            <button
              onClick={() => navigate("/play")}
              className="w-full mt-3 border border-border text-foreground py-3 rounded-full font-semibold text-base hover:bg-muted transition-colors"
            >
              Today's Puzzle
            </button>
          </>
        ) : (
          <>
            <button
              onClick={() => navigate("/play", { state: { review: true } })}
              className="w-full mt-3 border border-border text-foreground py-3 rounded-full font-semibold text-base hover:bg-muted transition-colors"
            >
              Back to Puzzle
            </button>
            <button
              onClick={() => navigate("/archive")}
              className="w-full mt-3 border border-border text-foreground py-3 rounded-full font-semibold text-base hover:bg-muted transition-colors"
            >
              ClueDay Archive
            </button>
          </>
        )}
      </div>
      </div>
    </div>
  );
};

export default Results;
