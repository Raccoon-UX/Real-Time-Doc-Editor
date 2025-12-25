<<<<<<< HEAD
# Real-Time Collaborative Document Editor

यह repository एक Next.js आधारित रीयल-टाइम कोलैबोरेटिव डॉक्यूमेंट एडिटर है। नीचे दिए गए निर्देशों से आप इसे GitHub पर push कर सकते हैं, लोकल MongoDB चलाकर डॉक्यूमेंट्स स्टोर कर सकते हैं, और प्रोजेक्ट की कुछ UI सुधारों का उपयोग कर सकते हैं।

## Quick Start — GitHub पर push करने के लिए

1. लोकल git repo इनिशियलाइज़ करें (यदि पहले से नहीं है):

```bash
git init
git add .
git commit -m "Initial commit: Real-Time Collaborative Document Editor"
```

2. GitHub पर नया repository बनाएं और remote ऐड करें:

```bash
git remote add origin https://github.com/<your-username>/<repo-name>.git
git branch -M main
git push -u origin main
```

Replace `<your-username>` और `<repo-name>` अपनी जानकारी से।

## लोकल MongoDB (Docker Compose)

इस प्रोजेक्ट के साथ एक आसान तरीका MongoDB चलाने का `docker-compose.yml` है। docker-compose को background में चलाने के लिए:

```bash
docker compose up -d
```

डेटाबेस बंद करने के लिए:

```bash
docker compose down
```

Docker Compose फ़ाइल service `mongo` को `27017` पर expose करता है।

## Environment

API और DB कनेक्शन के लिए environment variables सेट कर सकते हैं (optional):

- `MONGODB_URI` — MongoDB connection string, default fallback `mongodb://localhost:27017`
- `DB_NAME` — डेटाबेस नाम, default `collab-docs`

उदाहरण (Windows PowerShell):

```powershell
$env:MONGODB_URI = "mongodb://localhost:27017"
$env:DB_NAME = "collab-docs"
pnpm dev
```

## API

एक छोटा API रूट जोड़ा गया है:

- `GET /api/documents` — documents की सूची लाता है
- `POST /api/documents` — नया document सेव करता है (JSON बॉडी)

उदाहरण POST body:

```json
{
  "title": "My doc",
  "content": "Hello world",
  "collaborators": ["alice@example.com"]
}
```

## UI सुधार

`app/layout.tsx` में एक सरल header/navigation जोड़ा गया है और global styles में header styling जोड़ी गयी है ताकि UI थोड़ा अधिक उपयोगी दिखे। आप आगे navbar, sidebar, और editor components को customize कर सकते हैं जो `components/` में उपलब्ध हैं।

## Scripts

कुछ उपयोगी scripts `package.json` में जोड़े गए हैं:

- `pnpm dev` — development server
- `pnpm build` — build
- `pnpm start` — production
- `pnpm db:up` — runs `docker compose up -d` (if Docker available)
- `pnpm db:down` — runs `docker compose down`

## Next Steps

- Editor के real-time features (WebSocket / yjs / automerge) को MongoDB में snapshots/versions के साथ integrate करें।
- Authentication जोड़ें और documents पर access control लागू करें।

यदि आप चाहें तो मैं GitHub पर remote बनाने और initial push तक मदद कर दूंगा।
=======
# Real-Time--Doc-Editor
This project is a high-performance Real-Time Collaborative Document Editor built with React.js, Next.js 16, and Tailwind CSS. It utilizes WebSockets for instant synchronization and tracks active collaborators in real-time. A MongoDB backend ensures secure data persistence and seamless room-based editing sessions.
>>>>>>> 277e7325d6695bbb1ac379c47e1525a3016fb29c
