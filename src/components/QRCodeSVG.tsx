import React from 'react';

interface QRCodeSVGProps {
  value: string;
  size?: number;
  bgColor?: string;
  fgColor?: string;
  logoUrl?: string;
}

export const QRCodeSVG: React.FC<QRCodeSVGProps> = ({
  value,
  size = 200,
  bgColor = '#FFFFFF',
  fgColor = '#1E293B',
  logoUrl,
}) => {
  // Deterministic 21x21 QR code grid simulation based on input value string hash
  const gridSize = 21;
  const generateGrid = (str: string) => {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      hash = (hash << 5) - hash + str.charCodeAt(i);
      hash |= 0;
    }
    
    const matrix: boolean[][] = Array(gridSize).fill(false).map(() => Array(gridSize).fill(false));

    // Helper for position detection patterns (top-left, top-right, bottom-left 7x7 finders)
    const addFinder = (row: number, col: number) => {
      for (let r = 0; r < 7; r++) {
        for (let c = 0; c < 7; c++) {
          if (
            r === 0 || r === 6 || col === 0 || col === 6 ||
            (r >= 2 && r <= 4 && c >= 2 && c <= 4)
          ) {
            if (row + r < gridSize && col + c < gridSize) {
              matrix[row + r][col + c] = true;
            }
          }
        }
      }
    };

    addFinder(0, 0);
    addFinder(0, gridSize - 7);
    addFinder(gridSize - 7, 0);

    // Timing patterns
    for (let i = 8; i < gridSize - 8; i++) {
      matrix[6][i] = i % 2 === 0;
      matrix[i][6] = i % 2 === 0;
    }

    // Pseudo-data bits based on string hash
    let bitIdx = 0;
    for (let r = 0; r < gridSize; r++) {
      for (let c = 0; c < gridSize; c++) {
        // Skip finder zones
        if (
          (r < 7 && c < 7) ||
          (r < 7 && c >= gridSize - 7) ||
          (r >= gridSize - 7 && c < 7)
        ) {
          continue;
        }
        if (r === 6 || c === 6) continue;

        const val = Math.sin(hash + bitIdx * 1.5 + r * 3 + c * 7);
        matrix[r][c] = val > 0.05;
        bitIdx++;
      }
    }

    return matrix;
  };

  const matrix = generateGrid(value);
  const cellSize = size / gridSize;

  return (
    <div className="relative inline-block rounded-xl overflow-hidden p-3" style={{ backgroundColor: bgColor }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <rect width={size} height={size} fill={bgColor} />
        {matrix.map((row, r) =>
          row.map((cell, c) => {
            if (!cell) return null;
            // Center cutout for logo if present
            if (logoUrl && r >= 8 && r <= 12 && c >= 8 && c <= 12) {
              return null;
            }
            return (
              <rect
                key={`${r}-${c}`}
                x={c * cellSize}
                y={r * cellSize}
                width={cellSize - 0.2}
                height={cellSize - 0.2}
                rx={cellSize * 0.2}
                fill={fgColor}
              />
            );
          })
        )}
      </svg>
      {logoUrl && (
        <div
          className="absolute inset-0 m-auto flex items-center justify-center rounded-lg bg-white p-1 border border-slate-200 shadow-md"
          style={{ width: size * 0.22, height: size * 0.22 }}
        >
          <img src={logoUrl} alt="Logo" className="w-full h-full object-cover rounded" />
        </div>
      )}
    </div>
  );
};
