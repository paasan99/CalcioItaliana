# Forza Italiano — Parabellum

En mobilvennlig, Duolingo-lignende app for å lære italiensk til fotballcamp.
Innloggingsbasert, sporer tidsbruk/resultater, og justerer vanskelighetsgrad
automatisk basert på hvordan spilleren gjør det.

Denne guiden tar deg fra "ingenting" til en ferdig app på parabellum.no,
steg for steg. Du trenger ingen tidligere erfaring med Supabase.

---

## Del 1: Sett opp Supabase (database + innlogging)

Supabase er en gratis skytjeneste som gir deg database og brukerinnlogging
uten at du må drifte noe selv.

1. Gå til **https://supabase.com** og trykk **Start your project**. Logg inn
   med GitHub eller e-post.
2. Trykk **New project**.
   - Velg en organisasjon (lag en hvis du ikke har).
   - **Name**: `parabellum-italiano` (eller noe annet, valgfritt)
   - **Database password**: lag et passord og **lagre det et trygt sted**
     (du trenger det sjeldent, men greit å ha).
   - **Region**: velg `eu-north` eller `eu-central` (nærmest Norge)
   - Trykk **Create new project**. Dette tar 1-2 minutter.

3. Når prosjektet er klart, klikk på **SQL Editor** i menyen til venstre.
4. Trykk **New query**.
5. Åpne filen `supabase/schema.sql` (følger med denne appen), kopier
   **alt** innholdet, lim det inn i SQL-editoren, og trykk **Run** (eller
   Ctrl/Cmd + Enter). Du skal se "Success. No rows returned".
6. Trykk **New query** igjen. Åpne `supabase/seed-data.sql`, kopier alt,
   lim inn, og trykk **Run**. Dette fyller databasen med italiensk-innhold
   (over 150 ord og fraser).

### Hent API-nøklene dine

1. Klikk på **Project Settings** (tannhjul-ikonet) → **API**.
2. Du trenger to verdier:
   - **Project URL** (ser ut som `https://xxxxx.supabase.co`)
   - **anon public key** (en lang tekststreng)
3. Skriv disse ned — du limer dem inn om litt.

### Lag spillerkontoer

Siden appen er innloggingsbasert med kontoer du lager selv (ikke åpen
registrering), må du opprette en konto for hver spiller manuelt:

1. Klikk på **Authentication** i menyen til venstre.
2. Trykk **Add user** → **Create new user**.
3. Fyll inn e-post og et passord for spilleren. Du kan bruke ekte e-post
   eller en enkel "fiktiv" e-post som `ole@parabellum.no` hvis spilleren
   ikke har egen e-post — de logger inn med denne uansett.
4. **Viktig**: huk av **Auto Confirm User** slik at spilleren ikke må
   bekrefte e-posten for å logge inn.
5. Trykk **Create user**.
6. Gå til **SQL Editor** → **New query** og kjør følgende (bytt ut verdiene):

```sql
insert into public.profiles (id, display_name, jersey_number)
values (
  'LIM-INN-USER-ID-HER',
  'Ole',
  7
);
```

   Du finner `USER-ID` ved å klikke på brukeren under **Authentication** →
   **Users** — den står som en lang kode (UUID) i kolonnen til venstre.

7. Gjenta steg 2-6 for hver spiller (10-25 ganger). Det er kjedelig, men
   gjøres kun én gang.

> **Tips**: Lag en enkel liste (navn, e-post, passord) i et notat før du
> starter, så går det raskere å gå gjennom alle spillerne.

---

## Del 2: Koble appen til Supabase

1. Pakk ut/last ned denne app-mappen til din egen datamaskin.
2. Åpne mappen i en kodeditor (f.eks. VS Code), eller bruk Terminal direkte.
3. Lag en kopi av filen `.env.example` og kall den `.env`.
4. Åpne `.env` og lim inn dine egne nøkler fra Supabase:

```
VITE_SUPABASE_URL=https://ditt-prosjekt.supabase.co
VITE_SUPABASE_ANON_KEY=din-faktiske-anon-key
```

5. Installer avhengigheter og test lokalt:

```bash
npm install
npm run dev
```

6. Åpne lenken som vises i terminalen (vanligvis `http://localhost:5173`)
   i nettleseren. Logg inn med en av spiller-kontoene du laget i Supabase.

Hvis dette fungerer, er du klar for å publisere appen.

---

## Del 3: Publiser til parabellum.no

Du nevnte at du har hosting (Vercel, Netlify e.l.). Her er stegene for begge:

### Med Vercel (anbefalt, enklest)

1. Last opp prosjektmappen til en GitHub-repo (eller bruk Vercel sin
   "drag and drop"-opplasting på vercel.com/new hvis du ikke vil bruke Git).
2. Gå til **vercel.com** → **Add New Project** → velg repoet ditt.
3. Vercel oppdager automatisk at det er et Vite-prosjekt.
4. Under **Environment Variables**, legg til:
   - `VITE_SUPABASE_URL` → din URL
   - `VITE_SUPABASE_ANON_KEY` → din nøkkel
5. Trykk **Deploy**.
6. Når den er ferdig: gå til prosjektets **Settings** → **Domains** →
   legg til `parabellum.no` (og evt. `www.parabellum.no`).
7. Vercel viser deg DNS-innstillinger (vanligvis en CNAME eller A-record)
   som du må legge inn hos der du kjøpte domenet (f.eks. Domeneshop, One.com).
   Dette tar normalt under en time å slå gjennom.

### Med Netlify

Samme prinsipp: koble GitHub-repo eller dra-og-slipp `dist`-mappen
(etter å ha kjørt `npm run build` lokalt), sett miljøvariablene under
**Site settings → Environment variables**, og koble domenet under
**Domain settings**.

---

## Del 4: Hvordan appen fungerer

- **Innlogging**: Kun spillere du har laget konto for kan logge inn.
  Ingen åpen registrering.
- **Adaptiv vanskelighet**: Hver spiller har et "skill_level" som justeres
  automatisk etter hver øvingsrunde — bedre resultater gir vanskeligere
  ord, svakere resultater gir flere repetisjoner av enklere ord.
- **Spaced repetition**: Ord spilleren svarer feil på dukker opp igjen
  raskt. Ord som mestres godt får lengre og lengre pauser før de dukker
  opp igjen (akkurat som Anki/Duolingo).
- **Uttale**: Appen bruker nettleserens innebygde tale-funksjon for å lese
  italienske ord/fraser høyt. Dette er gratis og krever ingen ekstra
  oppsett, men stemmekvaliteten varierer noe mellom enheter (best på
  nyere iPhone/Android).
- **Statistikk**: Hver spiller ser egen fremgang (XP, streak, sesjonshistorikk)
  og en delt lagtavle.

## Del 5: Legg til mer innhold senere

Vil du legge til flere ord/fraser? Gå til Supabase → **Table Editor** →
`phrases`-tabellen → **Insert row**. Fyll inn `category_id` (se
`categories`-tabellen for ID-er), italiensk, norsk, og vanskelighetsgrad
(1-3).

## Teknisk stack

- **Frontend**: React + Vite (ren JavaScript, ingen TypeScript)
- **Backend**: Supabase (PostgreSQL-database + innlogging, gratis-tier)
- **Hosting**: Vercel/Netlify (statisk frontend, peker til Supabase via API)
- **Tale**: Web Speech API (innebygd i nettleseren, ingen ekstra kostnad)

Ingen egen server å drifte — alt går gjennom Supabase sitt API direkte fra
nettleseren, sikret med Row Level Security slik at spillere kun kan se og
endre sine egne data.
