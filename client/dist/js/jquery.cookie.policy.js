/*
 *	 UK COOKIE POLICY NOTICE
 *   Written by Lee Jones (mail@leejones.me.uk)
 *   Project Home Page: https://github.com/prolificjones82/uk_cookie_policy_notice
 *   Released under GNU Lesser General Public License (http://www.gnu.org/copyleft/lgpl.html)
 *
 * 	 Please submit all problems or questions to the Issues page on the projects GitHub page:
 *   https://github.com/prolificjones82/uk_cookie_policy_notice
 *
 *
 *   jQuery Cookie Plugin v1.3.1
 *   https://github.com/carhartl/jquery-cookie
 *
 * 	 Copyright 2013 Klaus Hartl
 *   Released under the MIT license
 */
(function($) {
    var pluses = /\+/g;

    function decode(s) {
        if (config.raw) {
            return s;
        }
        return decodeURIComponent(s.replace(pluses, ' '));
    }

    function decodeAndParse(s) {
        if (s.indexOf('"') === 0) {
            // This is a quoted cookie as according to RFC2068, unescape...
            s = s.slice(1, -1).replace(/\\"/g, '"').replace(/\\\\/g, '\\');
        }
        s = decode(s);
        try {
            return config.json ? JSON.parse(s) : s;
        } catch (e) {}
    }
    var config = $.cookie = function(key, value, options) {
        // Write
        if (value !== undefined) {
            options = $.extend({}, config.defaults, options);
            if (typeof options.expires === 'number') {
                var days = options.expires,
                    t = options.expires = new Date();
                t.setDate(t.getDate() + days);
            }
            value = config.json ? JSON.stringify(value) : String(value);
            return (document.cookie = [
                config.raw ? key : encodeURIComponent(key), '=',
                config.raw ? value : encodeURIComponent(value),
                options.expires ? '; expires=' + options.expires.toUTCString() : '', // use expires attribute, max-age is not supported by IE
                options.path ? '; path=' + options.path : '',
                options.domain ? '; domain=' + options.domain : '',
                options.secure ? '; secure' : ''
            ].join(''));
        }
        // Read
        var cookies = document.cookie.split('; ');
        var result = key ? undefined : {};
        for (var i = 0, l = cookies.length; i < l; i++) {
            var parts = cookies[i].split('=');
            var name = decode(parts.shift());
            var cookie = parts.join('=');
            if (key && key === name) {
                result = decodeAndParse(cookie);
                break;
            }
            if (!key) {
                result[name] = decodeAndParse(cookie);
            }
        }
        return result;
    };
    config.defaults = {};
    $.removeCookie = function(key, options) {
        if ($.cookie(key) !== undefined) {
            // Must not alter options, thus extending a fresh object...
            $.cookie(key, '', $.extend({}, options, {
                expires: -1
            }));
            return true;
        }
        return false;
    };
}(jQuery));
/* END OF COOKIE PLUGIN */
/* START OF COOKIE POLICY */
(function($) {
    $.fn.cookieNotify = function(options) {
        var options = $.extend({
            text: 'This website uses cookies to ensure it functions properly and to analyse how it is used.',
            btnText: 'Accept',
            bgColor: '#FFFFFF',
            textColor: '#1F2937',
            btnColor: '#111827',
            btnTextColor: '#FFFFFF',
            btnHoverColor: '#374151',
            btnHoverTextColor: '#FFFFFF',
            declineBtnText: 'Decline',
            declineBtnColor: false,
            declineBtnTextColor: false,
            declineBtnHoverColor: false,
            declineBtnHoverTextColor: false,
            position: 'bottom',
            leftPadding: '0',
            rightPadding: '0',
            hideAnimation: 'fadeOut'
        }, options);

        var position = options.position === 'top' ? 'top' : 'bottom';
        var offset = position === 'top' ? '-12px' : '12px';
        var declineText = options.declineBtnTextColor || options.textColor;

        $('head').append('<style id="cookie_policy_styles">' +
            '#cookie_container { display: none; position: fixed; ' + position + ': 0; left: ' + options.leftPadding + '; right: ' + options.rightPadding + '; z-index: 9999; padding: 16px; box-sizing: border-box; pointer-events: none; }' +
            '#cookie_container * { box-sizing: border-box; }' +
            '#cookie_container .cookie_inner { pointer-events: auto; display: flex; align-items: center; gap: 16px 24px; max-width: 960px; margin: 0 auto; padding: 16px 20px; border-radius: 14px; background-color: ' + options.bgColor + '; color: ' + options.textColor + '; border: 1px solid rgba(0, 0, 0, 0.06); box-shadow: 0 12px 32px rgba(0, 0, 0, 0.12), 0 2px 6px rgba(0, 0, 0, 0.06); font-family: system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif; font-size: 14px; line-height: 1.5; opacity: 0; transform: translateY(' + offset + '); transition: opacity 0.25s ease, transform 0.25s ease; }' +
            '#cookie_container.is-visible .cookie_inner { opacity: 1; transform: translateY(0); }' +
            '#cookie_container .inner_content { flex: 1 1 auto; min-width: 0; }' +
            '#cookie_container .inner_content p { margin: 0; color: inherit; font-size: inherit; line-height: inherit; }' +
            '#cookie_container .inner_content p + p { margin-top: 6px; }' +
            '#cookie_container .inner_content a { color: inherit; text-decoration: underline; text-underline-offset: 2px; }' +
            '#cookie_container .inner_buttons { display: flex; flex: 0 0 auto; gap: 8px; }' +
            '#cookie_container .cookie_button { display: inline-flex; align-items: center; justify-content: center; margin: 0; padding: 10px 18px; border-radius: 8px; border: 1px solid transparent; font: inherit; font-weight: 600; line-height: 1.2; white-space: nowrap; text-decoration: none; text-transform: none; letter-spacing: normal; text-shadow: none; box-shadow: none; width: auto; height: auto; min-height: 0; cursor: pointer; transition: background-color 0.15s ease, color 0.15s ease, border-color 0.15s ease; }' +
            '#cookie_container .cookie_button:focus-visible { outline: 2px solid ' + options.btnColor + '; outline-offset: 2px; }' +
            '#cookie_container #setCookie { background-color: ' + options.btnColor + '; color: ' + options.btnTextColor + '; }' +
            '#cookie_container #setCookie:hover { background-color: ' + options.btnHoverColor + '; color: ' + options.btnHoverTextColor + '; }' +
            '#cookie_container #declineCookie { background-color: ' + (options.declineBtnColor || 'transparent') + '; color: ' + declineText + '; border-color: ' + (options.declineBtnColor ? options.declineBtnColor : 'rgba(0, 0, 0, 0.15)') + '; }' +
            '#cookie_container #declineCookie:hover { background-color: ' + (options.declineBtnHoverColor || 'rgba(0, 0, 0, 0.05)') + '; color: ' + (options.declineBtnHoverTextColor || declineText) + '; }' +
            '@media screen and (max-width: 640px) {' +
            '  #cookie_container { padding: 12px; }' +
            '  #cookie_container .cookie_inner { flex-direction: column; align-items: stretch; padding: 16px; }' +
            '  #cookie_container .inner_buttons { flex-direction: row-reverse; }' +
            '  #cookie_container .cookie_button { flex: 1 1 0; }' +
            '}' +
            '@media (prefers-reduced-motion: reduce) {' +
            '  #cookie_container .cookie_inner { transition: none; transform: none; }' +
            '}' +
        '</style>');

        $('<div id="cookie_container" role="region" aria-label="Cookies">' +
            '<div class="cookie_inner">' +
            '   <div class="inner_content">' + options.text + '</div>' +
            '   <div class="inner_buttons">' +
            '       <button type="button" id="declineCookie" class="cookie_button">' + options.declineBtnText + '</button>' +
            '       <button type="button" id="setCookie" class="cookie_button">' + options.btnText + '</button>' +
            '   </div>' +
            '</div>' +
        '</div>').appendTo(this);

        var hide = function() {
            var container = $('#cookie_container');
            container.removeClass('is-visible');
            if (options.hideAnimation === 'slideUp') {
                container.slideUp();
            } else {
                container.fadeOut();
            }
        };

        var store = function(value) {
            $.cookie('cookie_policy', value, {
                expires: 365,
                path: '/'
            });
            hide();
        };

        $(document.body).on('click', '#setCookie', function(e) {
            e.preventDefault();
            store('true');
        });

        $(document.body).on('click', '#declineCookie', function(e) {
            e.preventDefault();
            store('false');
        });

        $(this).ready(function() {
            if (!$.cookie('cookie_policy')) {
                var container = $('#cookie_container').show();
                window.requestAnimationFrame(function() {
                    window.requestAnimationFrame(function() {
                        container.addClass('is-visible');
                    });
                });
            }
        });
    }
}(jQuery));
