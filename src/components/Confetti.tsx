import React, { useEffect } from "react";

// Simple confetti using canvas (placeholder, can be replaced with a library)
export const Confetti: React.FC = () => {
  useEffect(() => {
    // Optionally, add a confetti library here
  }, []);
  return (
    <div className="fixed inset-0 pointer-events-none z-50">
      {/* Confetti animation placeholder */}
    </div>
  );
};
