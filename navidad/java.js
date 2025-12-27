 // Animación de las luces del árbol
        const strands = document.querySelectorAll("ul");
        const duration = 3000;

        strands.forEach((strand, i) => {
            strand.style.transform = `rotateY(${-i / (strands.length * 2.25) + 0.2}turn) rotateX(22deg)`;

            const bulbs = strand.querySelectorAll("li");
            bulbs.forEach((bulb, j) => {
                bulb.animate(
                    [
                        { background: "var(--back)" },
                        { background: "var(--back)", offset: 0.9 },
                        { background: "var(--fore)", offset: 0.95 },
                        { background: "var(--fore)" }
                    ],
                    {
                        duration,
                        delay: (j * 2.25 * (((i + 1) * 2.5) / strands.length) * duration) / bulbs.length - 3000,
                        iterations: Infinity,
                        easing: "cubic-bezier(0,.5,.5,1)"
                    }
                );
            });
        });

        // Crear nieve
        function createSnowflake() {
            const snowflake = document.createElement('div');
            snowflake.className = 'snowflake';
            snowflake.innerHTML = '❄';
            snowflake.style.left = Math.random() * 100 + '%';
            snowflake.style.animationDuration = Math.random() * 3 + 5 + 's';
            snowflake.style.opacity = Math.random();
            snowflake.style.fontSize = Math.random() * 1 + 0.5 + 'rem';
            document.body.appendChild(snowflake);

            setTimeout(() => {
                snowflake.remove();
            }, 8000);
        }

        setInterval(createSnowflake, 200);

        // Crear fuegos artificiales
        function createFirework() {
            const colors = ['#ff0000', '#00ff00', '#0000ff', '#ffff00', '#ff00ff', '#00ffff', '#ffd700', '#ff1493'];
            const x = Math.random() * window.innerWidth;
            const y = Math.random() * (window.innerHeight * 0.5);

            for (let i = 0; i < 30; i++) {
                const particle = document.createElement('div');
                particle.className = 'firework';
                particle.style.left = x + 'px';
                particle.style.top = y + 'px';
                particle.style.background = colors[Math.floor(Math.random() * colors.length)];

                const angle = (Math.PI * 2 * i) / 30;
                const velocity = 50 + Math.random() * 50;
                const xVel = Math.cos(angle) * velocity;
                const yVel = Math.sin(angle) * velocity;

                particle.style.setProperty('--x', xVel + 'px');
                particle.style.setProperty('--y', yVel + 'px');
                particle.style.animation = 'fireworkExplosion 1s ease-out forwards';

                document.body.appendChild(particle);

                setTimeout(() => {
                    particle.remove();
                }, 1000);
            }
        }

        setInterval(createFirework, 2000);
        
        // Primer fuego artificial inmediato
        setTimeout(createFirework, 500);