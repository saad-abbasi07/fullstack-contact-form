/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./node_modules/flowbite/**/*.js", // correct content path
  ],
  theme: {
    extend: {},
  },
  plugins: [
    require('flowbite/plugin'), // ✅ use require instead of import
  ],
}
