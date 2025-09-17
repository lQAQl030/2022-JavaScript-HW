var level = 7;
let levels = {
    1: {
        init: () => {
            parsedCollisions = collisionLevel1.parse2D();
            collisionBlocks = parsedCollisions.createObjectsFrom2D();
            player.collisionBlocks = collisionBlocks;
            player.position.x = 160;
            player.position.y = 240;
            player.velocity.x = 0;
            player.velocity.y = 0;
            player.gravity = 0.15;
            if (player.currentAnimation) player.currentAnimation.isActive = false;

            enemy.collisionBlocks = collisionBlocks;
            enemy.position.x = 790;
            enemy.position.y = 240;
            enemy.velocity.x = 2;
            enemy.velocity.y = 0;
            enemy.gravity = 0.15;
            enemy.jump = false;

            background = new Sprite({
                position: {
                    x: 0,
                    y: 0,
                },
                imageSrc: './img/level/lv1.png',
            })

            doors = [
                new Sprite({
                    position: {
                        x: 767,
                        y: 270,
                    },
                    imageSrc: './img/doorOpen.png',
                    frameRate: 5,
                    frameBuffer: 20,
                    loop: false,
                    autoplay: false,
                }),
            ]
        },
    },
    2: {
        init: () => {
            parsedCollisions = collisionLevel2.parse2D();
            collisionBlocks = parsedCollisions.createObjectsFrom2D();
            player.collisionBlocks = collisionBlocks;
            player.position.x = 96;
            player.position.y = 140;
            if (player.currentAnimation) player.currentAnimation.isActive = false;

            enemy.collisionBlocks = collisionBlocks;
            enemy.position.x = 500;
            enemy.position.y = 350;
            enemy.jump = false;

            background = new Sprite({
                position: {
                    x: 0,
                    y: 0,
                },
                imageSrc: './img/level/lv2.png',
            })

            doors = [
                new Sprite({
                    position: {
                        x: 772,
                        y: 336,
                    },
                    imageSrc: './img/doorOpen.png',
                    frameRate: 5,
                    frameBuffer: 20,
                    loop: false,
                    autoplay: false,
                }),
            ]
        },
    },
    3: {
        init: () => {
            parsedCollisions = collisionLevel3.parse2D();
            collisionBlocks = parsedCollisions.createObjectsFrom2D();
            player.collisionBlocks = collisionBlocks;
            player.position.x = 750;
            player.position.y = 230;
            if (player.currentAnimation) player.currentAnimation.isActive = false;

            enemy.collisionBlocks = collisionBlocks;
            enemy.position.x = 300;
            enemy.position.y = 300;
            enemy.jump = true;

            background = new Sprite({
                position: {
                    x: 0,
                    y: 0,
                },
                imageSrc: './img/level/lv3.png',
            })

            doors = [
                new Sprite({
                    position: {
                        x: 176,
                        y: 335,
                    },
                    imageSrc: './img/doorOpen.png',
                    frameRate: 5,
                    frameBuffer: 20,
                    loop: false,
                    autoplay: false,
                }),
            ]
        },
    },
    4: {
        init: () => {
            parsedCollisions = collisionLevel4.parse2D();
            collisionBlocks = parsedCollisions.createObjectsFrom2D();
            player.collisionBlocks = collisionBlocks;
            player.position.x = 50;
            player.position.y = 150;
            if (player.currentAnimation) player.currentAnimation.isActive = false;

            enemy.collisionBlocks = collisionBlocks;
            enemy.position.x = 840;
            enemy.position.y = 150;
            enemy.jump = false;

            background = new Sprite({
                position: {
                    x: 0,
                    y: 0,
                },
                imageSrc: './img/level/lv4.png',
            })

            doors = [
                new Sprite({
                    position: {
                        x: 852,
                        y: 210,
                    },
                    imageSrc: './img/doorOpen.png',
                    frameRate: 5,
                    frameBuffer: 20,
                    loop: false,
                    autoplay: false,
                }),
            ]
        },
    },
    5: {
        init: () => {
            parsedCollisions = collisionLevel5.parse2D();
            collisionBlocks = parsedCollisions.createObjectsFrom2D();
            player.collisionBlocks = collisionBlocks;
            player.position.x = 50;
            player.position.y = 200;
            if (player.currentAnimation) player.currentAnimation.isActive = false;

            enemy.collisionBlocks = collisionBlocks;
            enemy.position.x = 830;
            enemy.position.y = 150;
            enemy.jump = true;

            background = new Sprite({
                position: {
                    x: 0,
                    y: 0,
                },
                imageSrc: './img/level/lv5.png',
            })

            doors = [
                new Sprite({
                    position: {
                        x: 852,
                        y: 210,
                    },
                    imageSrc: './img/doorOpen.png',
                    frameRate: 5,
                    frameBuffer: 20,
                    loop: false,
                    autoplay: false,
                }),
            ]
        },
    },
    6: {
        init: () => {
            parsedCollisions = collisionLevel6.parse2D();
            collisionBlocks = parsedCollisions.createObjectsFrom2D();
            player.collisionBlocks = collisionBlocks;
            player.position.x = 50;
            player.position.y = 390;
            if (player.currentAnimation) player.currentAnimation.isActive = false;

            enemy.collisionBlocks = collisionBlocks;
            enemy.position.x = 100;
            enemy.position.y = 100;
            enemy.jump = true;

            background = new Sprite({
                position: {
                    x: 0,
                    y: 0,
                },
                imageSrc: './img/level/lv6.png',
            })

            doors = [
                new Sprite({
                    position: {
                        x: 850,
                        y: 400,
                    },
                    imageSrc: './img/doorOpen.png',
                    frameRate: 5,
                    frameBuffer: 20,
                    loop: false,
                    autoplay: false,
                }),
            ]
        },
    },
    length: 6,

    7: {
        init: () => {
            parsedCollisions = home.parse2D();
            collisionBlocks = parsedCollisions.createObjectsFrom2D();
            player.collisionBlocks = collisionBlocks;
            player.position.x = 620;
            player.position.y = 170;
            player.velocity.x = 0;
            player.velocity.y = 0;
            player.gravity = 0;
            player.preventInput = true;
            if (player.currentAnimation) player.currentAnimation.isActive = false;

            enemy.collisionBlocks = collisionBlocks;
            enemy.position.x = 730;
            enemy.position.y = 280;
            enemy.velocity.x = 0;
            enemy.velocity.y = 0;
            enemy.gravity = 0;
            enemy.hitCount = 2;
            enemy.jump = false;

            background = new Sprite({
                position: {
                    x: 0,
                    y: 0,
                },
                imageSrc: './img/Home.png',
            })

            doors = [
                new Sprite({
                    position: {
                        x: 580,
                        y: 23,
                    },
                    imageSrc: './img/doorOpen.png',
                    frameRate: 5,
                    frameBuffer: 20,
                    loop: false,
                    autoplay: false,
                }),
            ]
        },
    },
    8: {
        init: () => {
            parsedCollisions = home.parse2D();
            collisionBlocks = parsedCollisions.createObjectsFrom2D();
            player.collisionBlocks = collisionBlocks;
            player.position.x = 620;
            player.position.y = 170;
            player.velocity.x = 0;
            player.velocity.y = 0;
            player.gravity = 0;
            player.preventInput = true;
            if (player.currentAnimation) player.currentAnimation.isActive = false;

            enemy.collisionBlocks = collisionBlocks;
            enemy.position.x = 730;
            enemy.position.y = 280;
            enemy.velocity.x = 0;
            enemy.velocity.y = 0;
            enemy.gravity = 0;
            enemy.hitCount = 10;
            enemy.jump = false;

            background = new Sprite({
                position: {
                    x: 0,
                    y: 0,
                },
                imageSrc: './img/Home.png',
            })

            doors = [
                new Sprite({
                    position: {
                        x: 580,
                        y: 23,
                    },
                    imageSrc: './img/doorOpen.png',
                    frameRate: 5,
                    frameBuffer: 20,
                    loop: false,
                    autoplay: false,
                }),
            ]
        },
    },
}