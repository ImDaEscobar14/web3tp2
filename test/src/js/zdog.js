import Zdog from "zdog";

window.addEventListener("DOMContentLoaded", () => {

    const canvas = document.getElementById("radarCanvas");

    /*c'est la que l'illustration du zdog se fait et aussi comment qu'on peut le faire tourner*/ 
    const illo = new Zdog.Illustration({
        element: canvas,
        dragRotate: true,   
        zoom: 1.7,          
        rotate: { x: -0.3, y: 0 }, 
    });


    new Zdog.Ellipse({ addTo: illo, diameter: 85, stroke: 4, color: "#ff1b1b" });
    new Zdog.Ellipse({ addTo: illo, diameter: 60, stroke: 2, color: "rgba(255,0,246,0.25)" });
    new Zdog.Ellipse({ addTo: illo, diameter: 40, stroke: 2, color: "rgba(0,234,255,0.25)" });

    /*scan du radar*/
    const scanColor = "#00eaff";
    const scanDot = new Zdog.Shape({
        addTo: illo,
        translate: { x: 50, y: 0 },
        stroke: 6,
        color: scanColor
    });
    const scanLine = new Zdog.Shape({
        addTo: illo,
        stroke: 2,
        color: scanColor,
        path: [{ x: 0, y: 0 }, { x: 50, y: 0 }]
    });
    const arc = new Zdog.Ellipse({
        addTo: illo,
        diameter: 100,
        quarters: 1,
        stroke: 2,
        color: scanColor,
        opacity: 0.3,
        rotate: { z: 0 }
    });

    /* les points aleatoire dans le radar */
    const points = [];
    const numPoints = 15;

    function resetPoint(p) {
        p.angle = Math.random() * Math.PI * 2;
        p.radius = Math.random() * 35 + 10;
        p.life = 0;
        p.maxLife = 500 + Math.random() * 300;
        p.phase = Math.random() * Math.PI * 2;
    }

    for (let i = 0; i < numPoints; i++) {
        const p = {
            shape: new Zdog.Shape({ addTo: illo, stroke: 6, color: scanColor, scale: 0 }),
            angle: 0,
            radius: 0,
            life: 0,
            maxLife: 500,
            phase: 0
        };
        resetPoint(p);
        points.push(p);
    }

    /*parti d'animation du scan*/
    let scanAngle = 0;
    const scanSpeed = 0.01;

    function animate() {
        /*ce qui fait tourner mon scan de radar*/
        scanAngle += scanSpeed;

        const sx = 50 * Math.cos(scanAngle);
        const sy = 50 * Math.sin(scanAngle);

        scanDot.translate.x = sx;
        scanDot.translate.y = sy;
        scanLine.rotate.z = scanAngle;
        arc.rotate.z = scanAngle;

        /* cest ici qu'on trouve "l'animation" de mes point dans le radar*/
        points.forEach(p => {
            p.shape.translate.x = p.radius * Math.cos(p.angle);
            p.shape.translate.y = p.radius * Math.sin(p.angle);
            p.life++;

            let t = p.life / p.maxLife;
            let alpha = t < 0.15 ? t / 0.15 : 1;
            if (t > 0.75) alpha = 1 - ((t - 0.75) / 0.25);

            const pulse = 0.8 + 0.3 * Math.sin(Date.now() / 450 + p.phase);
            p.shape.scale = pulse * alpha;


            if (p.life >= p.maxLife) resetPoint(p);
        });


        illo.updateRenderGraph();
        requestAnimationFrame(animate);
    }

    animate(); /*lance l'anim*/
});
