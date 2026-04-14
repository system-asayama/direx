jQuery.fn.rollover = function(suffix) {
	suffix = suffix || '_on';
	var check = new RegExp(suffix + '\\.\\w+$');
	return this.each(function() {
		var img = jQuery(this);
		var src = img.attr('src');
		if (check.test(src)) return;
		var _on = src.replace(/\.\w+$/, suffix + '$&');
		jQuery('<img>').attr('src', _on);
		img.hover(
			function() { img.attr('src', _on); },
			function() { img.attr('src', src); }
		);
	});
};


$(function(){
	
   $('.rollover').rollover();
	 
	//スマホグローバルメニュー用
	$('#sp-nav').on('click',function(e){
		$(this).parents('nav').toggleClass('show');
		return false;
	});
	$('#menu a,#sp-nav-close').on('click',function(){
		$('nav').removeClass('show');
	});
	
	$('.acc-head').on('click', function() {
		$acc = $(this).parents('.acc');
		$acc.toggleClass('open');
	});
	
  $(document).on('click', 'a[href^="#"]', function(e) {
			e.preventDefault();
      var speed = 400; // ミリ秒
      var href= $(this).attr("href");
      var target = $(href == "#" || href == "" ? 'html' : href);
      var position = target.offset().top;
      $('html, body').animate({scrollTop:position}, speed, 'swing');
   });

	$('nav .tab a').matchHeight();

	//郵便番号自動
	if (typeof $('#postcode1').jpostal == "function") {
		$('#postcode1').jpostal({
			postcode: [
					'#postcode1',
					'#postcode2'
			],
			address: {
					'#address1': '%3',
					'#address2': '%4',
					'#address3': '%5'
			}
		});
	}
		
	//全チェック
	$('input[data-checked]').on('click',function(){
		var d = $(this).data('checked');
		$('.'+d).prop('checked',this.checked);
	});

	//チェック済み項目のラベルclass
	var labelChecked = function () {
			$('label>:radio,label>:checkbox').each(function () {
					if (this.checked) {
							$(this).parent('label').addClass('label-checked');
					} else {
							$(this).parent('label').removeClass('label-checked');
					}
			});
	}
	labelChecked();
	$('label>:radio,label>:checkbox').on('change', labelChecked);
	$('button[type=reset],input[type=reset]').on('click', function(e) {
		e.preventDefault();
		$(this).closest('form').get(0).reset();
		
		labelChecked();
	});

	//画像拡大
	$('.zoom > li').each(function(){

			var index =  $('.zoom').index(this);
			var groupName = 'group' + index;
			var settings = {
				rel : groupName,
				current : '{current}/{total}',
				maxWidth:'100%',
				maxHeight:'100%'
			} 
			$('a', this).colorbox( settings );
	
			//titleを表示
			$('a[title]',this).each(function(){
				var title = $(this).attr('title');
				if ( title == null ) title = '';
				var html = '<span class="desc">' + title + '</span>';
				
				$(this).append( html );
			});
		
	});

	//modal
	$('div[id^=modal-]').modal({
		keyboard: false,
		show: false
	}).appendTo('body');	

	//ドロップダウン内CLICK時
	$('.dropdown-checkbox label').on('click.bs.dropdown.data-api',
		function(e) {
			
			//閉じキャンセル
			e.stopPropagation();
			
			//ボタンテキスト変更
			var dropdown = $(this).parents('.dropdown');
			var checkedNum = $(':checked', dropdown).length;
			var checkedParentNum = $(':checked', dropdown).parent('.check-all').length;
			checkedNum = checkedNum - checkedParentNum;

			var output = 'すべて';
			if(checkedNum  > 0) {
				output = checkedNum + '件';
			}
			$('.dropdown-toggle .btn-text', dropdown).text(output);

		}
	);						


});

//new WOW().init();

