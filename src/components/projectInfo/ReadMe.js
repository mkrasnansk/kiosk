"use client";
import React from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

const markdownContent = `
# Next.js Projekt – KIOSK – Dokumentácia

Táto dokumentácia poskytuje prehľad o tom, ako je nastavený projekt a aké závislosti sú použité.

## Prehľad projektu

Tento projekt je postavený pomocou Next.js verzie **15.3.0** a využíva moderné technológie a knižnice na tvorbu responzívneho, lokalizovaného a tematicky prispôsobiteľného webového rozhrania.

## Závislosti

Všetky základné konfiguračné nastavenia a závislosti sú už na mieste a projekt je pripravený pre ďalší vývoj a prispôsobenie špecifickým požiadavkám. Môžeš začať pridávať ďalšie funkcie, rozširovať API a prispôsobovať používateľské rozhranie podľa požiadaviek.

Projekt využíva technológie:

- **Next.js 15.3.0**  
  Používa sa ako hlavný framework pre server-side rendering a tvorbu webových stránok.

  - [Next.js 15.3.0 ](https://nextjs.org/blog/next-15)

- **Bootstrap 5 (React-Bootstrap)**  
  Pre rýchlu tvorbu responzívnych layoutov a komponentov.

  - [React Bootstrap](https://react-bootstrap.netlify.app/docs/layout/grid)

- **State manager (Redux)**  
  Redux je použitý na riadenie stavu aplikácie. V projekte je implementovaná integrácia s Next.js podľa odporúčaní.

  - [Redux pre Next.js](https://redux.js.org/usage/nextjs)

- **Lokalizácia (Next International)**  
  Projekt podporuje viacjazyčnosť (cz, sk, en) pomocou Next International, ktoré uľahčuje konfiguráciu a správu lokalizovaných textov.

  - [Next International](https://next-international.vercel.app/docs/app-setup)

- **Téma (next-themes)**  
  Knižnica \`next-themes\` umožňuje jednoduché prepínanie medzi tmavou a svetlou témou. Viac informácií a príklad použitia nájdeš nižšie:

  - [next-themes na npm](https://www.npmjs.com/package/next-themes)
  - [Dark/Light Mode s React Bootstrap – článok](https://medium.com/@saranimendisb/elevate-your-next-js-site-with-dark-light-mode-and-react-bootstrap-d93b8f93c8a9)

- **Načítanie klienta (swr)**  
  SWR je knižnica na efektívne a jednoduché získavanie dát (fetch) s podporou caching, revalidácie a ďalších funkcií.

  - [swr na npm](https://www.npmjs.com/package/swr)

- **Toast notifikacie (react-hot-toast)**  
  Postará sa o vykreslenie všetkých upozornení
  - [react-hot-toast](https://react-hot-toast.com/)

## Inštalácia

1. **Repozitára**

   \`\`\`bash
   http://10.210.217.251:8080/tfs/ticketportal/www/_versionControl

   $/www/Kiosk/client
   \`\`\`

2. **Spustenie dev**

   \`\`\`bash
   npm install
   npm run dev
   \`\`\`

3. **Spustenie prod**

   \`\`\`bash
   npm run build
   npm run dev
   \`\`\`

## Created by

**Michal Krasňanský**  
Email: miso.krasnanskz@gmail.com  
GitHub: [mkrasnansk](https://github.com/mkrasnansk)  
© 2025
`;

export const ReadMe = () => {
  return (
    <div className="markdown-container p-4 max-w-4xl mx-auto">
      <ReactMarkdown remarkPlugins={[remarkGfm]}>
        {markdownContent}
      </ReactMarkdown>
    </div>
  );
};
