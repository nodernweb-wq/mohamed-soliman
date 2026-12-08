/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: { bg0: "#0a0d0a", panel: "#111611", tile: "#1f271f", rule: "#222a22", bone: "#ece6da", mute: "#a3a196", crim: "#7d2230", crim2: "#962a3b", cream: "#f7f0e3", sand: "#efe2ce", brown: "#5b3a24", deep: "#402818", clay: "#8a5830", wine: "#8c2a3b", gold: "#d4a84c", tape: "#eedebd", line: "#ecdfc9", ink: "#4a2f1d" },
      fontFamily: { sans: ["var(--f-sans)", "system-ui", "sans-serif"], serif: ["var(--f-serif)", "Georgia", "serif"], hand: ["var(--f-sans)", "sans-serif"] },
      boxShadow: { soft: "0 8px 24px -12px rgb(91 58 36 / .28)", card: "0 14px 36px -18px rgb(91 58 36 / .35)" },
    },
  },
  plugins: [],
};
