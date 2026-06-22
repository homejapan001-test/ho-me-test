/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        column: {
          todo: '#F3F4F6',      // 薄いグレー（未着手）
          'todo-border': '#D1D5DB',
          doing: '#FFF3E0',     // 薄いオレンジ（実行中）
          'doing-border': '#FFCC80',
          done: '#E8F5E9',      // 薄いグリーン（完了）
          'done-border': '#A5D6A7',
        },
      },
    },
  },
  plugins: [],
}
