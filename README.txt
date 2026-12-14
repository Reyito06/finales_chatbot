CHATBOT UASD - PROYECTO FINAL
Laboratorio de Lenguaje de Programación III – Web

REQUISITOS
- Node.js instalado.
- Conexión a Internet.
- Una clave API de OpenAI con acceso y facturación/límite disponible.

PASOS SENCILLOS PARA EJECUTAR
1. Descomprime el archivo ZIP en una carpeta de tu computadora.
2. Abre esa carpeta.
3. Busca el archivo ".env.example", haz una copia y cambia el nombre de la copia a ".env".
   Debe quedar exactamente .env (no .env.txt).
4. Abre .env con el Bloc de notas.
5. Sustituye PEGA_AQUI_TU_CLAVE_API por tu clave API. Guarda y cierra.
   No compartas la clave ni la subas a GitHub.
6. Abre CMD dentro de la carpeta del proyecto.
   Consejo: abre la carpeta, haz clic en la barra de dirección, escribe cmd y presiona Enter.
7. Escribe estos comandos, uno por uno:

   npm install

   npm start

8. Espera a que aparezca: Chatbot UASD disponible en http://localhost:3000
9. Abre Chrome o Edge y visita:
   http://localhost:3000

El primer inicio descarga automáticamente el PDF oficial. Necesitas Internet.
Para detener el servidor, vuelve a CMD y presiona Ctrl + C.

IMPORTANTE SOBRE GITHUB PAGES
GitHub Pages publica archivos estáticos y NO ejecuta server.js, Express ni protege una clave API.
Por eso, este ZIP funciona localmente con Node.js. Para que el enlace público de GitHub
funcione con IA real, hay que alojar también el servidor en un servicio compatible con Node.js
y configurar allí OPENAI_API_KEY como variable secreta. Nunca pongas la clave en script.js,
index.html ni en un repositorio público.

FUENTE OFICIAL
https://postgrado.uasd.edu.do/wp-content/uploads/2024/06/ESTATUTO-ORGANICO-UASD.pdf

SI APARECE UN ERROR
- "Falta configurar la clave API": revisa que el archivo se llame .env y que la clave esté correcta.
- Error 401: la clave es incorrecta, está revocada o no tiene acceso.
- Error 429: revisa límites, saldo o facturación de la API.
- No se pudo descargar el Estatuto: ejecuta npm run descargar-estatuto y verifica Internet.
- No se pudo conectar: confirma que npm start sigue ejecutándose y abre localhost:3000.
