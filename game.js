const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

// estado do jogo
let gameState = "start"; // start | playing | gameover | win

// jogador
let player = {
x:50,
y:50,
size:30,
speed:5
};

// moeda
let coin = {
x:Math.random()*570,
y:Math.random()*370,
size:20
};

// inimigo
let enemy = {
x:300,
y:200,
size:30,
speed:2
};

let score = 0;
let lives = 3;

// recorde
let highScore = localStorage.getItem("recorde") || 0;

let keys = {};

// estrelas
let stars = [];

for(let i=0;i<80;i++){

stars.push({
x:Math.random()*600,
y:Math.random()*400,
size:Math.random()*2,
speed:Math.random()*1
});

}

// teclado
document.addEventListener("keydown",(e)=>{

keys[e.key] = true;

if(e.key === "Enter" && gameState === "start"){
startGame();
}

if(e.key === "Enter" && (gameState === "gameover" || gameState === "win")){
startGame();
}

});

document.addEventListener("keyup",(e)=>{
keys[e.key] = false;
});

// iniciar jogo
function startGame(){

score = 0;
lives = 3;

player.x = 50;
player.y = 50;

gameState = "playing";

}

// movimento jogador
function movePlayer(){

if(keys["w"]) player.y -= player.speed;
if(keys["s"]) player.y += player.speed;
if(keys["a"]) player.x -= player.speed;
if(keys["d"]) player.x += player.speed;

}

// inimigo segue jogador
function moveEnemy(){

if(enemy.x < player.x) enemy.x += enemy.speed;
if(enemy.x > player.x) enemy.x -= enemy.speed;

if(enemy.y < player.y) enemy.y += enemy.speed;
if(enemy.y > player.y) enemy.y -= enemy.speed;

}

// colisão
function collision(a,b){

return(
a.x < b.x + b.size &&
a.x + a.size > b.x &&
a.y < b.y + b.size &&
a.y + a.size > b.y
);

}

// atualizar estrelas
function updateStars(){

stars.forEach(star=>{

star.y += star.speed;

if(star.y > 400){
star.y = 0;
star.x = Math.random()*600;
}

});

}

// atualizar jogo
function update(){

updateStars();

if(gameState !== "playing") return;

movePlayer();
moveEnemy();

// pegar moeda
if(collision(player,coin)){

score++;

coin.x = Math.random()*570;
coin.y = Math.random()*370;

// condição de vitória
if(score >= 30){
gameState = "win";
}

}

// encostar inimigo
if(collision(player,enemy)){

lives--;

player.x = 50;
player.y = 50;

if(lives <= 0){

gameState = "gameover";

if(score > highScore){
highScore = score;
localStorage.setItem("recorde", highScore);
}

}

}

}

// desenhar estrelas
function drawStars(){

ctx.fillStyle="white";

stars.forEach(star=>{
ctx.fillRect(star.x,star.y,star.size,star.size);
});

}

// desenhar vidas
function drawLives(){

for(let i=0;i<lives;i++){

ctx.font="20px Arial";
ctx.fillText("❤️",500 + i*25,30);

}

}

// desenhar jogo
function draw(){

ctx.clearRect(0,0,600,400);

drawStars();

if(gameState === "start"){

ctx.fillStyle="white";
ctx.font="40px Arial";
ctx.fillText("COLETOR DE MOEDAS",120,150);

ctx.font="20px Arial";
ctx.fillText("Pressione ENTER para jogar",180,220);

ctx.fillText("Colete 30 moedas para vencer!",170,260);

return;

}

// jogador
ctx.fillStyle="blue";
ctx.fillRect(player.x,player.y,player.size,player.size);

// moeda
ctx.fillStyle="yellow";
ctx.beginPath();
ctx.arc(coin.x,coin.y,coin.size/2,0,Math.PI*2);
ctx.fill();

// inimigo
ctx.fillStyle="red";
ctx.fillRect(enemy.x,enemy.y,enemy.size,enemy.size);

// pontuação
ctx.fillStyle="white";
ctx.font="20px Arial";
ctx.fillText("Pontos: "+score,10,30);

// vidas
drawLives();

// recorde
ctx.fillText("Recorde: "+highScore,240,30);

// vitória
if(gameState === "win"){

ctx.font="40px Arial";
ctx.fillText("VOCÊ VENCEU!",170,200);

ctx.font="20px Arial";
ctx.fillText("Pressione ENTER para jogar novamente",130,250);

}

// game over
if(gameState === "gameover"){

ctx.font="40px Arial";
ctx.fillText("GAME OVER",190,200);

ctx.font="20px Arial";
ctx.fillText("Pressione ENTER para jogar novamente",130,250);

}

}

// loop
function gameLoop(){

update();
draw();

requestAnimationFrame(gameLoop);

}

gameLoop();