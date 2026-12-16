# Green World di Mallamaci

Ingresso unico per gli ordini alle aziende (Red Fox, EDEN, Valdiflora, H&R).
Sito statico: l'elenco delle aziende è cifrato (PBKDF2 + AES-GCM) in `dati.js`.
Per rigenerarlo (cambio password o nuove aziende): vedi `tools/build_portale_dati.mjs` nel workspace
(utente e password si passano da ambiente, non sono salvati).
