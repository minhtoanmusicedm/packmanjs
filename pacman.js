class Pacman{
    constructor(x, y, width, height, speed) {
        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height;
        this.speed = speed;
        this.direction = DIRECTION_RIGHT; // Default direction
    }

    moveProcess() {
        this.changeDirection();
        this.moveForward();
        if (this.checkCollision()) {
            this.moveBackward();
        }
        
    }

    eat() {
        // Handle eating logic (e.g., check for dots, update score)
    }

    moveBackward() {
        switch (this.direction) {
            case DIRECTION_RIGHT:
                this.x -= this.speed;
                break;
            case DIRECTION_UP:
                this.y += this.speed;
                break;
            case DIRECTION_LEFT:
                this.x += this.speed;
                break;
            case DIRECTION_DOWN:
                this.y -= this.speed;
                break;
        }
    }

    moveForward() {
        switch (this.direction) {
            case DIRECTION_RIGHT:
                this.x += this.speed;
                break;
            case DIRECTION_UP:
                this.y -= this.speed;
                break;
            case DIRECTION_LEFT:
                this.x -= this.speed;
                break;
            case DIRECTION_DOWN:
                this.y += this.speed;
                break;
        }

    }
    checkCollision() {
        let isCollision = false;
        if(map[this.getMapY()][this.getMapX()] === 1 || map[this.getMapYRightSide()][this.getMapX()] === 1 || map[this.getMapY()][this.getMapXRightSide()] === 1 || map[this.getMapYRightSide()][this.getMapXRightSide()] === 1) {
            isCollision = true;
        }
    }
    changeDirection() {
        // Handle logic for changing direction (e.g., when the player presses a key)
    }
    draw() {
        // Handle drawing logic (e.g., draw Pacman on the canvas)
    }
    changAnimation() {
        // Handle logic for changing animation (e.g., when moving or eating)
    }

    getMapX() {
        return parseInt(this.x / BlockSize);
    }
    getMapY() {
        return parseInt(this.y / BlockSize);
    }
    getMapXRightSide() {
        return parseInt((this.x + 0.9999 * BlockSize) / BlockSize);
    }
    getMapYRightSide() {
        return parseInt((this.y + 0.9999 * BlockSize) / BlockSize);
    }
}