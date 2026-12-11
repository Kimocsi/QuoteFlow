# QuoteFlow – DevOps záróprojekt

Egyszerű, magyar nyelvű ajánlatkalkulátor. A bruttó áruértéket, a kedvezményt és a szállítást számolja ki. Nincs adatbázis vagy szerveroldali üzleti logika; a célkörnyezet a GitHub Pages statikus sandbox. A forráskód publikálható, nem tartalmaz titkokat.

## Helyi futtatás (Windows PowerShell)

Telepítsd a Git és a Node.js 22 LTS (vagy kompatibilis újabb) verzióját. Nyisd meg a `QuoteFlow` mappát VS Code-ban, a terminálban:

```powershell
npm.cmd ci
npm.cmd run build
npm.cmd test
npm.cmd run smoke
npm.cmd start
```

Nyisd meg: http://127.0.0.1:8080/ . A szervert Ctrl+C állítja le. Ha a 8080-as port foglalt, PowerShellben állítsd be: `$env:PORT="8081"`, majd `npm.cmd start`. Az `npm.cmd` megkerüli az npm.ps1 végrehajtási házirend problémáját, nem kell módosítani a Windows házirendet. Az alapértékek eredménye 55 990 Ft. A projekt nem igényel külső npm-csomagokat.

## GitHub sandbox – egyszeri beállítás és automatikus deploy

1. GitHub → New repository → `quoteflow-devops` → Public (GitHub Free esetén). Ne adj hozzá README-t vagy licencet, mert a projekt már tartalmaz README-t. A nyilvános repositoryba ne tölts személyes adatot, dokumentációt vagy jelszót.
2. A repository Settings → Pages → Build and deployment → Source: **GitHub Actions**. Ha még nem állítható be, végezd el a 3. pontot, majd állítsd be és a következő commit/push-sal indítsd újra a pipeline-t. Settings → Actions → General alatt legyen engedélyezett a GitHub Actions és a használt hivatalos actionök. Szükség esetén a github-pages environment deployment branch beállításában engedélyezd a main ágat.
3. A `QuoteFlow` mappában futtasd (a SAJAT_NEV helyére a GitHub felhasználóneved kerül):

```powershell
git init -b main
git add .
git commit -m "Initial QuoteFlow application and CI/CD pipeline"
git remote add origin https://github.com/SAJAT_NEV/quoteflow-devops.git
git push -u origin main
```

Ha Git kéri, előtte állítsd be a saját `git config user.name` és `git config user.email` értékedet. A GitHub hitelesítéshez használd a Git Credential Manager bejelentkezést. A `.github` mappa rejtett lehet, de szerepelnie kell a repositoryban. A `dist` mappát a pipeline állítja elő; a repositoryba nem kerül fel.

4. Actions → QuoteFlow CI/CD → legutóbbi futás. A build-test és deploy jobnak is zöldnek kell lennie. A deploy végén a `Verify live deployment` ellenőrzi a közzétett commit SHA-t és az állományokat. A tényleges URL az environment / deploy naplóban olvasható; várhatóan `https://SAJAT_NEV.github.io/quoteflow-devops/`.
5. A következő automatikus futás demonstrálásához változtasd meg a README egy sorát, majd `git add README.md`, `git commit -m "Demonstrate automatic redeployment"`, `git push`. A második futásban az új SHA jelenik meg.
6. A futás összefoglalójából töltsd le a `quoteflow-<SHA>` artifactot, majd készíts saját képernyőképet a repositoryról, a sikeres pipeline-ról, a deploy ellenőrzéséről és a működő nyilvános alkalmazásról. Ezekkel egészítsd ki a Word-dokumentációt. A mellékelt helyi artifact nem GitHubról letöltött artifact.

## Hibakezelés

- Piros build/test: nyisd meg a hibás lépés logját, javítsd a kódot, commit és push. A deploy nem fut le.
- Pages 404 / deployment hiba: ellenőrizd a Settings → Pages → GitHub Actions forrást, az environment szabályait és a repository láthatóságát.
- Élő ellenőrzés hibája: a log megmutatja a sikertelen lekérést vagy verzióeltérést; ellenőrizd a Pages URL-t és az artifactot. A hibás ellenőrzés nem végez automatikus rollbacket.
- Visszaállítás: `git revert <hibas-commit-sha>`, majd `git push` a main ágra; az ismert jó állapotból új artifact készül.

## Státusz

Helyi npm ci, build, 13 egységteszt és HTTP smoke teszt sikeresen lefutott. A GitHub workflow YAML szerkezetét helyben ellenőriztük, a távoli futás és a publikus URL azonban csak a saját repository létrehozása és push után igazolható. A böngészős ellenőrzést a készítői sandbox Chromium hozzáférési szabálya blokkolta; a tényleges felületet saját böngészőben ellenőrizd. Nincs automatikus felhasználói felület-teszt a CI-ban.
