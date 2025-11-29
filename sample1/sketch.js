 function setup() {
  createCanvas(600, 400);
  noLoop();
}

function draw() {
  background(0);

  let t = frameCount * 0.05;  
  let fy = sin(t) * 5;       
  let fx = cos(t) * 3;       

  // 왼쪽 위
  noStroke();
  fill(255);
  ellipse(110-20 + fx, 90 + fy, 95, 95);
  ellipse(170-20 + fx, 90 + fy, 70, 70);

  // 왼쪽 아래
  let t2 = frameCount * 0.03; 
  let fy2 = sin(t2) * 4;
  let fx2 = cos(t2) * 2;
  
  let s = 0.95 + (sin(frameCount * 0.03) + 1) / 2 * 0.10;
  let centerX = 150 - 20 + fx2;
  let centerY = 280 + fy2;
  
  
  push();
  translate(centerX, centerY);
  scale(s);

  ellipse(0,0, 160, 160);
  ellipse(10, -75, 80, 80);
  ellipse(80 + fx2, 10, 100, 100);
  ellipse(-70, 65, 50, 50);

  noFill();
  stroke(255);
  strokeWeight(3);
  arc(0, 0, 180, 180, radians(0), radians(270));
  pop();

  // 오른쪽 위
  let t3 = frameCount * 0.02;
  let fy3 = sin(t3) * 6;
  let fx3 = cos(t3) * 4;
  
  let s2 = 0.95 + (cos(frameCount * 0.03) + 1) / 2 * 0.10;
  let centerX3 = 485 + fx3;
  let centerY3 = 147 + fy3;
  
  push();
  translate(centerX3, centerY3);
  scale(s2);

  noStroke();
  fill(255);
  ellipse(520 - centerX3 + fx3, 130 - centerY3 + fy3, 120, 120);
  ellipse(470 - centerX3 + fx3, 70 - centerY3 + fy3, 90, 90);
  ellipse(450 - centerX3 + fx3, 143 - centerY3 + fy3, 75, 75);
  ellipse(485 - centerX3 + fx3, 205 - centerY3 + fy3, 60, 60);
  ellipse(453 - centerX3 + fx3, 225 - centerY3 + fy3, 40, 40);

  noFill();
  stroke(255);
  strokeWeight(3);
  arc(485 - centerX3 + fx3, 205 - centerY3 + fy3, 80, 80, radians(290), radians(150));
  pop();

  // 중앙 위
  let t4 = frameCount * 0.04;
  let fy4 = sin(t4) * 3;

  noStroke();
  fill(255);
  ellipse(340, 110 + fy4, 90, 90);
  ellipse(320, 170 + fy4, 78, 78);

  ellipse(248, 115 + fy2, 30, 30);


  // 오른쪽 아래
  let t5 = frameCount * 0.02;
  let fy5 = sin(t5) * 3;

  ellipse(510, 300 + fy5, 70, 70);
  ellipse(510, 350 + fy5, 60, 60);
  
  let t6 = frameCount * 0.035
  let fy6 = sin(t6) *3;
  ellipse(370, 300 + fy6, 25, 25);
  ellipse(405, 278 + fy6, 30, 30);
  ellipse(435, 275 + fy6, 45, 45);

  // 중앙 아래
  ellipse(320-20, 310 + fy5, 55, 55);
  
  //주황색 사각형
  let t7= (sin(frameCount * 0.02) + 1) / 2;

  
  let orange1 = lerpColor(color(255, 127, 80), color(255, 192, 76), t7);
  fill(orange1);
  rect(58 + fy6/2*3, 200 + fy6*3, 30, 20);
  rect(509 + fy6/2*3, 178+ fy6*3, 30, 10);
  rect(80 + fy5*3, 345+ fy6*3, 18,18);
  
  //초록색 삼각형
  let green1 = lerpColor(color(57, 255, 57), color(30, 255, 250), t7);
  fill(green1);
  noStroke();
  triangle(80, 240-30 + fx*5, 60, 300-60+ fx*5, 105,300-50+ fx*5);
  triangle(130+ fx3*5, 320-15, 115+ fx3*5, 350-15, 145+ fx3*5, 350-15);
  triangle(375, 230+ fx3*5, 375, 270+ fx3*5, 360, 238+ fx3*5);
  triangle(505-20, 125+ fx*5, 525, 165+ fx*5, 505-20, 165+ fx*5);
  triangle(505, 210+ fx2*5, 520, 255+ fx2*5, 475, 245+ fx2*5);

  //마젠타 사각형
  let magenta1 = lerpColor(color(255, 20, 147), color(250, 80, 170), t7);
  fill(magenta1);
  rect(415+ fy*2, 100+ fx*2, 22, 22);
  rect(272, 308+ fx2*5, 14, 28);
  rect(520+ fx*5, 320, 40, 8);

}

//gif 저장
function keyPressed() {
if (key === 's') {
  saveGif('유은정_p5.js_과제3', 10);
  }
}