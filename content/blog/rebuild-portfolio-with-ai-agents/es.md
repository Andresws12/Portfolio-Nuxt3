---
title: Cómo rehíce mi portfolio con agentes de IA
description: Rehíce mi portfolio en Nuxt trabajando con agentes de IA. Te cuento el método que seguí, qué mejoró de verdad en SEO y accesibilidad y qué no salió bien.
slug: como-rehice-mi-portfolio-con-agentes-de-ia
date: 2026-12-18
tags: IA, Nuxt, SEO, Accesibilidad
---

Tenía el portfolio abandonado. Funcionaba, pero cada vez que lo abría veía cosas que yo mismo no dejaría pasar en una revisión de código: la versión en inglés existía y no se podía llegar a ella, las páginas de cada empresa no estaban enlazadas con enlaces de verdad y añadir un trabajo nuevo me obligaba a tocar cinco ficheros. Así que decidí rehacerlo, y quise hacerlo trabajando con agentes de IA de principio a fin, para ver hasta dónde llegaban si se les ponía orden.

## El problema no era la IA, era el contexto

Lo primero que aprendí es que un agente sin contexto improvisa. Si le pides «mejora el SEO» te toca cuatro cosas, te dice que está todo perfecto y al día siguiente no recuerda nada de lo que decidisteis.

Lo que hice fue darle memoria al proyecto. En el repositorio hay una carpeta que llamo cerebro, donde vive todo lo que no se puede deducir leyendo el código: para quién es el sitio, la auditoría del punto de partida, el plan y las decisiones con su porqué. Cada sesión termina con una entrada de bitácora que dice qué se hizo y qué sigue, y la siguiente empieza leyendo un resumen de unas cuarenta líneas. Nada de reconstruir el estado desde cero cada vez.

## Primero medir, luego decidir

Antes de tocar una línea medí cómo estaba el sitio. En móvil, Lighthouse daba 90 en rendimiento y 95 en accesibilidad en la portada, con un CLS de 0,153 y dos fallos de accesibilidad que detectaba axe. No era un desastre, pero estaba lejos de lo que yo le pediría a un equipo.

Con eso sobre la mesa salió un plan de diez pasos, cada uno con su criterio de aceptación y el comando que lo comprueba. Las decisiones importantes quedaron escritas como ADR: el stack, la estructura del código, el SEO, la accesibilidad, los tokens de diseño y las pruebas. Y las prioridades también, en este orden: SEO, accesibilidad, código limpio y rendimiento. Cuando dos cosas chocan gana la que está más arriba, y así ni el agente ni yo tenemos que discutirlo cada vez.

## Que lo compruebe una máquina

La regla que más me ha servido es esta: lo que no comprueba una máquina, se acaba rompiendo. Por eso cada página nueva pasa por una prueba que lee el HTML generado y mira que tenga un solo `h1`, un título y una descripción únicos y dentro de longitud, su canonical, su pareja de `hreflang` y sus datos estructurados. Además, axe revisa cada ruta en los tres temas y hay un presupuesto de rendimiento que falla si el sitio se pasa.

Esto cambia la forma de trabajar con un agente. Ya no le pido que tenga cuidado con el SEO, le pido que las pruebas pasen, que es algo que puede verificar él solo antes de decirme que ha terminado.

## Qué mejoró y qué no

Al cerrar los diez pasos, las diez páginas medidas daban 100 en las cuatro categorías de Lighthouse en móvil, el CLS era 0 y axe no encontraba ninguna violación. El sitio pasó de necesitar un servidor Node a ser estático, con redirecciones 301 desde las URL antiguas, una política de seguridad de contenido y pruebas corriendo en cada cambio.

No todo fue a mejor. El JavaScript creció un 5 % por el soporte completo de idiomas y los datos estructurados, y el intento de recortarlo provocaba errores de hidratación, así que lo descarté. Hay cosas que siguen sin medirse, como el comportamiento con un lector de pantalla. Prefiero dejarlo escrito a hacer como que no existe.

## Lo que me llevo

Trabajar con agentes me sigue obligando a pensar, solo que en otro momento. Ahora dedico más tiempo a decidir qué quiero, en qué orden y cómo se comprueba, y menos a teclear. Y obviamente las decisiones siguen siendo mías: el agente propone, pero lo que él escribe nace como borrador hasta que yo lo valido.

El repositorio es público, con el cerebro incluido, por si quieres ver cómo está montado: [Portfolio-Nuxt3 en GitHub](https://github.com/Andresws12/Portfolio-Nuxt3).
