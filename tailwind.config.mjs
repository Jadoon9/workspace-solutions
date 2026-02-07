/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./pages/**/*.{js,jsx}",
        "./components/**/*.{js,jsx}",
        "./app/**/*.{js,jsx}",
    ],
    theme: {
        extend: {
            colors: {
                'brand-teal': '#1a5f5f',
                'brand-green': '#2d7373',
                'brand-orange': '#d97a3a',
                'brand-yellow': '#f5a623',
            },
            fontFamily: {
                sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
                heading: ['var(--font-inter)', 'system-ui', 'sans-serif'],
            },
        },
    },
    plugins: [],
};
