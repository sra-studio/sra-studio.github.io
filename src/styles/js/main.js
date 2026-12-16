/*
	Spectral by HTML5 UP
	html5up.net | @ajlkn
	Free for personal and commercial use under the CCA 3.0 license (html5up.net/license)
*/

(function($) {

	var	$window = $(window),
		$body = $('body'),
		$wrapper = $('#page-wrapper'),
		$banner = $('#banner'),
		$header = $('#header');

	// Breakpoints.
		breakpoints({
			xlarge:   [ '1281px',  '1680px' ],
			large:    [ '981px',   '1280px' ],
			medium:   [ '737px',   '980px'  ],
			small:    [ '481px',   '736px'  ],
			xsmall:   [ null,      '480px'  ]
		});

	// 內容就緒就開始播放開場動畫，不等圖片和廣告載入完（這個檔案在 <body> 最後才載入）
		window.setTimeout(function() {
			$body.removeClass('is-preload');
		}, 100);

	// Mobile?
		if (browser.mobile)
			$body.addClass('is-mobile');
		else {

			breakpoints.on('>medium', function() {
				$body.removeClass('is-mobile');
			});

			breakpoints.on('<=medium', function() {
				$body.addClass('is-mobile');
			});

		}

	// Scrolly.
		$('.scrolly')
			.scrolly({
				speed: 1500,
				offset: $header.outerHeight()
			});

	// Back to top.
		var $backToTop = $('#backToTop');
		var updateBackToTopVisibility = function() {
			$backToTop.toggleClass('is-visible', $window.scrollTop() > 300);
		};

		$window.on('scroll', updateBackToTopVisibility);
		updateBackToTopVisibility();

		$backToTop.on('click', function() {
			window.scrollTo({
				top: 0,
				behavior: 'smooth'
			});
		});

	// Menu.
		$('#menu')
			.append('<a href="#menu" class="close" aria-label="關閉選單"></a>')
			.appendTo($body)
			.panel({
				delay: 500,
				hideOnClick: true,
				hideOnSwipe: true,
				resetScroll: true,
				resetForms: true,
				side: 'right',
				target: $body,
				visibleClass: 'is-menu-visible'
			});

	// 選單的鍵盤操作：打開時焦點移進選單，關閉後回到 Menu 按鈕；
	// 看不到的那一邊（關著的選單，或選單後面的頁面）設成 inert，Tab 不會跑進去。
		var menu = document.getElementById('menu'),
			menuToggle = document.querySelector('.menuToggle'),
			behindMenu = [$wrapper[0], $backToTop[0]],
			menuWasOpen = false;

		var syncMenu = function() {
			var isOpen = $body.hasClass('is-menu-visible');
			if (isOpen === menuWasOpen) return;
			menuWasOpen = isOpen;

			menu.inert = !isOpen;
			behindMenu.forEach(function(el) { el.inert = isOpen; });
			menuToggle.setAttribute('aria-expanded', String(isOpen));
			(isOpen ? menu : menuToggle).focus({ preventScroll: true });
		};

		menu.tabIndex = -1;
		menu.inert = true;
		menu.setAttribute('role', 'dialog');
		menu.setAttribute('aria-modal', 'true');
		menu.setAttribute('aria-label', '網站選單');
		menuToggle.setAttribute('aria-expanded', 'false');

		// 選單可能由點擊、滑動、Esc 等方式開關，統一看 <body> 的 class 有沒有變
		new MutationObserver(syncMenu).observe(document.body, { attributes: true, attributeFilter: ['class'] });

		// Esc 關閉選單；搜尋結果開著時，第一下 Esc 先收起搜尋結果（由搜尋框處理）
		$window.on('keydown', function(event) {
			if (event.key === 'Escape' && !event.isDefaultPrevented()) $body.removeClass('is-menu-visible');
		});

		// Ctrl+K（搜尋框的快捷鍵）：選單關著時先打開，游標才不會跑到看不見的搜尋框
		document.addEventListener('keydown', function(event) {
			if (event.key.toLowerCase() !== 'k' || !(event.ctrlKey || event.metaKey)) return;
			if (document.querySelector('dialog[open]')) return;
			$body.addClass('is-menu-visible');
			syncMenu();
		}, true);

	// Header.
		if ($banner.length > 0
		&&	$header.hasClass('alt')) {

			$window.on('resize', function() { $window.trigger('scroll'); });

			$banner.scrollex({
				bottom:		$header.outerHeight() + 1,
				terminate:	function() { $header.removeClass('alt'); },
				enter:		function() { $header.addClass('alt'); },
				leave:		function() { $header.removeClass('alt'); }
			});

		}

})(jQuery);