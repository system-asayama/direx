$(function () {
    Common = {
        disableContextMenu: function (id) {
            // check existence of parameter
            var isExist = $("#" + id).attr('id');
            if (isExist == undefined) {
                return;
            }

            $('#' + id).bind('contextmenu', function (e) {
                return false;
            });
        },

        disableCopy: function (id) {
            $('#' + id).bind('copy', function (e) {
                e.preventDefault();
            });
        },

        disablePaste: function (id) {
            $('#' + id).bind('paste', function (e) {
                e.preventDefault();
            });
        },

        nl2br: function (str) {
            if (str == null || str == "") {
                return str;
            }
            return str.replace(/(\r\n|\r|\n)/g, "<br/>");
        },

        escape: function (str) {
            if (str == null || str == "") {
                return str;
            }
            return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
        },

        escapeNl2br: function (str) {
            return Common.nl2br(Common.escape(str));
        },

        formatNumber: function (num) {
            num = String(num);
            var len = num.length;
            if (len > 3) {
                return Common.formatNumber(num.substring(0, len - 3)) + ',' + num.substring(len - 3);
            } else {
                return num;
            }
        },

        checkAll: function (obj, cls) {
            var checked = obj.prop("checked");
            $("." + cls).prop("checked", checked);
        },

        changeSortOrder: function (formId, column, order) {
            $("#" + formId).find("[name*=sort_column]").val(column);
            $("#" + formId).find("[name*=sort_order]").val(order);
            $("#" + formId).submit();
            return false;
        },
    };

    $.ajaxSetup({
        cache: false
    });

    $(".link-logout-admin").on("click", function () {
        if (!confirm("ログアウトします。よろしいですか？")) {
            return false;
        }
        $("<form>").attr("action", "/auth/admin-logout").attr("method", "POST")
            .append($("<input>").attr("type", "hidden").attr("name", yii.getCsrfParam()).attr("value", yii.getCsrfToken()))
            .append($("<input>").attr("type", "hidden").attr("name", "admin").attr("value", 1))
            .appendTo("body")
            .submit();
    });

    $(".link-logout-member").on("click", function () {
        if (!confirm("ログアウトします。よろしいですか？")) {
            return false;
        }
        $("<form>").attr("action", "/auth/logout").attr("method", "POST")
            .append($("<input>").attr("type", "hidden").attr("name", yii.getCsrfParam()).attr("value", yii.getCsrfToken()))
            .append($("<input>").attr("type", "hidden").attr("name", "admin").attr("value", 1))
            .appendTo("body")
            .submit();
    });

    // フォームサブミット前チェック
    $(document).on("beforeSubmit", ".inputForm", function () {
        var noConfirm = !(typeof $(this).attr("noConfirm") === "undefined");
        var message = (typeof $(this).attr("confirmMessage") === "undefined")
            ? "送信します。よろしいですか？" : $(this).attr("confirmMessage");
        if ($(this).find(".has-error").length > 0) {
            return false;
        } else if (!noConfirm && !confirm(message)) {
            return false;
        }
        return true;
    });

    // $.datepicker.setDefaults($.datepicker.regional["ja"]);
    // $(".calendar").datepicker();

    $(".fa-calendar").on("click", function () {
        $(this).parents(".form-group").find("input[class*=calendar]").focus();
    });

    $(".show-text-password").on("click", function () {
        var checked = $(this).prop("checked");
        $(".text-password").attr("type", checked ? "text" : "password");
    });

    $(document).on("change", "select.change-order", function () {
        var val = $(this).val();
        $form = $(this).parents("body").find("#searchForm");
        $form.find("input[name*=sortOrder]").val(val).submit();
    });

    $(document).on("change", "select.change-order2", function () {
        var val = $(this).val();
        $form = $(this).parents("body").find("#searchForm");
        $form.find("input[name*=sortOrder]").val(val);
    });

    $(document).on("change", "select.change-limit", function () {
        var val = $(this).val();
        $form = $(this).parents("body").find("#searchForm");
        $form.find("input[name*=limit]").val(val).submit();
    });

    // 検索結果表示件数変更
    $(document).on("click", "a[class^=change-limit-]", function () {
        var val = $(this).attr("class").replace(/change-limit-/, "");
        $form = $(this).parents("body").find("#searchForm");
        $form.find("input[name*=limit]").val(val).submit();
    });

    //全チェック
    $(document).on("click", "input[data-checked]", function () {
        var d = $(this).data("checked");
        $("." + d).prop("checked", this.checked);
    });

    // 設定ページパスワード表示/非表示
    $(document).on("click", "#btn-show-password", function () {
        $("[id=user-password],[id=company-password]").html($(this).attr("raw"));
        $(this).attr("id", "btn-hide-password").html("パスワードを非表示");
    });

    $(document).on("click", "#btn-hide-password", function () {
        $("[id=user-password],[id=company-password]").html($(this).attr("mask"));
        $(this).attr("id", "btn-show-password").html("パスワードを表示");
    });

    $(".btn-clear").on("click", function () {
        $(this).parents("form").find("input[type=text]").prop("value", "");
        $(this).parents("form").find("input[type=text]").attr("value", "");
        $(this).parents("form").find("input[type=number]").prop("value", "");
        $(this).parents("form").find("input[type=number]").attr("value", "");
        $(this).parents("form").find("input[type=checkbox]:checked").parents(".label-checked").removeClass("label-checked");
        $(this).parents("form").find("input[type=checkbox]").prop("checked", false);
        $(this).parents("form").find("select").each(function () {
            this.selectedIndex = 0;
        });
        $(".error").html("");
    });

});
