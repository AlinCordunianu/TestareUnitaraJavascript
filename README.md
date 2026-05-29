# Testare Unitara Javascript

## Autor

Alin Cordunianu

## Descriere proiect

Acest proiect prezinta testarea unitara in JavaScript folosind Vitest.

Tematica proiectului este o functionalitate asemanatoare cu un **ticket board precum Jira**, unde sunt gestionate tickete prin diferite operatii: creare, actualizare, stergere, filtrare, sortare si verificare a permisiunilor.

Aplicatia nu are interfata grafica, ci se concentreaza pe logica din spatele unui sistem de ticketing si pe testarea acesteia.

## Functionalitati testate

- Crearea unui ticket
- Actualizarea unui ticket
- Stergerea unui ticket
- Marcarea unui ticket ca finalizat
- Cautarea unui ticket dupa id
- Validarea datelor unui ticket
- Filtrarea ticketelor dupa status
- Filtrarea ticketelor dupa prioritate
- Cautarea ticketelor dupa titlu sau descriere
- Sortarea ticketelor dupa prioritate
- Sortarea ticketelor dupa deadline
- Verificarea ticketelor intarziate
- Verificarea permisiunilor pentru user, manager si admin
- Testarea functiilor asincrone printr-un API fake

## Tehnologii folosite

- JavaScript
- Node.js
- Vitest

## Comenzi de rulare

Pentru instalarea dependintelor:

npm install

Pentru rularea testelor:

npm run test

Pentru rularea testelor cu afisare detaliata:

npm run test:verbose

Pentru rularea testelor impreuna cu raportul de coverage:

npm run test:coverage