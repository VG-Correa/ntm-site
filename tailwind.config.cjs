// Nome do arquivo: tailwind.config.cjs
// Caminho: /tailwind.config.cjs
// O que o código faz: Reativa e configura o Tailwind, apontando content para os arquivos em src e estendendo as cores usando as variáveis CSS já presentes em src/index.css.

module.exports = {
  content: ['./index.html', './src/**/*.{ts,tsx,js,jsx}'],
  theme: {
    extend: {
      colors: {
        // usa as variáveis CSS definidas em src/index.css
        primary: 'var(--color-primary)',
        secondary: 'var(--color-secondary)',
        accent: 'var(--color-accent)'
      }
    }
  },
  plugins: []
}
