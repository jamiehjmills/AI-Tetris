let pieces
let value = 0

function setup() {

    let w = 800
    let h = 800

    let rect_x = w/4
    let rect_y = h/4
    let rect_size = 400
    createCanvas(w, h)
    background(300)

    rect(rect_x,rect_y,rect_size)

    // draw grids
    for (let i = 1; i < 5; i++) {
        // vertical
        line(rect_x+(i*100), rect_y, rect_x+(i*100), rect_y+rect_size)

        // horizontal
        line(rect_x, rect_y+(i*100), rect_x+rect_size, rect_y+(i*100))
    }

    pieces = []
    poss = []

    poss.push([[200,200],[200,300],[300,300],[400,300]])
    poss.push([[200,200],[300,200],[200,300],[200,400]])
    poss.push([[200,200],[300,200],[400,200],[400,300]])
    poss.push([[300,200],[300,300],[300,400],[200,400]])

    for (let i = 0; i < poss.length; i++) {
        pieces.push(new Piece(poss[i], 100))
    }
}

function draw() {

    // TODO: set for 4 objects in poss array
    if (value === 255) {
        pieces[1].draw('white')
        pieces[0].draw('black')
    } else if (value === 0) {
        pieces[0].draw('white')
        pieces[1].draw('black')
    }

}


var createBreak = function(x,y) {
    fill('black')
    rect(x,y,100,100)
}

function keyPressed() {
  if (key === 'A' || key === 'a') {
    value = 255;
  } else if (key === 'f') {
    value = 0;
  }
}