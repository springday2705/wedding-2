W.fill();
W.$('#album')?.append(...W.images.gallery.map((_, i) => W.photo(i)));
W.reveal();
// 빈 종이에 글씨를 다 쓰면(1.7초) 종이가 걷히고 사진이 나온다. 글꼴이 와야 쓰기 시작한다
W.openWhen(async (pause) => {
  await Promise.race([document.fonts.load("90px 'Mrs Saint Delafield'", 'We’re').catch(() => {}), pause(2000)]);
  document.documentElement.classList.add('ink');
  W.drive(document.documentElement);
  await pause(2050);
}, W.$('#sheet'));
