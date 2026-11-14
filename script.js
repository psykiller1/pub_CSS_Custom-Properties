const themeButton = document.querySelector('.theme-toggle'),
  themeIcon = themeButton.querySelector('.theme-toggle__icon'),
  themeLabel = themeButton.querySelector('.theme-toggle__label');

// 요소가 모두 있을 때만 이벤트를 연결해, 일부 요소가 없는 페이지에서도 오류를 방지.
if (themeButton && themeLabel && themeIcon) {
  themeButton.addEventListener('click', () => {

    /*
            < document.documentElement >

    - document.documentElement 는 HTML 문서의 최상위 요소인 <html> 요소를 직접 가리킴.
    */
    const isDark = document.documentElement.dataset.theme === 'dark';

    // 현재 테마가 dark 면 light 로, dark 면 light로 전환.
    document.documentElement.dataset.theme = isDark ? 'light' : 'dark';
    themeLabel.textContent = isDark ? '다크 테마 켜기' : '라이트 테마 켜기';
    themeIcon.textContent = isDark ? '☾' : '☀';
  });
}