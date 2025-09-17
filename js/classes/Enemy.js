class Enemy extends Sprite {
    constructor({ collisionBlocks = [], imageSrc, frameRate, frameBuffer, animations, loop }) {
        super({ imageSrc, frameRate, frameBuffer, animations, loop });

        this.position = {
            x: 200,
            y: 200,
        }

        this.velocity = {
            x: 2,
            y: 0,
        }

        this.gravity = 0.15;
        this.imgOffset = 0;
        this.hitCount = 2;
        this.jump = false;

        this.collisionBlocks = collisionBlocks;
    }

    update() {
        this.position.x += this.velocity.x;
        this.updateHitbox();
        this.checkForHorizontalCollisions();
        this.applyGravity();
        this.updateHitbox();
        this.checkForVerticalCollisions();
        this.checkForDmg();
        this.checkForAtk();

        // // show the cropbox
        // c.fillStyle = 'rgba(0,0,255,0.5)';
        // c.fillRect(this.position.x, this.position.y, this.width, this.height);

        // // show the hitbox
        // c.fillStyle = 'rgba(255,0,0,0.5)';
        // c.fillRect(
        //     this.hitbox.position.x,
        //     this.hitbox.position.y,
        //     this.hitbox.width,
        //     this.hitbox.height,
        // );
    }

    switchSprite(name) {
        if (this.image === this.animations[name].image) return;
        this.currentFrame = 0;
        this.image = this.animations[name].image;
        this.frameRate = this.animations[name].frameRate;
        this.frameBuffer = this.animations[name].frameBuffer;
        this.loop = this.animations[name].loop;
        this.currentAnimation = this.animations[name];
    }

    updateHitbox() {
        this.hitbox = {
            position: {
                x: this.position.x + 25 + this.imgOffset,
                y: this.position.y + 45,
            },
            width: 65,
            height: 65,
        }
    }

    checkForHorizontalCollisions() {
        for (let i = 0; i < this.collisionBlocks.length; i++) {
            const collisionBlock = this.collisionBlocks[i];

            //if a collision exists
            if (
                this.hitbox.position.x <= collisionBlock.position.x + collisionBlock.width &&
                this.hitbox.position.x + this.hitbox.width >= collisionBlock.position.x &&
                this.hitbox.position.y + this.hitbox.height >= collisionBlock.position.y &&
                this.hitbox.position.y <= collisionBlock.position.y + collisionBlock.height
            ) {
                //collision on x axis going to the left
                if (this.velocity.x < 0) {
                    const offset = this.hitbox.position.x - this.position.x - this.imgOffset;
                    this.imgOffset = 0;
                    this.position.x = collisionBlock.position.x + collisionBlock.width - offset + 0.01;
                    this.velocity.x *= -1;
                    this.switchSprite('runRight');
                    break;
                }
                if (this.velocity.x > 0) {
                    this.imgOffset = 20;
                    const offset = this.hitbox.position.x - this.position.x + this.hitbox.width + this.imgOffset;
                    this.position.x = collisionBlock.position.x - offset - 0.01;
                    this.velocity.x *= -1;
                    this.switchSprite('runLeft');
                    break;
                }

            }
        }
    }

    applyGravity() {
        this.velocity.y += this.gravity;
        this.position.y += this.velocity.y;
    }

    checkForVerticalCollisions() {
        for (let i = 0; i < this.collisionBlocks.length; i++) {
            const collisionBlock = this.collisionBlocks[i];

            //if a collision exists
            if (
                this.hitbox.position.x <= collisionBlock.position.x + collisionBlock.width &&
                this.hitbox.position.x + this.hitbox.width >= collisionBlock.position.x &&
                this.hitbox.position.y + this.hitbox.height >= collisionBlock.position.y &&
                this.hitbox.position.y <= collisionBlock.position.y + collisionBlock.height
            ) {
                //collision on y axis going to the top
                if (this.velocity.y < 0) {
                    this.velocity.y = 0;
                    const offset = this.hitbox.position.y - this.position.y;
                    this.position.y = collisionBlock.position.y + collisionBlock.height - offset + 0.01;
                    break;
                }
                if (this.velocity.y > 0) {
                    if (this.jump) this.velocity.y = -7;
                    else this.velocity.y = 0;
                    const offset = this.hitbox.position.y - this.position.y + this.hitbox.height;
                    this.position.y = collisionBlock.position.y - offset - 0.01;
                    break;
                }
            }
        }
    }

    checkForDmg() {
        //if a collision exists
        if (
            keys.j.pressed &&
            this.hitbox.position.x <= player.position.x + player.width &&
            this.hitbox.position.x + this.hitbox.width >= player.position.x &&
            this.hitbox.position.y + this.hitbox.height >= player.position.y &&
            this.hitbox.position.y <= player.position.y + player.height
        ) {
            if (player.lastDirection === 'right') {
                this.switchSprite('hitLeft');
                this.velocity.x = 8;
                gsap.to(this.velocity, { x: 0 });
                setTimeout(() => {
                    this.velocity.x = -2;
                    this.imgOffset = 20;
                    this.hitCount--;
                    this.switchSprite('runLeft');
                }, 550);
            }
            else {
                this.switchSprite('hitRight');
                this.velocity.x = -8;
                gsap.to(this.velocity, { x: 0 });
                setTimeout(() => {
                    this.velocity.x = 2;
                    this.imgOffset = 0;
                    this.hitCount--;
                    this.switchSprite('runRight');
                }, 550);
            }
        }
    }

    checkForAtk() {
        //if a collision exists
        if (
            this.hitbox.position.x <= player.hitbox.position.x + player.hitbox.width &&
            this.hitbox.position.x + this.hitbox.width >= player.hitbox.position.x &&
            this.hitbox.position.y + this.hitbox.height >= player.hitbox.position.y &&
            this.hitbox.position.y <= player.hitbox.position.y + player.hitbox.height
        ) {
            if (this.velocity.x < 0) {
                gsap.to(player.position, { x: player.position.x - 100 });
                setTimeout(() => {
                    clearInterval(animate);
                    player.switchSprite('hitRight');
                    this.switchSprite('attackLeft');
                    Dead();
                }, 100);
            }
            if (this.velocity.x > 0) {
                gsap.to(player.position, { x: player.position.x + 100 });
                setTimeout(() => {
                    clearInterval(animate);
                    player.switchSprite('hitLeft');
                    this.switchSprite('attackRight');
                    Dead();
                }, 100);
            }
        }
    }
}