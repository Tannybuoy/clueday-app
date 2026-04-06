

## Statistics Popup — Plan

### What We're Building
A statistics dialog (popup) accessible via a **bar-chart icon** button next to the settings icon in the game header. It will show:

1. **Summary stats**: Games Played, Win %, Current Streak, Max Streak
2. **Guess Distribution**: A horizontal bar chart showing how many games the user won on guess 1, 2, 3, 4, or 5

### Data Changes

**Extend `GameStats` in `src/lib/game-data.ts`**:
- Add `guessDistribution: number[]` (array of 5 numbers, index 0 = won on guess 1, etc.)
- Update `loadStats()` to default `guessDistribution` to `[0,0,0,0,0]` if missing
- Update `saveStats()` — no changes needed (already saves the full object)

**Update `finishGame` in `src/pages/Game.tsx`**:
- When the player wins, increment `guessDistribution[guessNumber - 1]` in the stats before saving

### UI Changes

**New component: `src/components/StatsDialog.tsx`**:
- Dialog with summary stats in a row (Games Played, Win %, Current Streak, Max Streak)
- Guess distribution as horizontal bars (pure CSS, no chart library needed) — each row labeled "1" through "5" with a proportional bar and count
- Styled consistently with the existing SettingsDialog

**Update `src/pages/Game.tsx`**:
- Import `BarChart3` from lucide-react
- Add a stats icon button next to the settings button in the header
- Add state `showStats` and render `<StatsDialog>`

### Technical Notes
- Guess distribution bars use simple `div` widths calculated as percentage of max value — no need for recharts
- Backward compatible: existing users without `guessDistribution` get zeros initialized

