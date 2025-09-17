const canvas = document.querySelector('canvas');
const c = canvas.getContext('2d');

canvas.width = 64 * 16;// 1024
canvas.height = 64 * 9;// 576

let parsedCollisions
let collisionBlocks
let background
let doors
let die
let count = 0;
let hcount = 0;
let page = 1;

const keys = {
    w: {
        pressed: false,
    },
    a: {
        pressed: false,
    },
    d: {
        pressed: false,
    },
    j: {
        pressed: false,
    },
}

const overlay = {
    opacity: 0,
}

levels[level].init();
Animate();


function Start() {
    ClearAllIntervals();
    $('#menu').css('display', 'none');
    $('.homebtn').css('display', 'block');
    level = 1;
    levels[level].init();
    player.preventInput = false;
    Animate();
}

function Ctrl() {
    ClearAllIntervals();
    $('#menu').css('display', 'none');
    $('#readme').css('display', 'block');
    $('.homebtn').css('display', 'block');
    $('#description').html(manual[page]);
    $('#pages').html('Page ' + page + '/' + manual.length);
    level = 8;
    levels[level].init();
    Animate();
}

function Next() {
    $('.left').css('display', 'block');
    page++;
    $('#description').html(manual[page]);
    $('#pages').html('Page ' + page + '/' + manual.length);
    if (page === manual.length) {
        $('.right').css('display', 'none');
    }
}

function Prev() {
    $('.right').css('display', 'block');
    page--;
    $('#description').html(manual[page]);
    $('#pages').html('Page ' + page + '/' + manual.length);
    if (page === 1) {
        $('.left').css('display', 'none');
    }
}

function Home() {
    ClearAllIntervals();
    $('#menu').css('display', 'block');
    $('#readme').css('display', 'none');
    $('.homebtn').css('display', 'none');
    count = 0;
    level = 7;
    levels[level].init();
    Animate();
}

function ClearAllIntervals() {
    for (var i = 1; i < 99999; i++)
        window.clearInterval(i);
}

function Animate() {
    animate = setInterval(() => {
        $('#hscore').text('High Score: ' + hcount);
        $('#score').text('Current Score: ' + count);
        if (count > hcount) hcount = count;

        background.draw();
        collisionBlocks.forEach((collisionBlock) => { collisionBlock.draw() });
        doors.forEach((door) => { door.draw() });

        player.handleInput(keys);
        player.draw();
        player.update();

        if (enemy.hitCount > 0) {
            enemy.draw();
            enemy.update();
        }

        c.save();
        c.globalAlpha = overlay.opacity;
        c.fillStyle = 'black';
        c.fillRect(0, 0, canvas.width, canvas.height);
        c.restore();
    }, 10);
}

function Dead() {
    die = new Sprite({
        position: {
            x: player.position.x,
            y: player.position.y - 100,
        },
        imageSrc: './img/king/dead.png',
        frameRate: 3,
        frameBuffer: 20,
        loop: false,
    })
    dead = setInterval(() => {
        c.fillStyle = 'black';
        c.fillRect(0, 0, canvas.width, canvas.height);
        player.draw();
        enemy.draw();
        die.draw();
    }, 10);
}



