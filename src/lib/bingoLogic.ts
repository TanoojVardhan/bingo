// Utility functions for Bingo logic

export function checkBingo(marked: boolean[]): number[][] {
  // Returns array of completed line indices (rows, cols, diags)
  const lines: number[][] = [];
  // Rows
  for (let r = 0; r < 5; r++) {
    const row = Array.from({ length: 5 }, (_, i) => r * 5 + i);
    if (row.every(i => marked[i])) lines.push(row);
  }
  // Columns
  for (let c = 0; c < 5; c++) {
    const col = Array.from({ length: 5 }, (_, i) => i * 5 + c);
    if (col.every(i => marked[i])) lines.push(col);
  }
  // Diagonals
  const diag1 = [0, 6, 12, 18, 24];
  const diag2 = [4, 8, 12, 16, 20];
  if (diag1.every(i => marked[i])) lines.push(diag1);
  if (diag2.every(i => marked[i])) lines.push(diag2);
  return lines;
}

export function bingoProgress(completed: number): string {
  const letters = "BINGO";
  return letters.slice(0, Math.min(completed, 5));
}
