let fonte;
let points1 = []; let points2 = []; let points3 = [];
let r = 1; let angle = 0; 
let st = 0.2;

function preload() {
  fonte = loadFont("BowlbyOne-Regular.ttf");
}

function setup() {
  createCanvas(400, 400);
  angleMode(DEGREES);
}

function draw() {
  background(0);
  
  r = map(mouseX,0,width,1,20);
  st = map(mouseY,0,height,0,2);
  
  points1 = fonte.textToPoints("BA", 120, 100,90, {
                              sampleFactor:0.2,
                              simplifyThreshold: st
                              });
  points2 = fonte.textToPoints("NA", 120, 220,90, {
                              sampleFactor:0.2,
                              simplifyThreshold: st
                              });
  points3 = fonte.textToPoints("NA", 120, 340,90, {
                              sampleFactor:0.2,
                              simplifyThreshold: st
                              });
  for (let i=0; i<points1.length; i++){
    fill(255,200,0)
    square(points1[i].x,points1[i].y+r*sin(angle + i*10),3);
  }
  for (let i=0; i<points2.length; i++){
    fill(255,200,0)
    square(points2[i].x,points2[i].y+r*sin(angle + i*10),3);
  }
  for (let i=0; i<points3.length; i++){
    fill(255,200,0)
    square(points3[i].x,points3[i].y+r*sin(angle + i*10),3);
  }
  angle += 4; 
}