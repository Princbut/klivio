/** @type {import('tailwindcss').Config} */
module.exports = {
    content: ["./index.html"],
    theme: {
        extend: {
            colors: {
                navy: "#242424",
                pp: "#809dfd",
                pink: "#ff1ef7",
                "blue-2": "#79a4ff",
                blue: "#17b9de",
                grey: "#f5f5f5",
                ink: "#141414",
                star: "#ffc700",
            },
            fontFamily: {
                sans: ["Montserrat", "sans-serif"],
            },
            borderRadius: {
                btn: "6px",
            },
            // max-mob = ≤768px, max-tab = ≤992px, max-lap = ≤1200px
            screens: {
                mob: "48.0625rem",
                tab: "62.0625rem",
                lap: "75.0625rem",
            },
        },
    },
};