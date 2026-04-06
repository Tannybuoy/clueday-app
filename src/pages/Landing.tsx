import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getDailyPuzzle, hasPlayedToday, loadGameResult, msUntilNextDay } from "@/lib/game-data";
import logo from "@/assets/logo.png";

const Landing = () => {
  const navigate = useNavigate();
  const played = hasPlayedToday();
  const savedResult = loadGameResult();

  // Auto-refresh at midnight for new daily puzzle
  useEffect(() => {
    const timer = setTimeout(() => window.location.reload(), msUntilNextDay() + 1000);
    return () => clearTimeout(timer);
  }, []);
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const handlePlay = () => {
    if (played && savedResult) {
      navigate("/play", { state: { review: true } });
    } else {
      navigate("/play");
    }
  };

  return (
    <div className="flex min-h-full flex-col items-center px-4 py-6 sm:px-6">
      <div className="flex flex-1 w-full flex-col items-center justify-center">
      <div className="flex flex-col items-center gap-8 max-w-md w-full text-center">
        {/* Logo */}
        <img src={logo} alt="ClueDay" className="w-20 h-20" />

        {/* Heading */}
        <div className="space-y-3">
          <h1 className="text-5xl font-bold" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
            {played ? "Welcome Back!" : "Welcome!"}
          </h1>
          <p className="text-muted-foreground text-lg leading-relaxed">
            {played ? (
              <>Great job on today's puzzle!<br />Check out your progress.</>
            ) : (
              <>Guess the answer with the fewest clues.<br />How sharp is your intuition?</>
            )}
          </p>
        </div>

        <div className="flex flex-col items-center gap-3 w-full max-w-xs">
          <button
            onClick={handlePlay}
            className="w-full bg-primary text-primary-foreground py-3.5 rounded-full text-lg font-semibold tracking-wide hover:opacity-90 transition-opacity"
          >
            {played ? "Admire Puzzle" : "Play ClueDay"}
          </button>
          <button
            onClick={() => navigate("/archive")}
            className="w-full border border-border text-foreground py-3.5 rounded-full text-lg font-semibold tracking-wide hover:bg-muted transition-colors"
          >
            ClueDay Archive
          </button>
        </div>

        {/* Footer */}
        <div className="mt-8 space-y-1 text-sm text-muted-foreground">
          <p>{today}</p>
          <p>Puzzle #{getDailyPuzzle().id} · A daily clue game</p>
        </div>
      </div>
      </div>
    </div>
  );
};

export default Landing;
