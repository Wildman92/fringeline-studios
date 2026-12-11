"use strict";

/* Fringeline adaptive optical rendering.
   Event driven: no permanent animation loop. */

(() => {

    const motion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    const pointer = window.matchMedia(
        "(hover: hover) and (pointer: fine)"
    );

    function connectOptics(element, hero = false) {

        let frame = 0;
        let x = 50;
        let y = 35;

        element.addEventListener("pointermove", event => {

            if (motion.matches || !pointer.matches) {
                return;
            }

            const rect = element.getBoundingClientRect();

            x = Math.max(0, Math.min(
                100,
                (event.clientX - rect.left) /
                rect.width * 100
            ));

            y = Math.max(0, Math.min(
                100,
                (event.clientY - rect.top) /
                rect.height * 100
            ));

            if (frame) return;

            frame = requestAnimationFrame(() => {

                frame = 0;

                element.style.setProperty(
                    hero ? "--optic-x" : "--local-x",
                    `${x.toFixed(2)}%`
                );

                element.style.setProperty(
                    hero ? "--optic-y" : "--local-y",
                    `${y.toFixed(2)}%`
                );

                if (!hero) {
                    element.style.setProperty(
                        "--optic-power", "1"
                    );
                }
            });

        }, { passive: true });

        function reset() {

            cancelAnimationFrame(frame);
            frame = 0;

            element.style.setProperty(
                "--optic-power", "0"
            );

            if (hero) {
                element.style.setProperty(
                    "--optic-x", "50%"
                );

                element.style.setProperty(
                    "--optic-y", "35%"
                );
            }
        }

        element.addEventListener("pointerleave", reset);
        motion.addEventListener("change", reset);
        pointer.addEventListener("change", reset);
    }

    const hero = document.querySelector(".hero-flagship");

    if (hero) connectOptics(hero, true);

    document.querySelectorAll(".card, .cta-banner")
        .forEach(element => connectOptics(element));

})();

/* FRINGELINE EMBLEM OPTICS V2 */

(() => {

    const hero = document.querySelector(".hero-flagship");
    const emblem = document.querySelector(".flagship-emblem");

    if (!hero || !emblem) return;

    const motion = matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    const pointer = matchMedia(
        "(hover: hover) and (pointer: fine)"
    );

    let frame = 0;
    let rx = 0;
    let ry = 0;

    hero.addEventListener("pointermove", event => {

        if (motion.matches || !pointer.matches) return;

        const rect = hero.getBoundingClientRect();

        if (!rect.width || !rect.height) return;

        const x = (event.clientX - rect.left) / rect.width;
        const y = (event.clientY - rect.top) / rect.height;

        rx = (0.5 - y) * 5;
        ry = (x - 0.5) * 7;

        if (frame) return;

        frame = requestAnimationFrame(() => {

            frame = 0;

            emblem.style.setProperty(
                "--emblem-rx", `${rx.toFixed(2)}deg`
            );

            emblem.style.setProperty(
                "--emblem-ry", `${ry.toFixed(2)}deg`
            );

        });

    }, { passive: true });

    function reset() {
        cancelAnimationFrame(frame);
        frame = 0;
        emblem.style.setProperty("--emblem-rx", "0deg");
        emblem.style.setProperty("--emblem-ry", "0deg");
    }

    hero.addEventListener("pointerleave", reset);
    motion.addEventListener("change", reset);
    pointer.addEventListener("change", reset);

})();
