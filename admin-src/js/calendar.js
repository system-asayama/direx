$(function(){
	
	//休日対応する？
	var isHolidaySet = false;

	//選択できる未来日数（運用の現実性）
	var limitDateNumber = 14;
	
	//長期休業
	var addDateNumber = 6;	 //日数が少なくなるので追加
	var addHolidays = ['2020/12/26','2020/12/27','2020/12/29','2020/12/30','2020/12/31','2021/01/01','2021/01/02','2021/01/03'];

	//長期休業TRUEに
	var isLongClosed = true;
	if(isLongClosed){
		var closedAlert = '<div class="notice"><div class="section-inner"><dl><dt><i class="fa fa-exclamation-triangle"></i>年末年始休業のお知らせ</dt>';
		closedAlert += '<dd>平素リースナブルのご愛顧誠にありがとうございます。<br>誠に勝手ながら以下の期間は休業とさせて頂きます。<br>お問合わせは休業明けより順次ご対応させて頂きます。<br>【休業期間】<br><strong>2020年12月26日(土)</strong>～<strong>2020年12月27日(日)</strong><br><strong>2020年12月29日(火)</strong>～<strong>2021年1月3日(日)</strong></dd>';
		closedAlert += '</dl></div></div>';
		$('#plan').before(closedAlert);
		$('.home.v2 header').after(closedAlert);
		$('.home.new .mainimg').after(closedAlert);
		$('body').addClass('has-notice');
	}
	
	//フォーム：カレンダー
	var datePickerInit = function(){
	
			var formatForDatepicker = 'yyyy/mm/dd';//Datepicker用フォーマット
			var formatForMoment = 'YYYY/MM/DD';//Moment用フォーマット
			var formattedHolidays = [];

			var opt = {
					language: 'ja',
					autoclose:true,
					disableTouchKeyboard: true,
					orientation: 'bottom left',
					format: formatForDatepicker,
					//endDate: moment().add( limitDateNumber , 'days' ).format(formatForMoment),
					startDate: moment().format(formatForMoment)
			};
			
			if(isHolidaySet){
				var holidays = getHolidays();
				for(var key in holidays) {
						formattedHolidays.push( key );
				}
				if(typeof addHolidays != "undefined"){
					addDateNumber = addHolidays.length;
					Array.prototype.push.apply( formattedHolidays, addHolidays );
				}
				//console.log(formattedHolidays);
				opt.datesDisabled = formattedHolidays;
				opt.daysOfWeekDisabled = [0, 6];
			} else {
				opt.datesDisabled = addHolidays;
			}
			
			opt.endDate = moment().add( limitDateNumber + addDateNumber , 'days' ).format(formatForMoment);
			
			return opt;
	
	}
	var datePickerOptions = datePickerInit();
	
	$('#contact-date1').datepicker(datePickerOptions);
	if(isHolidaySet){
		$('#calendar-alert').html('<strong>営業時間内(平日：10:00～19:00)</strong>でご入力下さい。');
	}
	
	//カレンダー・キーボード切り替え
	$('#contact-date1-toggle').on('click',function(){
		var elm = $('#contact-date1');
		var iconKeyboard = 'fa-keyboard-o';
		var iconCalendar = 'fa-calendar';
		if( $('i',this).hasClass(iconCalendar) ){
			elm.datepicker('destroy');
			$('i',this).removeClass(iconCalendar).addClass(iconKeyboard);
		}else{
			elm.datepicker(datePickerOptions);
			$('i',this).removeClass(iconKeyboard).addClass(iconCalendar);
		}
	});
	

	
	
});
