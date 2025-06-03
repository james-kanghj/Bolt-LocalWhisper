// createIcons.js - 프로젝트 루트에 생성

const fs = require('fs');
const path = require('path');

// SVG 아이콘 생성
const svgIcon = `
<svg width="512" height="512" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
  <rect width="512" height="512" fill="#3B82F6" rx="64"/>
  <text x="256" y="320" font-family="Arial, sans-serif" font-size="200" font-weight="bold" text-anchor="middle" fill="white">LW</text>
</svg>
`;

// public 폴더가 없으면 생성
if (!fs.existsSync('public')) {
  fs.mkdirSync('public');
}

// SVG 파일 저장
fs.writeFileSync('public/icon.svg', svgIcon);

console.log('✅ SVG 아이콘 생성 완료!');
console.log('PNG 변환은 온라인 변환기를 사용하거나 다음 명령어를 사용하세요:');
console.log('npx svgexport public/icon.svg public/icon-192.png 192:192');
console.log('npx svgexport public/icon.svg public/icon-512.png 512:512');