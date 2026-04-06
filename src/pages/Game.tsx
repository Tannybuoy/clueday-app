import { useState, useEffect, useCallback, useRef, useMemo } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { getDailyPuzzle, getPuzzleById, loadStats, saveStats, getClueColor, markPlayedToday, saveGameResult, loadGameResult, msUntilNextDay, markPuzzleAttempted } from "@/lib/game-data";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogClose } from "@/components/ui/dialog";
import { HelpCircle, Settings, BarChart3, X, ArrowLeft } from "lucide-react";
import { toast } from "sonner";
import logo from "@/assets/logo.png";
import SettingsDialog from "@/components/SettingsDialog";
import { loadSettings, saveSettings, type GameSettings } from "@/lib/settings";
import StatsDialog from "@/components/StatsDialog";
import { updateStatusBarForTheme } from "@/lib/native";

const MAX_GUESSES = 5;

type LetterStatus = "correct" | "present" | "absent";

interface PastGuess {
  letters: string[];
  colors: LetterStatus[];
}

const colorMap: Record<LetterStatus, string> = {
  correct: "bg-[hsl(var(--signal-green))] text-white border-[hsl(var(--signal-green))]",
  present: "bg-[hsl(var(--signal-yellow))] text-white border-[hsl(var(--signal-yellow))]",
  absent: "bg-muted-foreground/60 text-white border-muted-foreground/60",
};

const KEYBOARD_ROWS = [
  ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P"],
  ["A", "S", "D", "F", "G", "H", "J", "K", "L"],
  ["ENTER", "Z", "X", "C", "V", "B", "N", "M", "←"],
];

const Game = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const isReview = !!(location.state as any)?.review;
  const archivePuzzleId = (location.state as any)?.archivePuzzleId as number | undefined;
  const isArchive = archivePuzzleId !== undefined;
  const savedResult = isReview && !isArchive ? loadGameResult() : null;

  const puzzle = useMemo(() => {
    if (archivePuzzleId !== undefined) return getPuzzleById(archivePuzzleId);
    return getDailyPuzzle();
  }, [archivePuzzleId]);
  const answer = puzzle.answer.toLowerCase();
  const WORD_LENGTH = answer.length;

  function evaluateGuess(guess: string): PastGuess {
    const g = guess.toLowerCase().split("");
    const a = answer.split("");
    const colors: LetterStatus[] = Array(WORD_LENGTH).fill("absent");
    const answerUsed = Array(WORD_LENGTH).fill(false);

    g.forEach((ch, i) => {
      if (ch === a[i]) { colors[i] = "correct"; answerUsed[i] = true; }
    });
    g.forEach((ch, i) => {
      if (colors[i] === "correct") return;
      const idx = a.findIndex((c, j) => c === ch && !answerUsed[j]);
      if (idx !== -1) { colors[i] = "present"; answerUsed[idx] = true; }
    });

    return { letters: guess.toUpperCase().split(""), colors };
  }

  const [revealedCount, setRevealedCount] = useState(savedResult ? (savedResult.revealedCount || savedResult.cluesUsed || 1) : 1);
  const [currentGuess, setCurrentGuess] = useState("");
  const [pastGuesses, setPastGuesses] = useState<PastGuess[]>(
    savedResult ? (savedResult.guesses as PastGuess[]) : []
  );
  const [shake, setShake] = useState(false);
  const [gameOver, setGameOver] = useState(!!isReview);
  const [checking, setChecking] = useState(false);
  const validWordCache = useRef<Record<string, boolean>>({});

  const [showHelp, setShowHelp] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showStats, setShowStats] = useState(false);
  const [settings, setSettings] = useState<GameSettings>(loadSettings);

  const handleToggleSetting = useCallback((key: keyof GameSettings) => {
    setSettings((prev) => {
      const updated = { ...prev, [key]: !prev[key] };
      saveSettings(updated);
      return updated;
    });
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", settings.darkTheme);
    document.documentElement.classList.toggle("high-contrast", settings.highContrast);
    updateStatusBarForTheme(settings.darkTheme);
    return () => {
      document.documentElement.classList.remove("dark");
      document.documentElement.classList.remove("high-contrast");
    };
  }, [settings.darkTheme, settings.highContrast]);

  // Auto-reset at midnight for new daily puzzle (skip for archive)
  useEffect(() => {
    if (isArchive) return;
    const ms = msUntilNextDay();
    const timer = setTimeout(() => {
      window.location.href = "/";
    }, ms + 1000);
    return () => clearTimeout(timer);
  }, [isArchive]);

  const today = new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });

  const keyStatuses = useCallback((): Record<string, LetterStatus> => {
    const map: Record<string, LetterStatus> = {};
    pastGuesses.forEach((pg) => {
      pg.letters.forEach((letter, i) => {
        const status = pg.colors[i];
        const existing = map[letter];
        if (!existing || status === "correct" || (status === "present" && existing === "absent")) {
          map[letter] = status;
        }
      });
    });
    return map;
  }, [pastGuesses]);

  const finishGame = useCallback((won: boolean, clues: number, mist: number, guesses: PastGuess[]) => {
    if (!isArchive) {
      const stats = loadStats();
      stats.gamesPlayed++;
      if (won) {
        stats.wins++;
        stats.currentStreak++;
        stats.maxStreak = Math.max(stats.maxStreak, stats.currentStreak);
        stats.guessDistribution[guesses.length - 1] = (stats.guessDistribution[guesses.length - 1] || 0) + 1;
      } else {
        stats.currentStreak = 0;
      }
      saveStats(stats);
      markPlayedToday();
      const result = { won, cluesUsed: clues, mistakes: mist, guesses, puzzleId: puzzle.id, revealedCount: clues };
      saveGameResult(result);
    }
    markPuzzleAttempted(puzzle.id);
    const resultState = { won, cluesUsed: clues, mistakes: mist, guesses, puzzleId: puzzle.id, isArchive };
    setTimeout(() => navigate("/results", { state: resultState }), 1200);
  }, [navigate, puzzle.id, isArchive]);

  const checkWord = useCallback(async (word: string): Promise<boolean> => {
    const lower = word.toLowerCase();
    if (lower === answer) return true;
    if (lower in validWordCache.current) return validWordCache.current[lower];
    try {
      const res = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${lower}`);
      const valid = res.ok;
      validWordCache.current[lower] = valid;
      return valid;
    } catch {
      return true;
    }
  }, [answer]);

  const checkHardMode = useCallback((guess: string): string | null => {
    if (!settings.hardMode || pastGuesses.length === 0) return null;
    const guessLower = guess.toLowerCase();
    for (const pg of pastGuesses) {
      for (let i = 0; i < pg.letters.length; i++) {
        const letter = pg.letters[i].toLowerCase();
        if (pg.colors[i] === "correct" && guessLower[i] !== letter) {
          return "Guess must contain the revealed letters";
        }
        if (pg.colors[i] === "present" && !guessLower.includes(letter)) {
          return "Guess must contain the revealed letters";
        }
      }
    }
    return null;
  }, [pastGuesses, settings.hardMode]);

  const handleSubmit = useCallback(async () => {
    if (currentGuess.length < WORD_LENGTH || gameOver || checking) return;

    setChecking(true);
    const isValid = await checkWord(currentGuess);
    setChecking(false);

    if (!isValid) {
      toast.error("Not a valid word");
      setShake(true);
      setTimeout(() => setShake(false), 500);
      return;
    }

    const hardModeError = checkHardMode(currentGuess);
    if (hardModeError) {
      toast.error(hardModeError);
      setShake(true);
      setTimeout(() => setShake(false), 500);
      return;
    }

    if (currentGuess.toLowerCase() === answer) {
      const winGuess = evaluateGuess(currentGuess);
      const allGuesses = [...pastGuesses, winGuess];
      setPastGuesses(allGuesses);
      setGameOver(true);
      finishGame(true, revealedCount, pastGuesses.length, allGuesses);
      return;
    }

    const result = evaluateGuess(currentGuess);
    const newPast = [...pastGuesses, result];
    setPastGuesses(newPast);
    const newRevealed = Math.min(revealedCount + 1, puzzle.clues.length);
    setRevealedCount(newRevealed);
    setCurrentGuess("");
    setShake(true);
    setTimeout(() => setShake(false), 500);

    if (newPast.length >= MAX_GUESSES) {
      setGameOver(true);
      setTimeout(() => {
        const stats = loadStats();
        stats.gamesPlayed++;
        stats.currentStreak = 0;
        stats.guessDistribution[5] = (stats.guessDistribution[5] || 0) + 1;
        saveStats(stats);
        markPlayedToday();
        const result = { won: false, cluesUsed: newRevealed, mistakes: newPast.length, guesses: newPast, puzzleId: puzzle.id, revealedCount: newRevealed };
        saveGameResult(result);
        navigate("/results", { state: result });
      }, 1200);
    }
  }, [currentGuess, gameOver, checking, revealedCount, pastGuesses, finishGame, navigate, checkWord, checkHardMode, WORD_LENGTH, answer, puzzle]);

  const handleKey = useCallback((key: string) => {
    if (gameOver) return;
    if (key === "ENTER") { handleSubmit(); return; }
    if (key === "←" || key === "BACKSPACE") { setCurrentGuess((prev) => prev.slice(0, -1)); return; }
    if (/^[A-Z]$/.test(key) && currentGuess.length < WORD_LENGTH) {
      setCurrentGuess((prev) => prev + key);
    }
  }, [gameOver, currentGuess, handleSubmit, WORD_LENGTH]);

  useEffect(() => {
    if (settings.onscreenOnly) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const key = e.key.toUpperCase();
      if (key === "ENTER" || key === "BACKSPACE" || /^[A-Z]$/.test(key)) {
        e.preventDefault();
        handleKey(key === "BACKSPACE" ? "←" : key);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handleKey, settings.onscreenOnly]);

  const statuses = keyStatuses();

  const rows: { letters: string[]; colors: (LetterStatus | "empty" | "tbd")[] }[] = [];
  for (let i = 0; i < MAX_GUESSES; i++) {
    if (i < pastGuesses.length) {
      rows.push({ letters: pastGuesses[i].letters, colors: pastGuesses[i].colors });
    } else if (i === pastGuesses.length && !gameOver) {
      const letters = currentGuess.padEnd(WORD_LENGTH, " ").split("").slice(0, WORD_LENGTH);
      rows.push({ letters: letters.map((l) => (l === " " ? "" : l)), colors: Array(WORD_LENGTH).fill("tbd") });
    } else {
      rows.push({ letters: Array(WORD_LENGTH).fill(""), colors: Array(WORD_LENGTH).fill("empty") });
    }
  }

  return (
    <div className="flex min-h-full flex-col items-center px-4 py-6 sm:px-6">
      {/* Header */}
      <div className="w-full max-w-4xl mb-6">
        <div className="flex items-center justify-between">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
            aria-label="Go back"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </button>
          <div className="flex items-center gap-2">
            <a href="/" className="flex items-center gap-2 cursor-pointer">
              <img src={logo} alt="ClueDay" className="w-8 h-8" />
              <h1 className="text-3xl font-bold tracking-tight" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                ClueDay
              </h1>
            </a>
            <button
              onClick={() => setShowHelp(true)}
              className="w-7 h-7 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-foreground transition-colors"
              aria-label="How to play"
            >
              <HelpCircle className="w-4 h-4" />
            </button>
            <button
              onClick={() => setShowStats(true)}
              className="w-7 h-7 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-foreground transition-colors"
              aria-label="Statistics"
            >
              <BarChart3 className="w-4 h-4" />
            </button>
            <button
              onClick={() => setShowSettings(true)}
              className="w-7 h-7 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-foreground transition-colors"
              aria-label="Settings"
            >
              <Settings className="w-4 h-4" />
            </button>
          </div>
          {/* Spacer to balance the back button */}
          <div className="w-[52px]" />
        </div>
        <p className="text-sm text-muted-foreground mt-1 text-center">{today}</p>
      </div>

      {/* How to Play Dialog */}
      <Dialog open={showHelp} onOpenChange={setShowHelp}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold">How to Play</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 text-sm text-foreground">
            <p className="text-base text-muted-foreground">
              Guess the hidden word using the clues provided.
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li>You start with <strong>1 clue</strong> and get <strong>{MAX_GUESSES} guesses</strong>.</li>
              <li>Each wrong guess reveals <strong>a new clue</strong>.</li>
              <li>Type your guess and tap <strong>'Enter'</strong> to submit.</li>
            </ul>
            <div>
              <p className="font-semibold mb-2">Examples</p>
              {/* Example 1: correct */}
              <div className="mb-3">
                <div className="flex gap-1 mb-1">
                  {["B", "R", "I", "D", "G", "E"].map((l, i) => (
                    <div key={i} className={`w-9 h-9 rounded border-2 flex items-center justify-center text-sm font-bold ${i === 0 ? "bg-[hsl(var(--signal-green))] text-white border-[hsl(var(--signal-green))]" : "bg-card text-foreground border-border"}`}>{l}</div>
                  ))}
                </div>
                <p className="text-xs text-muted-foreground"><strong>B</strong> is in the word and in the correct spot.</p>
              </div>
              {/* Example 2: present */}
              <div className="mb-3">
                <div className="flex gap-1 mb-1">
                  {["F", "L", "I", "G", "H", "T"].map((l, i) => (
                    <div key={i} className={`w-9 h-9 rounded border-2 flex items-center justify-center text-sm font-bold ${i === 1 ? "bg-[hsl(var(--signal-yellow))] text-white border-[hsl(var(--signal-yellow))]" : "bg-card text-foreground border-border"}`}>{l}</div>
                  ))}
                </div>
                <p className="text-xs text-muted-foreground"><strong>L</strong> is in the word but in the wrong spot.</p>
              </div>
              {/* Example 3: absent */}
              <div className="mb-3">
                <div className="flex gap-1 mb-1">
                  {["G", "A", "R", "D", "E", "N"].map((l, i) => (
                    <div key={i} className={`w-9 h-9 rounded border-2 flex items-center justify-center text-sm font-bold ${i === 3 ? "bg-muted-foreground/60 text-white border-muted-foreground/60" : "bg-card text-foreground border-border"}`}>{l}</div>
                  ))}
                </div>
                <p className="text-xs text-muted-foreground"><strong>D</strong> is not in the word in any spot.</p>
              </div>
            </div>
            <div>
              <p className="font-semibold mb-2">Clue Difficulty</p>
              <p className="text-muted-foreground">
                Early clues are vague — later clues get more specific. Solve it with fewer clues for a better score!
              </p>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <SettingsDialog
        open={showSettings}
        onOpenChange={setShowSettings}
        settings={settings}
        onToggle={handleToggleSetting}
      />

      <StatsDialog open={showStats} onOpenChange={setShowStats} />

      {/* Two-column layout on desktop, stacked on mobile */}
      <div className="w-full max-w-4xl flex flex-col md:flex-row md:gap-10 md:items-start">
        {/* Left column: Clues */}
        <div className="w-full md:w-[340px] md:shrink-0 mb-6 md:mb-0">
          <p className="text-xs font-semibold text-foreground mb-2">Clues</p>
          <div className="space-y-2">
            {puzzle.clues.slice(0, revealedCount).map((clue, i) => (
              <div
                key={i}
                className="bg-card border border-border rounded-xl px-5 py-3 text-center font-medium text-card-foreground animate-in fade-in slide-in-from-bottom-2 duration-300 text-sm"
              >
                {clue}
              </div>
            ))}
          </div>
          <p className="text-xs text-muted-foreground mt-3">
            Clues: {revealedCount} / {puzzle.clues.length}
          </p>
          <p className="text-muted-foreground mt-2 text-xs hidden md:block">
            Guess the {WORD_LENGTH}-letter word — each wrong guess reveals a new clue!
          </p>
        </div>

        {/* Right column: Grid + Keyboard */}
        <div className="flex-1 flex flex-col items-center">
          <p className="text-xs font-semibold text-foreground mb-2 self-start md:self-center">Your Guesses</p>
          <div className="space-y-1.5 mb-4">
            {rows.map((row, ri) => (
              <div
                key={ri}
                className={`flex justify-center gap-1.5 ${ri === pastGuesses.length && !gameOver && shake ? "animate-shake" : ""}`}
              >
                {row.letters.map((letter, li) => {
                  const status = row.colors[li];
                  let cellClass = "w-12 h-12 rounded border-2 flex items-center justify-center text-lg font-bold uppercase transition-colors ";
                  if (status === "correct" || status === "present" || status === "absent") {
                    cellClass += colorMap[status];
                  } else if (status === "tbd" && letter) {
                    cellClass += "bg-card text-foreground border-foreground/40";
                  } else {
                    cellClass += "bg-card text-foreground border-border";
                  }
                  return <div key={li} className={cellClass}>{letter}</div>;
                })}
              </div>
            ))}
          </div>

          {/* Keyboard */}
          {!isReview && (
            <div className="w-full max-w-md mt-2">
              {KEYBOARD_ROWS.map((row, ri) => (
                <div key={ri} className="flex justify-center gap-1 mb-1">
                  {row.map((key) => {
                    const status = statuses[key];
                    let btnClass = "h-12 rounded font-semibold uppercase transition-colors select-none ";
                    if (key === "ENTER" || key === "←") {
                      btnClass += "flex-[1.5] px-1 text-[10px] leading-tight bg-muted text-foreground hover:bg-muted-foreground/20 overflow-hidden whitespace-nowrap flex items-center justify-center";
                    } else if (status === "correct") {
                      btnClass += "flex-1 max-w-[36px] bg-[hsl(var(--signal-green))] text-white";
                    } else if (status === "present") {
                      btnClass += "flex-1 max-w-[36px] bg-[hsl(var(--signal-yellow))] text-white";
                    } else if (status === "absent") {
                      btnClass += "flex-1 max-w-[36px] bg-muted-foreground/50 text-white";
                    } else {
                      btnClass += "flex-1 max-w-[36px] bg-muted text-foreground hover:bg-muted-foreground/20";
                    }
                    return <button key={key} className={btnClass} onClick={() => handleKey(key)}>{key}</button>;
                  })}
                </div>
              ))}
            </div>
          )}

          {/* Review mode: show answer and link to results */}
          {isReview && savedResult && (
            <div className="text-center mt-4 space-y-3">
              <p className="text-sm text-muted-foreground">
                {savedResult.won
                  ? `You solved it in ${savedResult.cluesUsed} clue${savedResult.cluesUsed > 1 ? "s" : ""}!`
                  : "You didn't get this one."}
              </p>
              <p className="text-base font-semibold uppercase tracking-widest">
                Answer: {puzzle.answer}
              </p>
              <div className="flex flex-col items-center gap-3 w-full max-w-xs mx-auto">
                <button
                  onClick={() => navigate("/results", { state: savedResult })}
                  className="w-full bg-primary text-primary-foreground py-2.5 rounded-full font-semibold hover:opacity-90 transition-opacity"
                >
                  View Results
                </button>
                <button
                  onClick={() => navigate("/archive")}
                  className="w-full border border-border text-foreground py-2.5 rounded-full font-semibold hover:bg-muted transition-colors"
                >
                  ClueDay Archive
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
      <div className="h-6 shrink-0" aria-hidden="true" />
    </div>
  );
};

export default Game;
