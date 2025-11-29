let cheekColor;
let isPink = false;
let isOpenMouth = false;

let sparkleColor1;
let sparkleColor2;
let sparkleColor3;

function setup() {
  createCanvas(600, 400);
  cheekColor = color(255, 218, 185);
  sparkleColor1 = color(255, 0, 255);
  sparkleColor2 = color(255, 182, 193);
  sparkleColor3 = color(255, 250, 205);
}

function draw() {
  background(225);
  noStroke();

  // 뒷머리
  fill(107, 69, 32);
  quad(225, 150, 225, 300, 375, 300, 375, 150);
  ellipse(225, 200, 20, 40);
  ellipse(375, 200, 20, 40);
  ellipse(300, 160, 160, 190);

  // 몸
  noStroke();
  fill(255, 191, 0);
  ellipse(300, 300, 160, 50);
  quad(220, 300, 220, 380, 380, 380, 380, 300);

  // 얼굴, 목
  fill(255, 218, 185);
  ellipse(300, 160, 150, 180);
  circle(225, 170, 50);
  circle(375, 170, 50);
  rect(275, 230, 50, 50);
  circle(300, 280, 50);

  // 코
  fill(251, 206, 177);
  ellipse(300, 190, 15, 10);

  // 볼
  noStroke();
  fill(cheekColor);
  circle(255, 201, 40);
  circle(345, 201, 40);

  // 눈
  fill(255);
  circle(270, 170, 40);
  circle(330, 170, 40);

  fill(0);
  ellipse(327, 175, 30, 30);
  ellipse(273, 175, 30, 30);

  // 눈 반짝이
  fill(sparkleColor1);
  circle(280, 173, 5);
  circle(322, 175, 5);

  fill(sparkleColor2);
  circle(270, 180, 6);
  circle(325, 182, 6);

  fill(sparkleColor3);
  circle(275, 168, 6);
  circle(331, 171, 6);

  // W 키로 반짝이 색 바꾸기
  if (keyIsPressed) {
    if (key === 'w' || key === 'W') {
      const sparkleChoices1 = [
        color(255, 0, 255),
        color(255, 182, 193),
        color(255, 250, 205),
        color(255, 191, 50)
      ];
      sparkleColor1 = random(sparkleChoices1);

      const sparkleChoices2 = [
        color(255, 0, 255),
        color(255, 182, 193),
        color(255, 250, 205),
        color(255, 191, 50)
      ];
      sparkleColor2 = random(sparkleChoices2);

      const sparkleChoices3 = [
        color(255, 0, 255),
        color(255, 182, 193),
        color(255, 250, 205),
        color(255, 191, 50)
      ];
      sparkleColor3 = random(sparkleChoices3);
    }
  }

  // 앞머리
  fill(107, 69, 32);
  beginShape();
  vertex(230, 150);
  bezierVertex(240, 140, 260, 110, 280, 95);
  bezierVertex(290, 85, 310, 85, 320, 95);
  bezierVertex(340, 110, 360, 140, 370, 150);
  bezierVertex(365, 160, 355, 165, 345, 160);
  bezierVertex(330, 145, 315, 120, 300, 110);
  bezierVertex(245, 165, 235, 160, 230, 150);
  endShape(CLOSE);

  circle(240, 141, 30);
  circle(358, 143, 40);
  arc(280, 130, 120, 80, radians(150), radians(300));
  arc(320, 120, 120, 80, radians(210), radians(45));
  arc(295, 100, 110, 80, radians(170), radians(45));

  // 눈썹
  noFill();
  stroke(107, 69, 32);
  strokeWeight(3);
  arc(268, 150, 40, 20, radians(200), radians(340));
  arc(332, 150, 40, 20, radians(200), radians(340));

  // 입
  if (isOpenMouth) {
    // 입 활짝
    noStroke();
    fill(255, 80, 80);
    ellipse(300, 214, 60, 20);
  } else {
    // 웃는 입
    noFill();
    stroke(255, 80, 80);
    strokeWeight(3);
    arc(300, 200, 60, 40, radians(30), radians(150));
  }

  // 별 (마우스 따라다님)
  fill(255, 215, 0);
  noStroke();
  beginShape();
  vertex(mouseX, mouseY - 30);
  vertex(mouseX + 10, mouseY);
  vertex(mouseX + 40, mouseY + 5);
  vertex(mouseX + 15, mouseY + 25);
  vertex(mouseX + 25, mouseY + 55);
  vertex(mouseX, mouseY + 35);
  vertex(mouseX - 25, mouseY + 55);
  vertex(mouseX - 15, mouseY + 25);
  vertex(mouseX - 40, mouseY + 5);
  vertex(mouseX - 10, mouseY);
  endShape(CLOSE);
}

function keyPressed() {
  if (key === 'q' || key === 'Q') {
    // 볼 발그레
    isPink = !isPink;
    if (isPink) {
      cheekColor = color(255, 200, 180);
    } else {
      cheekColor = color(255, 218, 185);
    }
  } else if (key === 'e' || key === 'E') {
    // 입 모양 바꾸기
    isOpenMouth = !isOpenMouth;
  } else if (key === 's' || key === 'S') {
    // saveGif 함수가 없으면 에러 안 나게 방어
    if (typeof saveGif === "function") {
      saveGif('p5_project3', 10);
    } else {
      saveCanvas('p5_project3', 'png');
    }
  }
}
