import defaultTheme from 'tailwindcss/defaultTheme';
import forms from '@tailwindcss/forms';

/** @type {import('tailwindcss').Config} */
export default {
    content: [
        './vendor/laravel/framework/src/Illuminate/Pagination/resources/views/*.blade.php',
        './storage/framework/views/*.php',
        './resources/views/**/*.blade.php',
    ],

    theme: {
        extend: {
            fontFamily: {
                sans: ['Figtree', ...defaultTheme.fontFamily.sans],
            },
            colors: {
                gray: { 800: '#333333', 900: '#333333' },
                brand: {
                    50:  '#f9f3f5',
                    100: '#f0dfe3',
                    200: '#dfbfc7',
                    300: '#AEB0B4',
                    400: '#9c4a5e',
                    500: '#8a2a42',
                    600: '#6A0D25',
                    700: '#540a1d',
                    800: '#450617',
                    900: '#2B000B',
                },
            },
        },
    },

    plugins: [forms],
};
