class Piece {
    constructor(pos, size) {
        this.pos = pos,
        this.size = size
        //this.colour = colour
    }

    createBreak(x,y,colour) {
        fill(colour)
        rect(x,y,this.size,this.size)
    }

    draw(colour) {
        for (let i = 0; i < this.pos.length; i++) {
            let x = this.pos[i][0]
            let y = this.pos[i][1]

            this.createBreak(x,y,colour)
        }
    }
}