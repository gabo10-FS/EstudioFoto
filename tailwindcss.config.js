/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        admin: {
          primary: '#be123c',   
          dark: '#9f1239',      
          accent: '#4c0519',    
          light: '#fff1f2',     
        },
        client: {
          primary: '#4f46e5',   
          dark: '#4338ca',      
          accent: '#312e81',    
          light: '#f5f3ff',     
        }
      }
    },
  },
  plugins: [],
}