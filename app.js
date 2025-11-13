//alert('테스트')
//태그 선택
const img1 = document.querySelector(".img1");
const img2 = document.querySelector(".img2");
const h1 = document.querySelector("h1");

// 랜덤숫자 1-6 만들기
const random1 = parseInt(Math.random() * 6) + 1;
const random2 = parseInt(Math.random() * 6) + 1;
console.log(random1);
img1.setAttribute("src", "images/dice" + random1 + ".png");
img2.setAttribute("src", "images/dice" + random2 + ".png");

if (random1 > random2) {
  h1.textContent = "Player1 Win!🎁";
} else if (random1 < random2) {
  h1.textContent = "Player2 Win!💥";
} else {
  h1.textContent = "🎲🎰🎖🎮🏆draw!";
}
