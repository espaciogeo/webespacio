# Micrositio temporal

Portada "Todo empieza en el centro" + Club, Libro y Próximo retiro en formato carta. Sale del mismo código que la web, pero se publica aparte.

- Se arma solo con cada SUBIR-WEB.bat, en un segundo proyecto de Vercel conectado al mismo GitHub, con **Root Directory = `micrositio`**.
- El dominio espaciodegeometriasagrada.com va en ESE proyecto. La web nueva sigue en webespacio.vercel.app.
- NO lleva claves: pagos y formularios los atiende webespacio.vercel.app, que ya las tiene. Las direcciones que pueden usarlo están en `api/_origen.ts` (si el proyecto no se llama `webespacio-temporal`, corregirlo ahí).
- `vercel.json` lo escribe `npm run build:micrositio`: si cambian las direcciones, correrlo y subir el archivo.
- Para terminar con el micrositio: pasar el dominio al proyecto de la web. No hay que borrar nada.
