# 📋 WerkbonApp - Digitale Werkbonnen

Digitale werkbonnen voor loodgieters, elektriciens, schilders en andere vakmensen.

## Features

- **Mobiel invullen** - Op locatie, op je telefoon
- **Digitale handtekening** - Klant tekent op het scherm
- **Automatische berekening** - Uren × tarief + materiaal + BTW
- **Foto's toevoegen** - Documenteer je werk
- **PDF export** - Direct naar klant en boekhouder
- **Zoeken & filteren** - Alle bonnen terug te vinden

## Tech Stack

- Next.js 14 + TypeScript
- Tailwind CSS
- Prisma + SQLite
- Canvas API voor handtekeningen

## Demo

- Homepage: `/`
- Nieuwe werkbon: `/werkbon/new`
- Overzicht: `/admin`

## Installatie

```bash
git clone https://github.com/1Company/jms-werkbon-app.git
cd jms-werkbon-app
npm install
npx prisma db push
npm run dev
```

## Deployment

1. Push naar GitHub
2. Connect met Vercel
3. Voeg `DATABASE_URL` toe
4. Deploy!

## Licentie

MIT - Gemaakt door JMS 🎩
