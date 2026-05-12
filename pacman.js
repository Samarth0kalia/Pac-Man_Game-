//now board 
let board;
const rowsCount = 21;
const columnCount =19;
const tileSize=32;//its total size of single box or grid 
const boardWidth=columnCount*tileSize;//19*32=608px
const boardheight=rowsCount*tileSize;//21*32=672px
let context;

//for images get in variables 
let blueGhostImage;
let orangeGhostImage;
let pinkGhostImage;
let redGhostImage;
let packmanUpImage;
let packmanDownImage;
let packmanLeftImage;
let packmanRightImages;
let WallImage;

//set is used to add or remove its just like an array but we can add and remove in it which is not possible in the array 
const walls = new Set();
const foods=new Set();
const ghosts =new Set();
let pacman;


const directions =['U','D','L','R'];//up down left right
let score=0;
let lives= 3;
let gameOver=false;


//when load 
window.onload=function(){
    board =document.getElementById("board");
    board.height=boardheight;
    board.width=boardWidth;
    context=board.getContext("2d"); //this is for deawing on the board , drawing tool for 2d 
    
    loadImages();//below images load krvane k liye 
    loadmap();
    // console.log(walls.size);
    // console.log(foods.size);
    // console.log(ghosts.size);
    for(let ghost of ghosts.values()){
       const  newDirection=directions[Math.floor(Math.random()*4)];//0-3.999...*4
       // 4 is size of direction arrays
       ghost.updateDirection(newDirection);
    }
    update();
    document.addEventListener("keyup",movePacman);


}

//X = wall, O = skip, P = pac man, ' ' = food
//Ghosts: b = blue, o = orange, p = pink, r = red

//this map is not possible to write so i just copied it -its just the layout of whole game 
const tileMap = [
    "XXXXXXXXXXXXXXXXXXX",
    "X        X        X",
    "X XX XXX X XXX XX X",
    "X                 X",
    "X XX X XXXXX X XX X",
    "X    X       X    X",
    "XXXX XXXX XXXX XXxX",
    "OOOX X       X XOOO",
    "XXXX X XXrXX X XXXX",
    "O       bpo       O",
    "XXXX X XXXXX X XXXX",
    "OOOX X       X XOOO",
    "XXXX X XXXXX X XXXX",
    "X        X        X",
    "X XX XXX X XXX XX X",
    "X  X     P     X  X",
    "XX X X XXXXX X X XX",
    "X    X   X   X    X",
    "X XXXXXX X XXXXXX X",
    "X                 X",
    "XXXXXXXXXXXXXXXXXXX" 
];


//for load images i am creating a function and add their source with link in directory 

//ghost images
function loadImages(){
WallImage=new Image();
WallImage.src="./wall.png";
blueGhostImage= new Image();
blueGhostImage.src="./scaredGhost.png";
redGhostImage=new Image();
redGhostImage.src="./redGhost.png";
orangeGhostImage=new Image();
orangeGhostImage.src="./orangeGhost.png";
///packman images
packmanUpImage=new Image();
packmanUpImage.src="./pacmanUp.png";
packmanDownImage=new Image();
packmanDownImage.src="./pacmanDown.png";
packmanLeftImage=new Image();
packmanLeftImage.src="./pacmanLeft.png";
packmanRightImages=new Image();
packmanRightImages.src="./pacmanRight.png";
pinkGhostImage = new Image();
pinkGhostImage.src = "./pinkGhost.png";

}




//this iss used to reseting the game its load map 
function loadmap(){
    walls.clear();
    foods.clear();
    ghosts.clear();

    //
    for(let r=0;r<rowsCount;r++){//ye loop one by one
        for(let c=0;c<columnCount;c++){
            const row=tileMap[r];//rows check kr rha h 
            const tileMapChar = row[c];//  ye data nikal rha h eek ek kar ke 

            //for x and y position
            const x=c*tileSize;//we need in px
            const y=r*tileSize;

            //now check 
            //this is for wall 
            if(tileMapChar== 'X'){
                const wall =new Block(WallImage, x, y, tileSize , tileSize);
                walls.add(wall)

            }

            //for blue ghost 
            else if (tileMapChar == 'b') { //blue ghost
                const ghost = new Block(blueGhostImage, x, y, tileSize, tileSize);
                ghosts.add(ghost);
            }

            //for orange ghost 
            else if (tileMapChar == 'o') { //orange ghost
                const ghost = new Block(orangeGhostImage, x, y, tileSize, tileSize);
                ghosts.add(ghost);
            }
            //for red
             else if (tileMapChar == 'r') { //red ghost
                const ghost = new Block(redGhostImage, x, y, tileSize, tileSize);
                ghosts.add(ghost);
            }
            //for pink ghost
            else if (tileMapChar == 'p') { //pink ghost
                const ghost = new Block(pinkGhostImage, x, y, tileSize, tileSize);
                ghosts.add(ghost);
            }
            //for packman
             else if (tileMapChar == 'P') { 
                pacman = new Block(packmanRightImages, x, y, tileSize, tileSize);
            }
            //for food 
             else if (tileMapChar == ' ') { 
                const food = new Block(null, x+14, y+14, tileSize+4, tileSize+4 );
                foods.add(food);
            }
        }
    }
}

//for upward movement we goes -y at 0 axis and down at 20 we goes +y ,for left -x and for right +x --we need a velocity -chnge pos over time

function update(){
    if(gameOver){
        return;

    }
    move();
    draw();
    setTimeout(update,50);//we need 20fps for game 1sec->1000ms/20fps=50ms
    //setinterval-fixed time function(update,50) once its cause frame overlapping ,
    //  settimout -delay function(update,50) evee=y 50ms its safe from overlapping frames , reqanimationframw-for smmoth animation
}
function draw(){
    context.clearRect(0,0,board.width,board.height);

    context.drawImage(pacman.image,pacman.x,pacman.y,pacman.width,pacman.height);
     for (let ghost of ghosts.values()) {
        context.drawImage(ghost.image, ghost.x, ghost.y, ghost.width, ghost.height);
    }
    for(let wall of walls.values()){
        context.drawImage(wall.image,wall.x,wall.y,wall.width,wall.height);
    }
    context.fillStyle="white";
    for(let food of foods.values()){
        context.fillRect(food.x,food.y,4,4);
    }
    //score
    context.fillStyle="White";
    context.font="12px sans-serif";
    if(gameOver){
        context.fillText("Game Over: "+ String(score),tileSize/2,tileSize/2);
    }else{
        context.fillText("x"+String(lives)+" "+String(score),tileSize/2,tileSize/2);
    }

}
//update direction at x and y
function move(){

    pacman.x+= pacman.velocityX;
    pacman.y+=pacman.velocityY;

    //check for wall collision 
    for(let wall of walls.values()){
        if(collision(pacman,wall)){
            pacman.x-=pacman.velocityX;
            pacman.y-=pacman.velocityY;
            break; 
        }
    }
   
//resolve the 9th row stuck
   
    for(let ghost of ghosts.values()){
         //colssion with the ghost -->
         if(collision(ghost,pacman)){
            lives-=1;
            resetPositions();
         }
         if(lives==0){
            gameOver=true;
            return;
         }

         if(ghost.y==tileSize*9 && ghost.direction!='U' &&ghost.direction!="D"){
        ghost.updateDirection('U');
    }
    ghost.x+= ghost.velocityX;
    ghost.y+=ghost.velocityY;
    for(let wall of walls.values()){
        if(collision(ghost,wall)|| ghost.x<=0||ghost.x +ghost.width>=boardWidth){
            ghost.x-=ghost.velocityX;
            ghost.y-=ghost.velocityY;
            const newDirection =directions[Math.floor(Math.random()*4)];
            ghost.updateDirection(newDirection);
        }
    }
    }
    //check for food collision
    let foodEaten=null;
    for (let food of foods.values()){
        if(collision(pacman,food)){
            foodEaten=food;
            score+=10;
            break;
    }
    }
    foods.delete(foodEaten);

    //next level
    if(foods.size==0){
        loadmap();
        resetPositions();
    }
}

function movePacman(e){
    if(gameOver){
        loadmap();
        resetPositions();
        lives=3;
        score=0;
        gameOver=false;
        update();
        return;

    }
    if(e.code  =="ArrowUp" || e.code =="KeyW"){
        pacman.updateDirection('U');
    }
    else if(e.code  =="ArrowDown" || e.code =="KeyS"){
        pacman.updateDirection('D');
    }
    else if(e.code  =="ArrowLeft" || e.code =="KeyA"){
        pacman.updateDirection('L');
    }
    else if(e.code  =="ArrowRight" || e.code =="KeyD"){
        pacman.updateDirection('R');
    }

    //update the pacmanface 
    if(pacman.direction =='U'){
        pacman.image=packmanUpImage;
    }
    else if(pacman.direction =='D'){
        pacman.image=packmanDownImage;
    }
    else if(pacman.direction =='L'){
        pacman.image=packmanLeftImage;
    }
    else if(pacman.direction =='R'){
        pacman.image=packmanRightImages;
    }

}
//for the collision we have to findout formula to decet the intersection  b/w the rectangle 
function collision(a,b){
    //formula -->
    return a.x<b.x+b.width &&
           a.x+a.width >b.x &&
           a.y <b.y+b.height &&
           a.y+a.height>b.y;
    
}
//for reset
function resetPositions(){
    pacman.reset();
    pacman.velocityX=0;
    pacman.velocityY=0;
    for(let ghost of ghosts.values()){
        ghost.reset();
        const newDirections=directions[Math.floor(Math.random()*4)];
        ghost.updateDirection(newDirections);
    }
}



class Block{//constructor-ye tb auto chlta hai tb koi new object bnta hai 
    constructor(image, x, y, width, height){
    this.image=image;
    this.x=x;
    this.y=y;
    this.width=width;
    this.height=height;

    //these 2 is for beacause of changing pos of pacman and ghost these help to saving the starting poition of pacman and ghost 
    this.startX=x;
    this.startY=y;

    this.direction='R';
    this.velocityX=0;
    this.velocityY=0;


    }
    updateDirection(direction){
        const prevDirection=this.direction;//to save the perivous direction ;
        this.direction=direction;
        this.updatevelocity();
        this.x+=this.velocityX;
        this.y+=this.velocityY;

        for(let wall of walls.values()){
            if(collision(this,wall)){
                this.x-=this.velocityX;
                this.y-=this.velocityY;
                this.direction=prevDirection;
                this.updatevelocity();//update velocity after update the pervious direction 
                return ;
            }
        }

    }
    updatevelocity(){
        if(this.direction=='U'){
            this.velocityX=0;
            this.velocityY=-tileSize/4;
        }
        else  if(this.direction=='D'){
            this.velocityX=0;
            this.velocityY=tileSize/4;
        }
        
        else if(this.direction=='L'){
            this.velocityX=-tileSize/4;
            this.velocityY=0;
        }
         else if(this.direction=='R'){
        this.velocityX=tileSize/4;
        this.velocityY=0;
        }
    }
    reset(){
        this.x=this.startX;
        this.y=this.startY;
    }
}




























