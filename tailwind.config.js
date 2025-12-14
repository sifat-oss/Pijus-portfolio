/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: {
                    DEFAULT: '#0A1929', // Dark Navy Blue
                    light: '#1B2F3F',
                    dark: '#050D14'
                },
                accent: {
                    DEFAULT: '#10B981', // Green
                    light: '#34D399',
                    dark: '#059669'
                },
                white: {
                    DEFAULT: '#FFFFFF',
                    off: '#F8FAFC'
                }
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
                heading: ['Poppins', 'sans-serif']
            }
        },
    },
    plugins: [],
}