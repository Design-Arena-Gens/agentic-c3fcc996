"use client";

import { useMemo, useState } from "react";
import styles from "./page.module.css";

type Player = "X" | "O";
type CellValue = Player | "";

const WINNING_COMBINATIONS: number[][] = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

interface Score {
  X: number;
  O: number;
  draws: number;
  games: number;
}

function calculateWinner(board: CellValue[]): {
  winner: Player | null;
  line: number[] | null;
} {
  for (const [a, b, c] of WINNING_COMBINATIONS) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { winner: board[a], line: [a, b, c] };
    }
  }

  return { winner: null, line: null };
}

export default function Home() {
  const [board, setBoard] = useState<CellValue[]>(Array(9).fill(""));
  const [currentPlayer, setCurrentPlayer] = useState<Player>("X");
  const [score, setScore] = useState<Score>({ X: 0, O: 0, draws: 0, games: 0 });
  const [startedWith, setStartedWith] = useState<Player>("X");

  const { winner, line } = useMemo(() => calculateWinner(board), [board]);
  const isDraw = !winner && board.every((cell) => cell !== "");

  const statusMessage = useMemo(() => {
    if (winner) {
      return `${winner} wins!`;
    }
    if (isDraw) {
      return "It's a draw!";
    }
    return `${currentPlayer}'s turn`;
  }, [currentPlayer, isDraw, winner]);

  const handleCellClick = (index: number) => {
    if (board[index] !== "" || winner) {
      return;
    }

    setBoard((prev) => {
      const updated = [...prev];
      updated[index] = currentPlayer;
      return updated;
    });
    setCurrentPlayer((prev) => (prev === "X" ? "O" : "X"));
  };

  const handleNewRound = () => {
    const hasResult = Boolean(winner) || isDraw;

    if (hasResult) {
      setScore((prev) => {
        const nextScore: Score = {
          ...prev,
          games: prev.games + 1,
        };

        if (winner) {
          nextScore[winner] += 1;
        } else {
          nextScore.draws += 1;
        }

        return nextScore;
      });
    }

    const nextStarter = hasResult ? (startedWith === "X" ? "O" : "X") : startedWith;

    setBoard(Array(9).fill(""));
    setStartedWith(nextStarter);
    setCurrentPlayer(nextStarter);
  };

  const handleReset = () => {
    setBoard(Array(9).fill(""));
    setCurrentPlayer("X");
    setStartedWith("X");
    setScore({ X: 0, O: 0, draws: 0, games: 0 });
  };

  return (
    <div className={styles.wrapper}>
      <header className={styles.header}>
        <h1 className={styles.title}>Tic Tac Toe</h1>
        <p className={styles.subtitle}>
          Play head-to-head tic tac toe directly in your browser.
        </p>
      </header>

      <main className={styles.layout}>
        <section className={styles.scoreboard}>
          <h2>Scoreboard</h2>
          <div className={styles.scoreGrid}>
            <div>
              <span className={styles.label}>Player X</span>
              <span className={styles.value}>{score.X}</span>
            </div>
            <div>
              <span className={styles.label}>Player O</span>
              <span className={styles.value}>{score.O}</span>
            </div>
            <div>
              <span className={styles.label}>Draws</span>
              <span className={styles.value}>{score.draws}</span>
            </div>
            <div>
              <span className={styles.label}>Rounds</span>
              <span className={styles.value}>{score.games}</span>
            </div>
          </div>
          <div className={styles.controls}>
            <button type="button" onClick={handleNewRound} className={styles.primaryButton}>
              New Round
            </button>
            <button type="button" onClick={handleReset} className={styles.secondaryButton}>
              Reset Game
            </button>
          </div>
          <div className={styles.status} aria-live="polite">
            {statusMessage}
          </div>
        </section>

        <section className={styles.board} aria-label="Tic Tac Toe board">
          {board.map((cell, index) => {
            const isWinningCell = line?.includes(index);
            return (
              <button
                key={index}
                type="button"
                className={`${styles.cell} ${isWinningCell ? styles.winningCell : ""}`}
                onClick={() => handleCellClick(index)}
                aria-label={`Cell ${index + 1}, ${cell === "" ? "empty" : cell}`}
                disabled={cell !== "" || !!winner}
              >
                {cell}
              </button>
            );
          })}
        </section>
      </main>
    </div>
  );
}
