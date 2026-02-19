import type { Config } from "tailwindcss";

export default {
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                background: "var(--background)",
                foreground: "var(--foreground)",
                primary: {
                    DEFAULT: "var(--primary)",
                    dark: "var(--primary-dark)",
                    light: "var(--primary-light)",
                },
                grey: {
                    50: "var(--grey-50)",
                    100: "var(--grey-100)",
                    200: "var(--grey-200)",
                    300: "var(--grey-300)",
                    400: "var(--grey-400)",
                    500: "var(--grey-500)",
                    600: "var(--grey-600)",
                    700: "var(--grey-700)",
                    800: "var(--grey-800)",
                    900: "var(--grey-900)",
                },
                error: "var(--error)",
            },
            fontFamily: {
                sans: ["var(--font-family)"],
            },
        },
    },
    plugins: [],
} satisfies Config;
