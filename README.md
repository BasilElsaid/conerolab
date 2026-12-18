# Conero Lab

Frontend Angular per Conero Lab (Ancona), impostato su catalogo servizi, navigazione minimale e supporto al tema chiaro/scuro.

## Struttura principale

- `src/app/pages/services`: pagina servizi con catalogo statico tipizzato (27 voci suddivise in 3 macro-aree: Web e Visibilità, AI e Automazioni, Assistenza e Formazione) e filtro per categoria tramite Signals.
- `src/app/components/navbar`: barra superiore sticky con menu mobile e toggle tema (sole/mezzaluna) spostato dal footer.
- `src/app/components/footer`: footer essenziale con link informativi e copyright.
- `src/app/core/services/theme.service.ts`: gestione dello stato tema con classe `.dark` su `document.documentElement` e persistenza in `localStorage`.
- `src/styles.css`: stili globali, configurazione base e animazioni.

## Avvio in locale

```bash
npm install
ng serve
