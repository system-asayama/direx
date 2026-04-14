$(function(){
	
	//休日対応する？
	var isHolidaySet = true;

	//選択できる未来日数（運用の現実性）
	var limitDateNumber = 7;
	
	//長期休業
	//var addHolidays = ['2019/10/12','2019/10/13'];
	var addHolidays = [];

	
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
			}
			
			if(addHolidays.length > 0){
				opt.datesDisabled = addHolidays;
			}
			
			opt.endDate = moment().add( limitDateNumber + addDateNumber , 'days' ).format(formatForMoment);
			
			return opt;
	
	}
	var datePickerOptions = datePickerInit();
	
	$('.contact-date input').datepicker(datePickerOptions);
	if(isHolidaySet){
		$('.calendar-alert').html('<strong>営業時間内(平日：10:00～19:00)</strong>でご入力下さい。');
	}

	
	//カレンダー・キーボード切り替え
	$('[id^=contact-date-toggle]').on('click',function(){
		var elm = $('+input', this);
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
