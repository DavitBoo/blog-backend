-- CreateTable
CREATE TABLE "Ahora" (
    "id" INTEGER NOT NULL DEFAULT 1,
    "datos" JSONB NOT NULL,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Ahora_pkey" PRIMARY KEY ("id")
);

-- Supabase expone las tablas de "public" por su propia API; aquí solo debe entrar el backend
ALTER TABLE "Ahora" ENABLE ROW LEVEL SECURITY;

-- Lo que estaba escrito en el código de la web, con su fecha
INSERT INTO "Ahora" ("id", "datos", "updatedAt") VALUES (1, $json$
{
  "reading": {
    "title": "Crimen y castigo",
    "author": "Fiódor Dostoievski",
    "cover": "https://imagessl3.casadellibro.com/a/l/s7/63/9788491050063.webp"
  },
  "language": {
    "name": "Portugués",
    "level": "B2",
    "platform": "Duolingo, Anki, canales de Youtube, charlas TEDx, leyendo La Rupública de Platón"
  },
  "music": {
    "song": "Never learn",
    "artist": "The Devil Makes Three",
    "youtubeUrl": "https://www.youtube.com/watch?v=LBbtoB9UPxI"
  },
  "project": {
    "name": "2 Telecasters",
    "description": "Hace menos de dos meses he empezado dos telecasters, proyecto sencillito, veremos",
    "skills": ["Paciencia", "Electrónica", "Carpintería", "Acabados"],
    "progress": 25
  },
  "learning": { "currentFocus": "", "technologies": [] },
  "fitness": { "focus": ["Lesionado."] },
  "hiking": {
    "lastMountain": "Udalaitz",
    "location": "País Vasco",
    "elevation": "1.120 m",
    "date": "30 Ago 2025"
  },
  "experiments": {
    "focus": "Con mi dinero y dónde meterlo. Tengo planeado hacerme un curso de barista, siempre me ha gustado el café.",
    "current": [],
    "recent": ""
  }
}
$json$, '2026-04-19 12:00:00');
