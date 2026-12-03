import { createCanvas } from "canvas";
import { writeFileSync } from "fs";

const canvas = createCanvas(600, 800);
const ctx = canvas.getContext("2d");

ctx.fillStyle = "#ffffff";
ctx.fillRect(0, 0, 600, 800);

ctx.strokeStyle = "#cccccc";
ctx.lineWidth = 1;
ctx.strokeRect(20, 20, 560, 760);

ctx.fillStyle = "#10b981";
ctx.fillRect(20, 20, 560, 60);

ctx.fillStyle = "#ffffff";
ctx.font = "bold 24px sans-serif";
ctx.textAlign = "center";
ctx.fillText("健康コーチングプログラム 申し込み書", 300, 58);

const lines = [
  { y: 130, label: "氏名", value: "田中　美咲" },
  { y: 200, label: "年齢", value: "32歳" },
  { y: 270, label: "身長 / 体重", value: "162cm / 68kg" },
  { y: 340, label: "目標体重", value: "55kg（-13kg）" },
];

ctx.fillStyle = "#374151";
ctx.font = "14px sans-serif";
ctx.textAlign = "left";

lines.forEach(({ y, label, value }) => {
  ctx.fillStyle = "#6b7280";
  ctx.font = "12px sans-serif";
  ctx.fillText(label, 50, y - 15);
  ctx.strokeStyle = "#e5e7eb";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(50, y);
  ctx.lineTo(550, y);
  ctx.stroke();
  ctx.fillStyle = "#111827";
  ctx.font = "16px sans-serif";
  ctx.fillText(value, 50, y - 2 + 20);
});

ctx.fillStyle = "#6b7280";
ctx.font = "12px sans-serif";
ctx.fillText("志望動機", 50, 415);
ctx.strokeStyle = "#e5e7eb";
ctx.strokeRect(50, 425, 500, 120);
ctx.fillStyle = "#111827";
ctx.font = "14px sans-serif";
ctx.fillText("産後の体重がなかなか戻らず、自己流では難しいと感じていました。", 60, 450);
ctx.fillText("子育ての合間でも続けられる習慣づくりをプロのサポートで", 60, 475);
ctx.fillText("実現したいと思い、応募しました。継続する仕組みに共感しています。", 60, 500);

ctx.fillStyle = "#6b7280";
ctx.font = "12px sans-serif";
ctx.fillText("達成後の目標・ライフスタイル", 50, 585);
ctx.strokeStyle = "#e5e7eb";
ctx.strokeRect(50, 595, 500, 80);
ctx.fillStyle = "#111827";
ctx.font = "14px sans-serif";
ctx.fillText("健康的な体型を維持しながら、子供と一緒に活動的に過ごしたい。", 60, 620);
ctx.fillText("趣味のテニスを再開することが最終目標です。", 60, 645);

ctx.fillStyle = "#6b7280";
ctx.font = "12px sans-serif";
ctx.fillText("申込日: 2026年5月10日　　署名: 田中　美咲", 50, 730);

const buf = canvas.toBuffer("image/png");
writeFileSync("public/sample-application.png", buf);
console.log("Generated sample-application.png");
