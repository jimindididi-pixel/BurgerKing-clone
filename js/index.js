const bigSwiper = new Swiper('.bigpho', {
    loop: true,
    autoplay: {
        delay: 3000,
        disableOnInteraction: false
    },
    pagination: {
        el: '.bigpho .swiper-pagination',
        clickable: true
    }
});

const pauseBtn = document.querySelector('.bigpho .pause-btn');

pauseBtn.addEventListener('click', function () {
    if (bigSwiper.autoplay.running) {
        bigSwiper.autoplay.stop();
        pauseBtn.textContent = '▶';
    } else {
        bigSwiper.autoplay.start();
        pauseBtn.textContent = '❚❚';
    }
});

const whySwiper = new Swiper('.why-swiper', {
	loop: true,
	autoplay: {
		delay: 3000,                  // 3초마다 넘어감
		disableOnInteraction: false,  // 클릭해도 자동재생 유지
	},
	pagination: {
		el: '.why-swiper .swiper-pagination',
		clickable: true,              // 점 눌러서 이동
	},
});

// 1. 버튼과 푸터 찾기
const topBtn = document.querySelector('.top-btn');
const footer = document.querySelector('.foot-layout');


// 2. 스크롤할 때마다 실행
window.addEventListener('scroll', function () {

	// (1) 300px 넘게 내려가면 보이기
	if (window.scrollY > 300) {
		topBtn.classList.add('show');
	} else {
		topBtn.classList.remove('show');
	}

	// (2) 푸터가 화면에 얼마나 올라왔는지 계산
	const footerTop = footer.getBoundingClientRect().top;   // 화면 맨 위에서 푸터 윗부분까지의 거리
	const overlap = window.innerHeight - footerTop;         // 화면 높이 - 그 거리 = 푸터가 화면에 보이는 높이

	if (overlap > 0) {                                    // 푸터가 화면에 보이기 시작하면
		topBtn.style.bottom = (overlap + 30) + 'px';          // 보이는 푸터 높이만큼 버튼을 위로 올림 (+30px 여유)
	} else {                                              // 푸터가 안 보이면
		topBtn.style.bottom = '30px';                         // 원래 자리
	}

});


// 3. 클릭하면 맨 위로
topBtn.addEventListener('click', function () {
	window.scrollTo({ top: 0, behavior: 'smooth' });
});