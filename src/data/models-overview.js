// Each row starts with the id of the topic it links to.
export default {
  id: "porovnanie-modelov",
  title: "Porovnanie modelov",
  intro: "Všetky modely a metódy z otázok na jednom mieste. Kliknutím na názov otvoríš celú odpoveď.",
  head: ["Model", "Podstata", "Výhoda", "Nevýhoda", "Kedy použiť"],
  groups: [
    {
      title: "Bez procesu",
      rows: [
        ["code-and-fix", "Code-and-fix", "píš kód a opravuj", "žiadna réžia", "chaos, drahá údržba", "malé jednorazové programy"],
      ],
    },
    {
      title: "Sekvenčné",
      rows: [
        ["vodopad", "Vodopád", "fázy idú jedna za druhou", "jednoduché riadenie, míľniky", "neskoré testy, drahé zmeny", "stabilné, známe požiadavky"],
        ["vylepseny-vodopad", "Vylepšený vodopád", "vodopád + skúšobná verzia a revízie", "chyby sa nájdu skôr", "vyššia prácnosť", "stabilné požiadavky, vyššie riziko"],
        ["v-model", "V-model", "každá fáza má svoju úroveň testov", "testy sa plánujú od začiatku", "málo pružný", "systémy s dôrazom na overenie"],
      ],
    },
    {
      title: "Iteratívne a prírastkové",
      rows: [
        ["spiralovy-model", "Špirála", "v každom cykle analýza rizík", "riziká sa riešia včas", "drahý, treba expertov na riziká", "veľké a rizikové projekty"],
        ["up", "UP", "4 fázy, prípady použitia, architektúra", "iterácie s pevnou štruktúrou", "veľa modelov a rolí", "väčšie objektové systémy"],
        ["cleanroom", "Cleanroom", "chybám predchádzať, formálne overovať", "vysoká spoľahlivosť", "treba formálne metódy", "kritické systémy"],
        ["prototypovanie", "Prototypovanie", "skúšobná verzia → spätná väzba", "vyjasní požiadavky", "prototyp sa zamení za produkt", "nejasné požiadavky, rozhrania"],
        ["rad", "RAD", "rýchle prototypy s používateľmi", "rýchle dodanie", "používatelia musia mať čas", "modulárne informačné systémy"],
      ],
    },
    {
      title: "Agilné",
      rows: [
        ["dsdm", "DSDM", "pevný čas, mení sa rozsah (MoSCoW)", "dodržaný termín", "časť funkcií sa nemusí dodať", "pevný termín a rozpočet"],
        ["scrum", "Scrum", "šprinty 2–4 týždne, backlog", "častá spätná väzba", "nerieši technické postupy", "meniace sa požiadavky"],
        ["xp", "XP", "párové programovanie, testy vopred", "kvalitný kód", "náročné na disciplínu, problém s CMMI", "malé tímy, časté zmeny"],
        ["tdd", "TDD", "test → kód → refaktorizácia", "kód pokrytý testami", "pomalší začiatok", "technika písania kódu v rámci inej metódy"],
        ["fdd", "FDD", "vývoj po funkciách do 2 týždňov", "viditeľný postup", "závisí od hlavných programátorov", "väčšie tímy"],
        ["dad", "DAD", "hybrid: Scrum + XP + UP + Lean", "celý cyklus dodávky", "treba vyberať z mnohých možností", "veľké organizácie"],
      ],
    },
  ],
  source: "Schémy modelov sú v MSP - 4 (msp.pdf) a MSP - 5. Výhody, nevýhody a použitie sú prevažne doplnené zo všeobecných znalostí.",
  notes: [
    ["Sekvenčné", "najprv všetko naplánuj, potom rob"],
    ["Iteratívne", "opakuj cykly a produkt postupne spresňuj"],
    ["Agilné", "krátke cykly, častá spätná väzba, zmena je vítaná"],
    ["Čo riadi vývoj", "pri vodopáde dokument, pri špirále riziko, pri UP prípad použitia, pri TDD test, pri FDD funkcia, pri Scrume backlog"],
  ],
};
