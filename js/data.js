/*
 * ============================================================
 *  PROJECTS DATA — the ONLY file you need to touch to add a
 *  new project/blog.
 *
 *  Add a new object to the PROJECTS array below. As soon as you
 *  save this file:
 *    - a new icon appears in the "My Projects" list on index.html
 *    - clicking it opens the pop-up window with your summary/photos
 *    - "To know more" opens blog.html?id=YOUR_ID, which renders
 *      itself automatically (no extra HTML file needed).
 *
 *  Shared fields (same in both languages):
 *    id      (string, required)  unique slug, used in the URL:
 *                                 blog.html?id=this-value
 *    glyph   (string)   path to the icon shown in the projects list
 *    images  (string[]) image paths for the pop-up + blog gallery
 *    tech    (string[]) short list of tags/technologies
 *    repo    (string)   optional GitHub URL, shown as a button
 *    liveUrl (string)   optional deployed URL, shown as a prominent banner
 *                        link near the top of the blog page (only for
 *                        projects that actually have one)
 *
 *  Per-language fields, inside `en` and `es`:
 *    title    project name
 *    tagline  one-liner shown under the icon & in the popup title
 *    summary  short paragraph shown in the pop-up window
 *    blog     one string per paragraph, full blog text
 *
 *  `es` is Argentinian Spanish. If you leave `es` out, the English
 *  text is used as a fallback.
 * ============================================================
 */

window.PROJECTS = [
  {
    id: "gta-radio",
    glyph: "images/icons/radio-32.png?v=caabda45",
    images: ["images/preview-gta-radio.png?v=b1887c61"],
    tech: ["Kotlin", "Jetpack Compose", "Media3", "Android Auto"],
    repo: "https://github.com/SuricataIngeniosa/gta-radio",
    en: {
      title: "GTA Radio",
      tagline: "The GTA radio stations, on Android and Android Auto",
      summary:
        "An Android and Android Auto app that plays the radio stations of GTA III, Vice City, San Andreas, IV, V and VI, with the song, the artist and each station's logo. The app ships no audio: you extract it from your own copy of each game.",
      blog: [
        "GTA Radio started from wanting the stations of the GTA games in the car. It plays the radio of GTA III, Vice City, San Andreas, IV, V and VI on the phone and on Android Auto, showing the song, the artist and each station's logo, with a station grid styled after each game. In the car, previous and next switch stations, like turning the dial.",
        "It is a native Kotlin app built on Jetpack Compose and Media3. A station is just a folder of numbered files (songs, DJ breaks and ad blocks), so the app can tell a song from a DJ line by its name and show each one properly. It ships no audio at all: the README explains how to extract the stations from your own copy of each game.",
        "Car head units turned out to be the hard part. On a BYD DiLink there is no system file picker, so the app finds the stations on its own on internal storage, the SD card or a USB drive. Switching stations was getting slower with every song in the queue because Media3 decoded every cover into a bitmap; serving the artwork through a small content provider instead fixed it.",
        "Releases are published on GitHub, and the app checks for a newer one on launch and installs it through Android's own installer."
      ]
    },
    es: {
      title: "GTA Radio",
      tagline: "Las radios de GTA, en Android y Android Auto",
      summary:
        "Una app de Android y Android Auto que pasa las radios de GTA III, Vice City, San Andreas, IV, V y VI, con el tema, el artista y el logo de cada emisora. La app no trae audio: se extrae de la copia propia de cada juego.",
      blog: [
        "GTA Radio nació de querer las radios de los GTA en el auto. Pasa las emisoras de GTA III, Vice City, San Andreas, IV, V y VI en el celular y en Android Auto, mostrando el tema, el artista y el logo de cada emisora, con una grilla de emisoras con la estética de cada juego. En el auto, anterior y siguiente cambian de emisora, como girar el dial.",
        "Es una app nativa en Kotlin con Jetpack Compose y Media3. Una emisora es simplemente una carpeta con archivos numerados (temas, comentarios del DJ y tandas), así que la app distingue un tema de un comentario por el nombre y muestra cada uno como corresponde. No trae nada de audio: el README explica cómo extraer las radios de la copia propia de cada juego.",
        "Lo difícil resultaron ser los estéreos de los autos. En un BYD con DiLink no hay selector de archivos del sistema, así que la app busca sola las radios en la memoria interna, la SD o un pendrive. Cambiar de emisora se volvía más lento con cada tema de la cola porque Media3 decodificaba todas las portadas a bitmap; servir las portadas con un content provider propio lo resolvió.",
        "Las versiones se publican en GitHub, y la app se fija al abrir si hay una nueva y la instala con el instalador de Android."
      ]
    }
  },
  {
    id: "magneto",
    glyph: "images/icons/magneto_helmet-32.png?v=b7845b38",
    images: ["images/preview-magneto.jpg?v=294538ef"],
    tech: ["Python", "Reinforcement Learning", "SAC + HER", "Stable-Baselines3", "Physics sim"],
    repo: "https://github.com/VANAFA/magswarm-rl",
    en: {
      title: "M.A.G.N.E.T.O.",
      tagline: "Steering a swarm of magnetic microrobots with RL",
      summary:
        "A simulator of a magnetic table that moves sub-millimetre robots with a rotating magnet underneath, and reinforcement-learning policies (SAC + HER) that drive that magnet so the swarm reaches a goal. Final project for the Reinforcement Learning course at UdeSA, done as a team.",
      blog: [
        "M.A.G.N.E.T.O. simulates the magnetic table from Yang et al. (Device, 2025): a bar with two opposite-polarity magnets spins under the table and moves in x, y and z, and on top, microrobots of 300 × 300 × 600 µm assemble and move with the field. The simulator respects the limits of the real device, so a policy that works here is asking for things the real hardware can do.",
        "On top of it we trained policies with SAC and Hindsight Experience Replay that command the actuator for two tasks: Carry (take one robot to a target) and Gather (bring three or five robots together inside a circle). The observation is a density grid of the robots rather than a list of positions, so the same policy can be run with any number of robots.",
        "That choice paid off in a task nobody trained for: chaining Gather and Carry with a fixed rule, the Carry policy, trained with a single robot, drags a whole compact group as if it were one robot. It reaches 12 out of 12 targets with 5 and 20 robots.",
        "The project ends in a real-time demo: the trained policies solving each task at the speed of the simulated device, with slow motion, a magnifier at real scale, a race against a hand-written controller and a view of the torque on each robot."
      ]
    },
    es: {
      title: "M.A.G.N.E.T.O.",
      tagline: "Manejar un enjambre de microrobots magnéticos con RL",
      summary:
        "Un simulador de una mesa magnética que mueve robots submilimétricos con un imán que gira debajo, y políticas de aprendizaje por refuerzo (SAC + HER) que comandan ese imán para que el enjambre cumpla un objetivo. Proyecto final de Aprendizaje por Refuerzo en UdeSA, hecho en equipo.",
      blog: [
        "M.A.G.N.E.T.O. simula la mesa magnética de Yang et al. (Device, 2025): una barra con dos imanes de polaridad opuesta gira bajo la mesa y se mueve en x, y y z, y arriba, microrobots de 300 × 300 × 600 µm se ensamblan y se mueven con el campo. El simulador respeta las limitaciones del equipo real, así que una política que anda acá le pide cosas que el hardware real puede hacer.",
        "Sobre eso entrenamos políticas con SAC y Hindsight Experience Replay que comandan el actuador para dos tareas: Llevar (un robot a un objetivo) y Juntar (tres o cinco robots dentro de un círculo). La observación es una grilla de densidad de los robots en vez de una lista de posiciones, así que la misma política se puede correr con cualquier cantidad de robots.",
        "Esa decisión rindió en una tarea para la que nadie entrenó: encadenando Juntar y Llevar con una regla fija, la política de Llevar, entrenada con un solo robot, arrastra un grupo compacto entero como si fuera uno. Llega a 12 de 12 objetivos con 5 y con 20 robots.",
        "El proyecto cierra con una demo en tiempo real: las políticas entrenadas resolviendo cada tarea a la velocidad del equipo simulado, con cámara lenta, una lupa a escala real, una carrera contra un controlador manual y la vista del torque sobre cada robot."
      ]
    }
  },
  {
    id: "eegflow",
    glyph: "images/icons/brain-32.png?v=4a52adf9",
    images: ["images/preview-eegflow.png?v=4e2e2616"],
    tech: ["FastAPI", "PostgreSQL", "Streamlit", "Docker", "three.js"],
    repo: "https://github.com/VANAFA/eegflow-visor",
    liveUrl: "https://vanafa.github.io/eegflow-visor/visor/resp0699.html",
    en: {
      title: "EEGFlow",
      tagline: "A reproducible pipeline for EEG records, with a 3-D seizure viewer",
      summary:
        "A platform to ingest, process and model intracranial EEG recordings end to end, with provenance for every result, plus a 3-D viewer that replays how a seizure spreads across the brain. Software Engineering team project at UdeSA; experimental, not clinical.",
      blog: [
        "EEGFlow is the Software Engineering capstone I built with Agostina Riveros Lagoa and Octavio Monreal: a platform to manage and process EEG and intracranial EEG recordings, using real public recordings from the RESPect dataset (OpenNeuro, CC0).",
        "The MVP runs the whole cycle: a manifest, a verified ingest, a catalogue, asynchronous jobs that process each recording in blocks into Parquet, training of a demo model split by patient, publishing it as the active version, and inference served by an API and a web app. Every result can be traced back to the data and code that produced it, repeated and compared.",
        "Underneath it is a modular monolith with a separate worker: a FastAPI API, a worker and a CLI share the code and a PostgreSQL database but run as different processes, so heavy computation never blocks the API. It runs with local storage or an S3-compatible bucket, and CI publishes the exact image it tested on every push.",
        "The public demo is a static snapshot of the web app running in the browser, plus the 3-D viewer: the electrodes on a template cortex, coloured by activity over time, with the annotated seizure onset zone and resected contacts marked. The model has no clinical value and the project does not diagnose anything."
      ]
    },
    es: {
      title: "EEGFlow",
      tagline: "Un pipeline reproducible para registros de EEG, con visor 3-D de crisis",
      summary:
        "Una plataforma para ingerir, procesar y modelar registros de EEG intracraneal de punta a punta, con la procedencia de cada resultado, más un visor 3-D que reproduce cómo se propaga una crisis en el cerebro. Proyecto en equipo de Ingeniería de Software en UdeSA; uso experimental, no clínico.",
      blog: [
        "EEGFlow es el trabajo integrador de Ingeniería de Software que hice con Agostina Riveros Lagoa y Octavio Monreal: una plataforma para gestionar y procesar registros de EEG y EEG intracraneal, usando registros reales y públicos del dataset RESPect (OpenNeuro, CC0).",
        "El MVP recorre el ciclo completo: manifiesto, ingesta verificada, catálogo, trabajos asíncronos que procesan cada registro por bloques a Parquet, entrenamiento de un modelo demostrativo con partición por paciente, publicación como versión activa e inferencia servida por API y web. Cada resultado se puede rastrear hasta los datos y el código que lo produjeron, repetir y comparar.",
        "Por debajo es un monolito modular con un worker aparte: una API en FastAPI, un worker y una CLI comparten código y una base PostgreSQL pero corren en procesos distintos, así el cálculo pesado nunca bloquea la API. Corre con almacenamiento local o un bucket compatible con S3, y la CI publica en cada push la imagen exacta que probó.",
        "La demo pública es una foto estática de la web corriendo en el navegador, más el visor 3-D: los electrodos sobre una corteza plantilla, coloreados según la actividad en el tiempo, con la zona de inicio de crisis anotada y los contactos resecados marcados. El modelo no tiene valor clínico y el proyecto no diagnostica nada."
      ]
    }
  },
  {
    id: "noob",
    glyph: "images/icons/wireframe_face-32.png?v=1b803242",
    images: ["images/noob-juego.jpg?v=130df100", "images/noob-poster.jpg?v=0e369d62"],
    tech: ["React", "TypeScript", "FastAPI", "Qwen3-4B", "LoRA"],
    repo: "https://github.com/VANAFA/llm-narrated-rpg",
    en: {
      title: "N.O.O.B.",
      tagline: "An LLM-narrated RPG, built full-stack",
      summary:
        "A chat-based narrative RPG where a fine-tuned language model plays the game master. Frontend in React/TypeScript talks to a FastAPI backend that serves Qwen3-4B as the story's narrator.",
      blog: [
        "N.O.O.B. is a chat-based, narrative-driven RPG where the game master is a language model instead of a person. The frontend is built with React and TypeScript, and it talks to a FastAPI backend that serves Qwen3-4B as the narrator, generating the world, the NPCs and the consequences of the player's choices in real time.",
        "Getting a small model to behave like a consistent, engaging game master took more than prompting. I fine-tuned Qwen3-4B with LoRA on curated narrative data, and layered activation steering on top to nudge tone and pacing at inference time without retraining.",
        "One of the harder constraints was context length: a long-running RPG session accumulates state fast (inventory, past choices, NPC relationships), and every extra token costs latency. By restructuring how history was summarized and fed back into the model, I cut context tokens by 36% without losing narrative coherence.",
        "The result is a full-stack project that touches product (what makes a game session feel alive), systems (serving an LLM with acceptable latency), and ML research (LoRA fine-tuning and activation steering) end to end."
      ]
    },
    es: {
      title: "N.O.O.B.",
      tagline: "Un RPG narrado por un LLM, hecho full-stack",
      summary:
        "Un RPG narrativo por chat donde un modelo de lenguaje afinado hace de game master. El frontend en React/TypeScript se comunica con un backend en FastAPI que sirve Qwen3-4B como narrador de la historia.",
      blog: [
        "N.O.O.B. es un RPG narrativo por chat donde el game master es un modelo de lenguaje en lugar de una persona. El frontend está hecho con React y TypeScript, y habla con un backend en FastAPI que sirve Qwen3-4B como narrador, generando el mundo, los NPCs y las consecuencias de las decisiones del jugador en tiempo real.",
        "Lograr que un modelo chico se comporte como un game master coherente y entretenido requirió bastante más que prompting. Hice fine-tuning de Qwen3-4B con LoRA sobre datos narrativos curados, y encima sumé activation steering para ajustar el tono y el ritmo en inferencia sin tener que reentrenar.",
        "Una de las restricciones más difíciles fue el largo de contexto: una partida larga acumula estado rápido (inventario, decisiones previas, relaciones con NPCs), y cada token de más cuesta latencia. Reestructurando cómo se resumía el historial y se lo devolvía al modelo, bajé un 36% los tokens de contexto sin perder coherencia narrativa.",
        "El resultado es un proyecto full-stack que toca producto (qué hace que una partida se sienta viva), sistemas (servir un LLM con latencia aceptable) e investigación en ML (fine-tuning con LoRA y activation steering) de punta a punta."
      ]
    }
  },
  {
    id: "road-rage",
    glyph: "images/icons/car_retro-32.png?v=40c7ad20",
    images: ["images/roadrage-carril.jpg?v=9665fd53", "images/roadrage-gradcam.jpg?v=6ad820f4", "images/roadrage-poster.jpg?v=fb3ff255"],
    tech: ["PyTorch", "YOLOP", "OpenCV", "PID", "Comma2k19"],
    repo: "https://github.com/VANAFA/beamng-lane-keeping-yolop",
    en: {
      title: "R.O.A.D. R.A.G.E.",
      tagline: "Autonomous lane-keeping, running in real time",
      summary:
        "A computer-vision pipeline for autonomous lane keeping, combining YOLOP with a PID controller, trained on the ~100GB Comma2k19 dataset and running in real time inside the BeamNG.tech simulator.",
      blog: [
        "R.O.A.D. R.A.G.E. is an autonomous lane-keeping system built around a computer-vision pipeline in PyTorch, using YOLOP for joint lane and road-object perception, combined with OpenCV for pre/post-processing of the video stream.",
        "Perception alone doesn't drive a car: a PID controller takes the lane geometry estimated by the vision pipeline and turns it into steering corrections, closing the loop between what the model 'sees' and what the car does next.",
        "The model was trained on Comma2k19, a real-world driving dataset weighing in at roughly 100GB, which meant a fair amount of the engineering effort went into data loading and preprocessing efficiently rather than the model architecture itself.",
        "The whole pipeline runs inside the BeamNG.tech simulator in real time, at around 10Hz — fast enough to keep the car centered in its lane under varying road conditions without the perception loop becoming the bottleneck."
      ]
    },
    es: {
      title: "R.O.A.D. R.A.G.E.",
      tagline: "Mantenimiento de carril autónomo, en tiempo real",
      summary:
        "Un pipeline de visión por computadora para mantenimiento de carril autónomo, combinando YOLOP con un controlador PID, entrenado sobre el dataset Comma2k19 (~100GB) y corriendo en tiempo real dentro del simulador BeamNG.tech.",
      blog: [
        "R.O.A.D. R.A.G.E. es un sistema autónomo de mantenimiento de carril construido alrededor de un pipeline de visión en PyTorch, usando YOLOP para la percepción conjunta de carriles y objetos en la ruta, combinado con OpenCV para el pre y post procesamiento del video.",
        "Con percepción sola no alcanza para manejar: un controlador PID toma la geometría del carril estimada por el pipeline de visión y la convierte en correcciones de dirección, cerrando el lazo entre lo que el modelo 've' y lo que el auto hace después.",
        "El modelo se entrenó sobre Comma2k19, un dataset de manejo real de unos 100GB, así que buena parte del esfuerzo de ingeniería se fue en cargar y preprocesar los datos de forma eficiente más que en la arquitectura del modelo en sí.",
        "Todo el pipeline corre dentro del simulador BeamNG.tech en tiempo real, a unos 10Hz: suficientemente rápido para mantener el auto centrado en su carril en distintas condiciones de ruta sin que la percepción se transforme en el cuello de botella."
      ]
    }
  },
  {
    id: "saints-calendar",
    glyph: "images/icons/time_and_date-32.png?v=08a436bb",
    images: ["images/preview-saints-calendar.png?v=df6bea6b"],
    tech: ["Python", "Scraping", "Static site"],
    repo: "https://github.com/VANAFA/catholic-saints-calendar",
    liveUrl: "https://santocalendario.nallib.ar/",
    en: {
      title: "Saints Calendar",
      tagline: "The daily saints and gospel, scraped and published",
      summary:
        "A website showing the Catholic calendar of saints for each day, with information pulled from Wikipedia and the gospel reading of the day, published as a static site.",
      blog: [
        "This project publishes the Catholic calendar of saints as a website: for any given day it shows which saints are commemorated, with a short biography, plus the gospel reading for that date.",
        "The saint data is scraped from Wikipedia and consolidated into a CSV that acts as the site's database. A separate scraper fetches the daily gospel, and a small shell script refreshes it so the published site stays current without manual editing.",
        "A fair amount of the work was data cleaning rather than scraping: deduplicating saints that appear under several name variants, normalising tags, and migrating the CSV schema as the structure grew.",
        "The output is deliberately plain static HTML so it can be hosted anywhere, with the Python side acting purely as a build and refresh step."
      ]
    },
    es: {
      title: "Calendario de Santos",
      tagline: "El santoral y el evangelio del día, scrapeados y publicados",
      summary:
        "Un sitio web que muestra el santoral católico de cada día, con información traída de Wikipedia y el evangelio del día, publicado como sitio estático.",
      blog: [
        "Este proyecto publica el santoral católico como sitio web: para cada día muestra qué santos se conmemoran, con una biografía corta, más el evangelio correspondiente a esa fecha.",
        "Los datos de los santos se scrapean de Wikipedia y se consolidan en un CSV que funciona como base de datos del sitio. Un scraper aparte trae el evangelio diario, y un script de shell lo actualiza para que el sitio publicado se mantenga al día sin edición manual.",
        "Buena parte del laburo fue limpieza de datos más que scraping: deduplicar santos que aparecen bajo varias variantes de nombre, normalizar etiquetas y migrar el esquema del CSV a medida que la estructura crecía.",
        "La salida es HTML estático a propósito, así se puede hostear en cualquier lado, con la parte de Python funcionando solamente como paso de build y actualización."
      ]
    }
  },
  {
    id: "scout-blueprints",
    glyph: "images/icons/paint_file-32.png?v=24d31d57",
    images: ["images/scout-editor.jpg?v=bc2fec53"],
    tech: ["Python", "3-D geometry", "Scouting"],
    repo: "https://github.com/VANAFA/scout-camp-blueprint-generator",
    liveUrl: "https://vanafa.github.io/scout-camp-blueprint-generator/",
    en: {
      title: "Scout Blueprints",
      tagline: "3-D construction plans for scout pioneering",
      summary:
        "A Python engine for designing scout pioneering structures — towers, watchtowers, stars — and rendering them as rotating 3-D blueprints that can actually be taken into the field.",
      blog: [
        "Scout pioneering means building real structures out of poles and rope: towers, watchtowers, bridges. Planning one usually happens on paper, which makes it hard to see whether the thing will actually stand up before you're standing in a field with a pile of poles.",
        "This engine lets a structure be described in code as poles between 3-D grid coordinates, then handles the geometry, colouring, labelling and rendering, producing a rotating 3-D blueprint you can look at from any angle.",
        "The important part is that it works within real constraints rather than treating the design as pure geometry: poles come in fixed lengths (short and long), and a fixed number of scouts have to be able to build it, so the engine is configured with both.",
        "It ships with ready-made presets — a simple tower, a mangrullo (watchtower) and a star — plus a guide for writing your own, and an interactive selector for rendering them."
      ]
    },
    es: {
      title: "Planos Scout",
      tagline: "Planos 3-D de construcciones para pioneerismo scout",
      summary:
        "Un motor en Python para diseñar construcciones de pioneerismo scout —torres, mangrullos, estrellas— y renderizarlas como planos 3-D rotativos que se pueden llevar al campamento.",
      blog: [
        "El pioneerismo scout es construir estructuras reales con palos y soga: torres, mangrullos, puentes. Planificar una suele hacerse en papel, y así es difícil saber si la cosa se va a sostener antes de estar parado en el campo con una pila de palos.",
        "Este motor permite describir una estructura en código, como palos entre coordenadas de una grilla 3-D, y se encarga de la geometría, los colores, las etiquetas y el renderizado, generando un plano 3-D rotativo que se puede mirar desde cualquier ángulo.",
        "Lo importante es que trabaja con restricciones reales en vez de tratar el diseño como geometría pura: los palos vienen en largos fijos (cortos y largos), y una cantidad determinada de scouts tiene que poder construirlo, así que el motor se configura con las dos cosas.",
        "Viene con presets ya armados —una torre simple, un mangrullo y una estrella—, más una guía para escribir los propios y un selector interactivo para renderizarlos."
      ]
    }
  },
  {
    id: "phoneme-synthesis",
    glyph: "images/icons/microphone-32.png?v=cc1ae2ae",
    images: ["images/phoneme-sintetizados.png?v=85bde827", "images/phoneme-psd.png?v=408a52ed"],
    tech: ["Python", "SciPy", "DSP", "LPC"],
    repo: "https://github.com/VANAFA/phoneme-synthesis-estimation",
    en: {
      title: "Phoneme Synthesis",
      tagline: "Synthesising speech sounds from filter coefficients",
      summary:
        "Synthesis of Spanish phonemes using all-pole filters that model the vocal tract, and estimation of those filter parameters back from the resulting audio.",
      blog: [
        "Each phoneme here is modelled as an excitation signal passed through an all-pole IIR filter whose coefficients characterise the shape of the vocal tract: an impulse train for voiced sounds, noise for unvoiced ones.",
        "Vowels (a, e, i, o, u) and fricatives (s, sh, f, j) each get their own 20th-order coefficient set, so synthesising a sound is a matter of filtering the right excitation with the right coefficients.",
        "The analysis side goes the other way: the filter's frequency response is compared against the spectrum of the synthesised audio, so the formant peaks that make a vowel sound like that vowel can be seen directly.",
        "Finally the parameters are estimated back from the signal and compared against the known ground-truth coefficients — closing the loop between synthesis and estimation."
      ]
    },
    es: {
      title: "Síntesis de Fonemas",
      tagline: "Sintetizar sonidos del habla a partir de coeficientes",
      summary:
        "Síntesis de fonemas del español usando filtros todo-polos que modelan el tracto vocal, y estimación de esos parámetros del filtro a partir del audio resultante.",
      blog: [
        "Acá cada fonema se modela como una señal de excitación que pasa por un filtro IIR todo-polos cuyos coeficientes caracterizan la forma del tracto vocal: un tren de impulsos para los sonidos sonoros y ruido para los sordos.",
        "Las vocales (a, e, i, o, u) y las fricativas (s, sh, f, j) tienen cada una su propio juego de coeficientes de orden 20, así que sintetizar un sonido es cuestión de filtrar la excitación correcta con los coeficientes correctos.",
        "El análisis va para el otro lado: se compara la respuesta en frecuencia del filtro contra el espectro del audio sintetizado, así se ven directamente los picos de formantes que hacen que una vocal suene como esa vocal.",
        "Por último se estiman los parámetros de vuelta a partir de la señal y se comparan con los coeficientes reales conocidos, cerrando el círculo entre síntesis y estimación."
      ]
    }
  },
  {
    id: "this-site",
    glyph: "images/icons/computer_explorer-32.png?v=cc0d052a",
    images: ["images/preview-this-site.png?v=e44b9df1"],
    tech: ["HTML", "CSS", "JavaScript"],
    repo: "https://github.com/VANAFA/portfolio",
    liveUrl: "https://nallib.ar",
    en: {
      title: "This Website",
      tagline: "The Windows 98 desktop you're looking at",
      summary:
        "The source of this site: a dependency-free static page styled like Windows 98, with working windows, a taskbar, and a project list that builds itself from a single data file.",
      blog: [
        "This site is deliberately as light as it can be: plain HTML, CSS and JavaScript with no framework, no build step and no external requests. You can open index.html straight off disk and it works.",
        "The Windows 98 look is hand-written CSS rather than a library — the beveled borders, gradient title bars and grey window chrome are all just borders and box shadows in the right places. The icons are genuine Windows 98 .ico files, extracted at fixed sizes so they stay crisp.",
        "Every window has working minimize, maximize and close buttons plus a taskbar button, so a closed window can be brought back. The project list, these blog pages and the language toggle all render from one data file: adding a project means adding one object to it.",
        "The version number in the corner of the taskbar shows which commit is actually deployed, which turned out to be the fastest way to tell a real bug from a stale browser cache."
      ]
    },
    es: {
      title: "Este Sitio",
      tagline: "El escritorio de Windows 98 que estás mirando",
      summary:
        "El código de este sitio: una página estática sin dependencias con estética de Windows 98, con ventanas funcionales, barra de tareas y una lista de proyectos que se arma sola desde un único archivo de datos.",
      blog: [
        "Este sitio es lo más liviano que se pueda: HTML, CSS y JavaScript planos, sin framework, sin paso de build y sin pedidos externos. Podés abrir index.html directo del disco y funciona.",
        "La estética de Windows 98 es CSS escrito a mano, no una librería: los bordes biselados, las barras de título con degradé y el gris de las ventanas son todos bordes y sombras puestos en el lugar justo. Los iconos son archivos .ico originales de Windows 98, extraídos a tamaños fijos para que queden nítidos.",
        "Cada ventana tiene botones de minimizar, maximizar y cerrar que funcionan, más su botón en la barra de tareas, así una ventana cerrada se puede volver a abrir. La lista de proyectos, estas páginas de blog y el cambio de idioma se generan todos desde un solo archivo de datos: agregar un proyecto es agregar un objeto ahí.",
        "El número de versión en la esquina de la barra de tareas muestra qué commit está realmente desplegado, que resultó ser la forma más rápida de distinguir un bug real de un caché viejo del navegador."
      ]
    }
  }
];

// "Programs I Recommend" window: one entry per program, names aren't translated.
window.PROGRAMS = [
  { name: "Zen Browser", glyph: "images/icons/zen-32.png?v=5ad46d0e", url: "https://zen-browser.app" },
  { name: "Ubuntu Linux", glyph: "images/icons/ubuntu-32.png?v=104fa031", url: "https://ubuntu.com" },
  { name: "TIDAL", glyph: "images/icons/tidal-32.png?v=06c8d528", url: "https://tidal.com" },
  { name: "YouTube ReVanced", glyph: "images/icons/revanced-32.png?v=a8879b28", url: "https://revanced.app" }
];
