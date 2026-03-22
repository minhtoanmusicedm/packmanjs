const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

const pacmanFrame = document.getElementById('animations');
const ghostSprites = document.getElementById('ghosts');

let createRect = (x, y, width, height, color) => {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, width, height);
}

let BlockSize = 20;
let wallColor = 'blue';
let wallSpace = BlockSize / 1.5;    //khoi trong cua tuong, khoang cach giua cac khoi dac
let wallOffset = (BlockSize - wallSpace) / 2;   //duong line giua cac khoi dac, khoang cach tu khoi dac den khoi trong
let wallInnerColor = 'black';

const DIRECTION_RIGHT = 4;
const DIRECTION_UP = 3;
const DIRECTION_LEFT = 2;
const DIRECTION_DOWN = 1;


let map = [
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
    [1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 1],
    [1, 2, 1, 1, 1, 2, 1, 1, 1, 2, 1, 2, 1, 1, 1, 2, 1, 1, 1, 2, 1],
    [1, 2, 1, 1, 1, 2, 1, 1, 1, 2, 1, 2, 1, 1, 1, 2, 1, 1, 1, 2, 1],
    [1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 1],
    [1, 2, 1, 1, 1, 2, 1, 2, 1, 1, 1, 1, 1, 2, 1, 2, 1, 1, 1, 2, 1],
    [1, 2, 2, 2, 2, 2, 1, 2, 2, 2, 1, 2, 2, 2, 1, 2, 2, 2, 2, 2, 1],
    [1, 1, 1, 1, 1, 2, 1, 1, 1, 2, 1, 2, 1, 1, 1, 2, 1, 1, 1, 1, 1],
    [0, 0, 0, 0, 1, 2, 1, 2, 2, 2, 2, 2, 2, 2, 1, 2, 1, 0, 0, 0, 0],
    [1, 1, 1, 1, 1, 2, 1, 2, 1, 1, 2, 1, 1, 2, 1, 2, 1, 1, 1, 1, 1],
    [2, 2, 2, 2, 2, 2, 2, 2, 1, 2, 2, 2, 1, 2, 2, 2, 2, 2, 2, 2, 2],
    [1, 1, 1, 1, 1, 2, 1, 2, 1, 2, 2, 2, 1, 2, 1, 2, 1, 1, 1, 1, 1],
    [0, 0, 0, 0, 1, 2, 1, 2, 1, 1, 1, 1, 1, 2, 1, 2, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 1, 2, 1, 2, 2, 2, 2, 2, 2, 2, 1, 2, 1, 0, 0, 0, 0],
    [1, 1, 1, 1, 1, 2, 2, 2, 1, 1, 1, 1, 1, 2, 2, 2, 1, 1, 1, 1, 1],
    [1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 1],
    [1, 2, 1, 1, 1, 2, 1, 1, 1, 2, 1, 2, 1, 1, 1, 2, 1, 1, 1, 2, 1],
    [1, 2, 2, 2, 1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 1, 2, 2, 2, 1],
    [1, 1, 2, 2, 1, 2, 1, 2, 1, 1, 1, 1, 1, 2, 1, 2, 1, 2, 2, 1, 1],
    [1, 2, 2, 2, 2, 2, 1, 2, 2, 2, 1, 2, 2, 2, 1, 2, 2, 2, 2, 2, 1],
    [1, 2, 1, 1, 1, 1, 1, 1, 1, 2, 1, 2, 1, 1, 1, 1, 1, 1, 1, 2, 1],
    [1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 1],
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
];
let gameLoop = () => {
    update();
    drawMap();
}

let update = () => {
    // Update game state (e.g., move Pacman, check collisions)
}

let drawMap = () => {
    createRect(0, 0, canvas.width, canvas.height, 'black'); // Clear the canvas
    drawWalls();
}

let gameInterval = setInterval(gameLoop, 1000 / 60); // 60 FPS

let drawWalls = () => {
    for (let row = 0; row < map.length; row++) {
        for (let col = 0; col < map[row].length; col++) {
            if (map[row][col] === 1) {      //ve khoi dac
                createRect(col * BlockSize, row * BlockSize, BlockSize, BlockSize, wallColor);
                if (col > 0 && map[row][col - 1] === 1) {   //ve khoi trong va duong line tren, phai, duoi
                    createRect(col * BlockSize, row * BlockSize + wallOffset, wallSpace + wallOffset, wallSpace, wallInnerColor);
                }
                if (col < map[row].length - 1 && map[row][col + 1] === 1) {   //xoa duong line doc cua khoi trong
                    createRect(col * BlockSize + wallOffset, row * BlockSize + wallOffset, wallSpace + wallOffset, wallSpace, wallInnerColor);
                }
                if (row > 0 && map[row - 1][col] === 1) {   //xoa duong line ngang cua khoi trong
                    createRect(col * BlockSize + wallOffset, row * BlockSize, wallSpace, wallSpace + wallOffset, wallInnerColor);
                }
                if (row < map.length - 1 && map[row + 1][col] === 1) {   //xoa duong line ngang cua khoi trong
                    createRect(col * BlockSize + wallOffset, row * BlockSize + wallOffset, wallSpace, wallSpace + wallOffset, wallInnerColor);
                }
            }
        }
    }
}