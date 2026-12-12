---
titulo: "Orbit"
descripcion: "Script de Python que rastrea las transacciones de una dirección de Bitcoin y dibuja un grafo de sus conexiones. Sin mantenimiento desde 2022."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

Orbit es un script de Python que **explora la red de una dirección de Bitcoin**. Parte de una o varias direcciones, lee su historial de transacciones y repite el proceso con las direcciones que aparecen, hasta una profundidad que tú eliges. El resultado es un **grafo**: cada nodo es una dirección y cada línea, un pago entre dos de ellas.

Sirve para:

- Ver de un vistazo con qué direcciones se mueve una cartera: de dónde entra el dinero y a dónde sale.
- Detectar las direcciones muy conectadas (posibles intermediarios o servicios) frente a las que aparecen una sola vez.
- Exportar el grafo en JSON para seguir el análisis con otro programa.

Es software libre (GPL-3.0). Su repositorio no recibe cambios desde julio de 2022 y no tiene releases publicadas. Consulta los datos a través de la API pública de blockchain.info.

## Instalación

Necesitas Python 3.2 o superior (así lo indica el README), `git` y la biblioteca `requests`. Clona el repositorio y entra en la carpeta con estos comandos:

```bash
git clone https://github.com/s0md3v/Orbit.git
cd Orbit
```

Después se ejecuta con `python3 orbit.py`. Si tu sistema no deja instalar bibliotecas de Python en el entorno general, instala `requests` en un entorno virtual.

La primera vez, Orbit **descarga por su cuenta Quark**, el visor de grafos del mismo autor, dentro de la carpeta donde estés. Al terminar intenta abrir el grafo en tu navegador. Por eso conviene lanzarlo siempre desde su propia carpeta.

Probado en Linux con Python 3.14.4.

## Ejemplo práctico

Caso: quieres estudiar una dirección pública muy conocida, la del bloque génesis de Bitcoin (`1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa`), y guardar el grafo de sus conexiones para revisarlo. Se usa solo como ejemplo técnico.

1. Entra en la carpeta de Orbit.
2. Lanza un rastreo pequeño, con pocas transacciones y un solo nivel de profundidad:

```bash
python3 orbit.py -s 1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa -l 5 -d 1 -o salida.json
```

   `-s` es la dirección de partida, `-l` el número de transacciones que lee por dirección (por defecto, 100), `-d` la profundidad (por defecto, 3), `-t` cuántas direcciones de cada nivel sigue (por defecto, 20) y `-o` el archivo de salida.

3. Salida de la prueba, resumida:

```text
[~] Crawling level 1
[!] 1 addresses to crawl
[!] Total wallets:20
[!] Total connections:20
```

4. Se abre `quark.html` con el grafo. Si queda como una maraña, usa **Make Clusters** para agrupar los nodos por comunidades, **Color Clusters** para colorearlas y **Spacify** para separar nodos y aristas solapados.
5. En rastreos grandes, limita cada nivel a las direcciones más activas con `-t`, por ejemplo `-t 20`.

Además de `quark.html`, la carpeta queda con `salida.json` (las listas `nodes` y `edges`; en la prueba, 20 y 20) y un archivo `<dirección>.json.js` con los datos del grafo.

## Requisitos y limitaciones

- Solo Bitcoin: acepta direcciones de esa cadena.
- Sin mantenimiento desde 2022: depende de la API pública de blockchain.info, que puede cambiar o limitar las peticiones.
- Necesita conexión la primera vez, para descargar Quark.
- Una dirección con muchísimas transacciones se queda con las últimas que lee (`-l`). El grafo es una muestra, no el historial completo.
- Que dos direcciones estén conectadas no prueba que tengan el mismo dueño: es una pista para investigar, no una conclusión.

## Errores frecuentes

- **`ModuleNotFoundError: No module named 'requests'`** → falta la biblioteca. Instálala con `pip install requests`, en un entorno virtual si tu sistema lo exige.
- **No se abre el navegador** → abre a mano el archivo `quark.html` de la carpeta de Orbit.
- **El rastreo acaba enseguida con pocos nodos** → la dirección tiene poca actividad o la profundidad es 1. Sube `-d` o `-l`.
- **El grafo es ilegible** → baja `-d`, limita cada nivel con `-t` y agrupa con **Make Clusters**.

## Alternativas

Orbit sirve para una primera exploración gráfica y gratuita. Para consultar una dirección concreta con nombres de servicios conocidos, WalletExplorer agrupa direcciones de una misma cartera. Si lo que investigas está en Ethereum u otras cadenas, Blockscan reúne varias en un solo buscador.
