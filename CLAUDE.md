@AGENTS.md

# Nicolweddings projekt: szabályok és tudnivalók

Magyar nyelvű projekt, a felhasználó magyarul kommunikál. Rövid, lényegre törő válaszokat adj, cselekedj, és csak akkor kérdezz vissza, ha tényleg kritikus infó hiányzik. Terminál- vagy böngészős lépéseknél (jelszó, bejelentkezés) lépésről lépésre, egyértelműen mondd meg, mit kell tennie.

## Stack
- Next.js 16 + React 19 + Tailwind 4, admin jelszó és cookie secret környezeti változóban (`.env.local`, ez nincs a repóban).
- Repo: https://github.com/Furgontesok/nicolweddings (a GitHub fiók neve: Furgontesok, ugyanaz, mint a Furgontesők projektnél).
- Vercel: projekt `nicolweddings`, csapat `furgontesoks-projects` (közös a Furgontesők projekttel). Minden `git push` automatikusan deployol.
- Supabase: saját, külön projekt (nem ugyanaz, mint a Furgontesőké).

## Git szabályok (fontos, különben a Vercel blokkolja a deployt)
- A commit szerzője mindig: `user.name = Furgontesok`, `user.email = furgontesok@users.noreply.github.com`. Más email címmel a Vercel BLOCKED állapotba teszi a deployt. Új gépen állítsd be: `git config user.name "Furgontesok"` és `git config user.email "furgontesok@users.noreply.github.com"`.
- NE tegyél `Co-Authored-By` sort a commitokba (az `noreply@anthropic.com` cím miatt a Vercel blokkol). Sima commit üzenet legyen.
- Munka előtt mindig `git pull`, mert a repót más gépről is szerkesztik.

## Design szabályok
- Minden UI változtatást mobilra, tabletre és asztali gépre is optimalizálj. Új komponensnél adj hozzá reszponzív szabályokat (max-width: 900px és 480px), a gridnek mobilon 1 oszlopos visszaesése legyen, fix pixel helyett `clamp()` vagy százalék.
- **Hero címszavak:** a Rólam, Referenciák, Blog és Szolgáltatások oldalakon a hero cím desktop marginján (`md:-mt-[5rem]`) NE változtass, csak ha a felhasználó kifejezetten kéri. Jóváhagyott beállítás.
- **ParallaxImage komponens jóváhagyott beállításai:** magasság `h-[75vh]`, parallax erősség `center * 0.2`, `scale(1.15)`, `objectPosition: "center 70%"`.
- **Italianno (script) font, `&` és `and` szó:** a böngésző összevonja a normál szóközöket, ezért az `&` és az `and` után 2 db non-breaking space (U+00A0) kell, nem 3 és nem normál szóköz. Például: `name.replace(" & ", " &  ")`, ahol a végén 1 normál és 2 non-breaking space áll. A fájlba Python bytes-szal írd (`\xc2\xa0`), mert az Edit tool nem kezeli jól a láthatatlan karaktereket.

## Domain élesítés (nicolweddings.hu): FOLYAMATBAN, a felhasználó később folytatja
- A `nicolweddings.hu` és `www.nicolweddings.hu` hozzá van adva a Vercel projekthez. A Vercel elvárt A rekordja mindkettőhöz: `76.76.21.21`.
- A domain a Rackforest DNS-ében van. Az A rekord a felmérés idején `75.101.134.27` volt (egy Showit oldal), nincs MX rekord, vagyis email-fiók nincs a domainen.
- Hátralévő lépések (a felhasználó végzi a Rackforest DNS panelen): az A rekordok átírása `76.76.21.21`-re mindkét névnél, várni a DNS terjedésre, ellenőrizni az új oldalt élesben (ajánlatok, admin, blog), és CSAK UTÁNA lemondani a Showit előfizetést (hogy legyen tartalék).
- Mielőtt ebből indulsz, ellenőrizd újra: `dig nicolweddings.hu`, mert a DNS állapot azóta változhatott.

## Vercel Hobby csomag
Havi limitek (a fiókra összesítve): 100 GB sávszélesség, 1 millió function hívás. A Hobby csomag a Vercel feltételei szerint nem kereskedelmi használatra való. Ha a felhasználó költségekről vagy limitről kérdez, említsd meg, de fizetős csomagváltást ne kezdeményezz kérdezés nélkül.
