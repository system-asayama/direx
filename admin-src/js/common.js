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
	
	 //$('[data-toggle="popover"]').popover();
	 
	//modal
	$('div[id^=modal-]').modal({
		keyboard: false,
		show: false
	}).appendTo('body');	
	
	//アコーディオンclass
	$('.panel-heading').on('click',function(){
		var clsOpen = 'open';
		var panel = $(this).parent('.panel');
		var panelBody = panel.find('.panel-body');
		if( panel.hasClass(clsOpen) ){
			panel.removeClass(clsOpen);
		}else{
			panel.addClass(clsOpen);
		}
	});

	$('nav .tab a').matchHeight();
	
   $('.rollover').rollover();
	
	$('.maxlength').on('load keyup change',function(){
		var elm = $('+.display-length',this);
		var number = parseInt( $(this).val().length );
		elm.text( number + '文字' );
	});
	
	//ページトップ
	$(window).scroll(function () {
		var pagetop = $('#pagetop');
		$(this).scrollTop() > 100 ? pagetop.addClass('show') :pagetop.removeClass('show');
	});
   	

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
	$('input[data-checked]').each(function(){
		var d = $(this).data('checked');
		$('.'+d).prop('checked',this.checked);
	});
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
	$('button[type=reset],input[type=reset]').on('click', labelChecked);

	//項目追加・削除
	$('.btn-add').on('click',function(){
		var beforeElm = $(this).parents('.form-group').find('.input-group-edit:last');
		var copy = beforeElm.clone();
		var btnDelete = copy.find('.btn-delete');
		btnDelete.prop('disabled',false).on('click',function(){
			$(this).parent('.input-group-edit').remove();
		});
		$(beforeElm).after(copy);
	});
	
	
	//カレンダー
	$.fn.datePickerInit = function(){
		var formatForDatepicker = 'yyyy/mm/dd';//Datepicker用フォーマット
		var formatForMoment = 'YYYY/MM/DD';//Moment用フォーマット
		var datePickerOptions = {
			language: 'ja',
			autoclose:true,
			disableTouchKeyboard: true,
			orientation: 'bottom left',
		};
		this.each(function(){
			if( $(this).hasClass('calendar-past')){
				datePickerOptions.endDate = moment().format(formatForMoment);
			}else if($(this).hasClass('calendar-future')){
				datePickerOptions.startDate = moment().format(formatForMoment);
			}else{
				datePickerOptions.endDate = '';
				datePickerOptions.startDate = '';
			}
			$('input',this).datepicker(datePickerOptions);
		});
	};
	
	$('.calendar').datePickerInit();
	//カレンダー・キーボード切り替え
	$('.calendar-toggle').on('click',function(){
		//console.log('toggle');
		var calendar = $(this).parent('.calendar');
		var iconKeyboard = 'fa-keyboard-o';
		var iconCalendar = 'fa-calendar';
		if( $('i',this).hasClass(iconCalendar) ){
			$('input',calendar).datepicker('destroy');
			$('i',this).removeClass(iconCalendar).addClass(iconKeyboard);
		}else{
			calendar.datePickerInit();
			$('i',this).removeClass(iconKeyboard).addClass(iconCalendar);
		}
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
	
	
});

//new WOW().init();
