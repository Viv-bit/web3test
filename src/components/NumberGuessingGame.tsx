import React, { useState, useEffect } from 'react';

const NumberGuessingGame: React.FC = () => {
  const [secretNumber, setSecretNumber] = useState<number>(0);
  const [guess, setGuess] = useState<string>('');
  const [message, setMessage] = useState<string>('Guess a number between 1 and 100');
  const [attemptsLeft, setAttemptsLeft] = useState<number>(5);
  const [gameOver, setGameOver] = useState<boolean>(false);

  // Generate random secret number on mount or restart
  useEffect(() => {
    setSecretNumber(Math.floor(Math.random() * 100) + 1);
  }, []);

  const handleGuessChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setGuess(e.target.value);
  };

  const handleGuessSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (gameOver) return;

    // Trim whitespace and check if input is empty
    const trimmed = guess.trim();
    if (trimmed === '') {
      setMessage('⚠️ Please enter a number.');
      return;
    }

    // Try parsing input
    const playerGuess = Number(trimmed);

    // Check if input is a valid number
    if (isNaN(playerGuess)) {
      setMessage('⚠️ Invalid input! Enter a numeric value.');
      return;
    }

    // Check range validity
    if (playerGuess < 1 || playerGuess > 100) {
      setMessage('🚫 Number must be between 1 and 100.');
      return;
    }

    // Handle correct, low, or high guess
    if (playerGuess === secretNumber) {
      setMessage('🎉 Correct! You guessed the number!');
      setGameOver(true);
      return;
    } else if (playerGuess < secretNumber) {
      setMessage('⬆️ Too low! Try a higher number.');
    } else {
      setMessage('⬇️ Too high! Try a lower number.');
    }

    // Deduct attempt only for valid guesses
    setAttemptsLeft((prev) => prev - 1);
  };

  // Watch attempts — end game when exhausted
  useEffect(() => {
    if (attemptsLeft <= 0 && !gameOver) {
      setMessage(`💀 Game Over! The correct number was ${secretNumber}.`);
      setGameOver(true);
    }
  }, [attemptsLeft, gameOver, secretNumber]);

  // Restart game logic
  const restartGame = () => {
    setSecretNumber(Math.floor(Math.random() * 100) + 1);
    setGuess('');
    setMessage('Guess a number between 1 and 100');
    setAttemptsLeft(5);
    setGameOver(false);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-100 to-purple-200">
      <div className="bg-white shadow-lg rounded-xl p-6 w-full max-w-sm text-center">
        <h1 className="text-2xl font-bold mb-4 text-blue-700">🔢 Number Guessing Game</h1>

        <form onSubmit={handleGuessSubmit}>
          <input
            type="text"
            value={guess}
            onChange={handleGuessChange}
            disabled={gameOver}
            placeholder="Enter a number (1–100)"
            className="w-full p-2 border rounded mb-3 text-center focus:outline-none focus:ring focus:ring-blue-300"
          />
          <button
            type="submit"
            disabled={gameOver}
            className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
          >
            Submit Guess
          </button>
        </form>

        <p className="text-lg mt-4 font-medium">{message}</p>

        {!gameOver && (
          <p className="text-sm mt-2 text-gray-600">
            Attempts left: <span className="font-bold">{attemptsLeft}</span>
          </p>
        )}

        {gameOver && (
          <button
            onClick={restartGame}
            className="mt-4 bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition"
          >
            Restart Game
          </button>
        )}
      </div>
    </div>
  );
};

export default NumberGuessingGame;
