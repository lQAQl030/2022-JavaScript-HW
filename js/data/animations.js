const player = new Player({
    imageSrc: './img/king/idle.png',
    frameRate: 11,
    animations: {
        idleRight: {
            frameRate: 11,
            frameBuffer: 5,
            loop: true,
            imageSrc: './img/king/idle.png',
        },
        idleLeft: {
            frameRate: 11,
            frameBuffer: 5,
            loop: true,
            imageSrc: './img/king/idleLeft.png',
        },
        runRight: {
            frameRate: 8,
            frameBuffer: 10,
            loop: true,
            imageSrc: './img/king/runRight.png',
        },
        runLeft: {
            frameRate: 8,
            frameBuffer: 10,
            loop: true,
            imageSrc: './img/king/runLeft.png',
        },
        attackRight: {
            frameRate: 3,
            frameBuffer: 10,
            loop: true,
            imageSrc: './img/king/attackRight.png',
        },
        attackLeft: {
            frameRate: 3,
            frameBuffer: 10,
            loop: true,
            imageSrc: './img/king/attackLeft.png',
        },
        hitRight: {
            frameRate: 6,
            frameBuffer: 10,
            loop: true,
            imageSrc: './img/king/hitRight.png',
        },
        hitLeft: {
            frameRate: 6,
            frameBuffer: 10,
            loop: true,
            imageSrc: './img/king/hitLeft.png',
        },
        enterDoor: {
            frameRate: 8,
            frameBuffer: 10,
            loop: false,
            imageSrc: './img/king/enterDoor.png',
            onComplete: () => {
                gsap.to(overlay, {
                    opacity: 1,
                    onComplete: () => {
                        level++;
                        if (enemy.hitCount <= 0) count++;
                        enemy.hitCount = (count + 1) * 2;


                        if (level === levels.length + 1) level = 1;
                        levels[level].init();
                        player.switchSprite('idleRight');
                        player.preventInput = false;
                        gsap.to(overlay, {
                            opacity: 0,
                        })
                    }
                });
            }
        },
    }
});

const enemy = new Enemy({
    imageSrc: './img/pig/runRight.png',
    frameRate: 6,
    frameBuffer: 10,
    animations: {
        runRight: {
            frameRate: 6,
            frameBuffer: 10,
            loop: true,
            imageSrc: './img/pig/runRight.png',
        },
        runLeft: {
            frameRate: 6,
            frameBuffer: 10,
            loop: true,
            imageSrc: './img/pig/runLeft.png',
        },
        attackRight: {
            frameRate: 3,
            frameBuffer: 10,
            loop: true,
            imageSrc: './img/pig/attackRight.png',
        },
        attackLeft: {
            frameRate: 5,
            frameBuffer: 10,
            loop: true,
            imageSrc: './img/pig/attackLeft.png',
        },
        hitLeft: {
            frameRate: 2,
            frameBuffer: 20,
            loop: false,
            imageSrc: './img/pig/hitLeft.png',
        },
        hitRight: {
            frameRate: 2,
            frameBuffer: 20,
            loop: false,
            imageSrc: './img/pig/hitRight.png',
        },
    }
});