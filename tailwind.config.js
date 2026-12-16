/** @type {import('tailwindcss').Config} */
module.exports = Object.assign({ content: ['./index.html'] }, {
      darkMode: 'class',
      theme: {
        extend: {
          fontFamily: {
            sans: ['Plus Jakarta Sans', 'sans-serif'],
            mono: ['JetBrains Mono', 'monospace'],
          },
          colors: {
            brand: {
              50: '#f0f9ff',
              100: '#e0f2fe',
              400: '#38bdf8',
              500: '#0ea5e9',
              600: '#0284c7',
              700: '#0369a1',
            },
            dark: {
              900: '#090d16',
              850: '#0d1322',
              800: '#131b2e',
              700: '#1e293b',
              600: '#334155'
            }
          }
        }
      }
    });
