
# BD Kutná Hora - Strakoschova

Moderní webový portál Bytového družstva Kutná Hora Strakoschova určený pro nájemníky a správu družstva. Aplikace poskytuje přehledné informace o aktualitách, kontaktech a umožňuje správu obsahu přes zabezpečené administrační rozhraní.

## 🚀 Funkce

- **Digitální nástěnka:** Aktuální informace a oznámení pro obyvatele domu.
- **Kontaktní portál:** Přehledný seznam kontaktů na vedení, technickou a ekonomickou správu.
- **Havarijní služba:** Rychlý přístup k číslům na pohotovost (instalatéři, elektro) s dostupností 24/7.
- **Administrační rozhraní:** Zabezpečený přístup pro správce s možností přidávat a spravovat příspěvky na nástěnce.
- **Dark Mode:** Plná podpora tmavého režimu pro pohodlné čtení v jakoukoli denní dobu.
- **Responzivní design:** Optimalizováno pro mobilní telefony, tablety i stolní počítače.

## 🛠️ Technologický stack

- **Frontend:** [React 19](https://react.dev/)
- **Sestavení:** [Vite](https://vitejs.dev/)
- **Styling:** [Tailwind CSS 4](https://tailwindcss.com/)
- **Ikony:** [Lucide React](https://lucide.dev/)
- **Animace:** [Motion (Framer Motion)](https://motion.dev/)
- **Routing:** [React Router 7](https://reactrouter.com/)

## 📦 Instalace a spuštění

### Prerekvizity
- [Node.js](https://nodejs.org/) (verze 18 nebo novější)
- npm nebo yarn

### Postup
1. **Klonování projektu:**
   ```bash
   # Pokud máte projekt v ZIPu, rozbalte jej
   cd react-example
   ```

2. **Instalace závislostí:**
   ```bash
   npm install
   ```

3. **Spuštění vývojového serveru:**
   ```bash
   npm run dev
   ```
   Aplikace bude dostupná na `http://localhost:3000`.

4. **Sestavení pro produkci:**
   ```bash
   npm run build
   ```

## 🔐 Administrace (Demo)

Pro přístup do administrační sekce použijte následující údaje:

- **URL:** `/admin`
- **E-mail:** `admin@bdkutnahora.cz`
- **Heslo:** `admin123`

## 📁 Struktura projektu

- `src/components/` - Znovupoužitelné UI komponenty a layouty.
- `src/pages/` - Hlavní stránky aplikace (Nástěnka, Kontakty, Admin).
- `src/context/` - Stav aplikace (např. autentizace).
- `src/index.css` - Globální styly a konfigurace Tailwind témat.
- `metadata.json` - Metadata aplikace pro Google AI Studio.

---
Vytvořeno jako moderní řešení pro efektivní komunikaci v rámci bytového družstva.
