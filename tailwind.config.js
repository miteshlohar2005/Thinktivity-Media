/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: '#153F30',
                accent: '#E86D85',
                'accent-accessible': '#B63757',
                cream: '#F8F0E2',
                'surface-cream': '#FFF8EE',
                'surface-green': '#0B291E',
            },
        },
    },
    plugins: [],
}
