import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    // CRUCIAL: Adicionar o prefixo ./src/ para o Tailwind encontrar os teus componentes
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};
export default config;