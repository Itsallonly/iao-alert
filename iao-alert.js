/*
 Plugin Name: iao alert
         Key: iao-alert
     Version: 2.0.0
      Author: Prashant Kapoor
     Website: http://www.itsallonly.com
        Repo: https://github.com/Itsallonly/iao-alert
      Issues: https://github.com/Itsallonly/iao-alert/issues
       Files: iao-alert.js, iao-alert.jquery.js, iao-alert.css
*/
(function (root, factory) {
    if (typeof define === 'function' && define.amd) {
        define([], factory);
    } else if (typeof module === 'object' && module.exports) {
        module.exports = factory();
    } else {
        root.iaoAlert = factory();
    }
}(typeof self !== 'undefined' ? self : this, function () {
    'use strict';

    var alertCounter = 0;
    var activeAlerts = [];

    var ICONS = {
        success: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>',
        error: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/></svg>',
        warning: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z"/></svg>',
        notification: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.63-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.64 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z"/></svg>'
    };

    var VALID_POSITIONS = ['top-left', 'top-center', 'top-right', 'bottom-left', 'bottom-center', 'bottom-right'];

    var DEFAULTS = {
        msg: 'This is default iao alert message.',
        type: 'notification',
        mode: 'light',
        autoHide: true,
        alertTime: 3000,
        fadeTime: 500,
        closeButton: true,
        closeOnClick: false,
        fadeOnHover: true,
        pauseOnHover: true,
        progressBar: false,
        position: 'top-right',
        zIndex: '999',
        roundedCorner: false,
        alertClass: '',
        html: false,
        icon: false,
        actions: [],
        maxAlerts: 0,
        stackDirection: 'top',
        preventDuplicates: false,
        animation: 'fade',
        swipeToDismiss: true,
        onOpen: null,
        onClose: null,
        onClick: null
    };

    function extend(target, source) {
        var out = {};
        var key;
        for (key in target) {
            if (Object.prototype.hasOwnProperty.call(target, key)) {
                out[key] = target[key];
            }
        }
        if (source) {
            for (key in source) {
                if (Object.prototype.hasOwnProperty.call(source, key) && source[key] !== undefined) {
                    out[key] = source[key];
                }
            }
        }
        return out;
    }

    function ensureContainers() {
        if (document.querySelector('iao-alert-box')) {
            return;
        }
        for (var i = 0; i < VALID_POSITIONS.length; i++) {
            var box = document.createElement('iao-alert-box');
            box.setAttribute('position', VALID_POSITIONS[i]);
            box.appendChild(document.createElement('iao-alert-start'));
            document.body.appendChild(box);
        }
    }

    function getTargetBox(position, zIndex) {
        ensureContainers();
        var pos = VALID_POSITIONS.indexOf(position) !== -1 ? position : 'top-right';
        var box = document.querySelector('iao-alert-box[position="' + pos + '"]');
        if (box && zIndex !== undefined && zIndex !== null) {
            box.style.zIndex = String(zIndex);
        }
        return box;
    }

    function iaoAlert(options) {
        var opt = extend(DEFAULTS, options);
        var fadeTime = Math.max(0, Number(opt.fadeTime) || 0);
        var alertTime = Math.max(0, Number(opt.alertTime) || 0);

        if (opt.preventDuplicates) {
            for (var i = 0; i < activeAlerts.length; i++) {
                if (activeAlerts[i]._msg === opt.msg && activeAlerts[i]._type === opt.type) {
                    return activeAlerts[i];
                }
            }
        }

        var targetBox = getTargetBox(opt.position, opt.zIndex);

        if (opt.maxAlerts > 0) {
            var existingInBox = targetBox.querySelectorAll('iao-alert');
            while (existingInBox.length >= opt.maxAlerts) {
                var oldest = opt.stackDirection === 'bottom'
                    ? existingInBox[0]
                    : existingInBox[existingInBox.length - 1];
                if (oldest && oldest._iaoHandle) {
                    oldest._iaoHandle.close(true);
                } else if (oldest && oldest.parentNode) {
                    oldest.parentNode.removeChild(oldest);
                }
                existingInBox = targetBox.querySelectorAll('iao-alert');
            }
        }

        var alertEl = document.createElement('iao-alert');
        alertEl.id = 'iao' + (++alertCounter);
        alertEl.setAttribute('role', 'alert');
        alertEl.setAttribute('close-on-click', String(Boolean(opt.closeOnClick)));
        alertEl.setAttribute('fade-on-hover', String(Boolean(opt.fadeOnHover)));
        alertEl.setAttribute('mode', opt.mode);
        alertEl.setAttribute('type', opt.type);
        alertEl.setAttribute('corners', opt.roundedCorner ? 'round' : '');
        alertEl.setAttribute('animation', opt.animation || 'fade');
        alertEl.className = (opt.alertClass ? opt.alertClass + ' ' : '') + 'iao-enter';

        // Icon
        var iconEl = null;
        if (opt.icon) {
            iconEl = document.createElement('iao-alert-icon');
            iconEl.innerHTML = typeof opt.icon === 'string' ? opt.icon : (ICONS[opt.type] || ICONS.notification);
            alertEl.appendChild(iconEl);
        }

        // Body & Message
        var bodyEl = document.createElement('iao-alert-body');
        var msgEl = document.createElement('iao-alert-msg');
        if (opt.html) {
            msgEl.innerHTML = opt.msg;
        } else {
            msgEl.textContent = opt.msg;
        }
        bodyEl.appendChild(msgEl);

        // Actions
        if (Array.isArray(opt.actions) && opt.actions.length > 0) {
            var actionsEl = document.createElement('iao-alert-actions');
            for (var a = 0; a < opt.actions.length; a++) {
                (function (action) {
                    var btn = document.createElement('button');
                    btn.type = 'button';
                    btn.className = 'iao-alert-action-btn';
                    btn.textContent = action.text || 'Action';
                    btn.addEventListener('click', function (e) {
                        e.stopPropagation();
                        if (typeof action.onClick === 'function') {
                            action.onClick(handle, e);
                        }
                        if (action.closeOnClick !== false) {
                            handle.close();
                        }
                    });
                    actionsEl.appendChild(btn);
                })(opt.actions[a]);
            }
            bodyEl.appendChild(actionsEl);
        }

        alertEl.appendChild(bodyEl);

        // Close button
        if (opt.closeButton) {
            var closeEl = document.createElement('iao-alert-close');
            closeEl.setAttribute('role', 'button');
            closeEl.setAttribute('tabindex', '0');
            closeEl.setAttribute('aria-label', 'Close');
            closeEl.addEventListener('click', function (e) {
                e.stopPropagation();
                handle.close();
            });
            closeEl.addEventListener('keydown', function (e) {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handle.close();
                }
            });
            alertEl.appendChild(closeEl);
        }

        // Progress bar
        var progressEl = null;
        if (opt.progressBar && opt.autoHide && alertTime > 0) {
            progressEl = document.createElement('iao-alert-progress');
            progressEl.style.transition = 'transform ' + alertTime + 'ms linear';
            alertEl.appendChild(progressEl);
        }

        // Insert into DOM
        var startMarker = targetBox.querySelector('iao-alert-start');
        if (opt.stackDirection === 'bottom') {
            targetBox.appendChild(alertEl);
        } else if (startMarker && startMarker.nextSibling) {
            targetBox.insertBefore(alertEl, startMarker.nextSibling);
        } else {
            targetBox.appendChild(alertEl);
        }

        // Trigger enter animation
        requestAnimationFrame(function () {
            alertEl.classList.remove('iao-enter');
            if (progressEl) {
                progressEl.style.transform = 'scaleX(0)';
            }
        });

        // Timer & Pause on hover/focus
        var timerId = null;
        var remaining = alertTime;
        var startTime = Date.now();
        var isClosed = false;

        function startTimer() {
            if (!opt.autoHide || isClosed || remaining <= 0) {
                return;
            }
            startTime = Date.now();
            if (progressEl) {
                progressEl.style.transition = 'transform ' + remaining + 'ms linear';
                progressEl.style.transform = 'scaleX(0)';
            }
            timerId = setTimeout(function () {
                handle.close();
            }, remaining);
        }

        function pauseTimer() {
            if (!opt.autoHide || !opt.pauseOnHover || isClosed || !timerId) {
                return;
            }
            clearTimeout(timerId);
            timerId = null;
            remaining = Math.max(0, remaining - (Date.now() - startTime));
            if (progressEl && alertTime > 0) {
                var ratio = remaining / alertTime;
                progressEl.style.transition = 'none';
                progressEl.style.transform = 'scaleX(' + ratio + ')';
            }
        }

        if (opt.autoHide) {
            startTimer();
            if (opt.pauseOnHover) {
                alertEl.addEventListener('mouseenter', pauseTimer);
                alertEl.addEventListener('mouseleave', startTimer);
                alertEl.addEventListener('focusin', pauseTimer);
                alertEl.addEventListener('focusout', startTimer);
            }
        }

        // Click handler
        alertEl.addEventListener('click', function (e) {
            if (typeof opt.onClick === 'function') {
                opt.onClick(handle, e);
            }
            if (opt.closeOnClick) {
                handle.close();
            }
        });

        // Swipe to dismiss
        if (opt.swipeToDismiss) {
            var startX = 0;
            var currentX = 0;
            var dragging = false;

            alertEl.addEventListener('pointerdown', function (e) {
                if (e.target.closest('iao-alert-close, .iao-alert-action-btn')) {
                    return;
                }
                startX = e.clientX;
                currentX = 0;
                dragging = true;
                alertEl.style.transition = 'none';
            });

            alertEl.addEventListener('pointermove', function (e) {
                if (!dragging) {
                    return;
                }
                currentX = e.clientX - startX;
                alertEl.style.transform = 'translateX(' + currentX + 'px)';
                alertEl.style.opacity = String(Math.max(0.2, 1 - Math.abs(currentX) / 200));
            });

            function endSwipe() {
                if (!dragging) {
                    return;
                }
                dragging = false;
                alertEl.style.transition = '';
                if (Math.abs(currentX) > 80) {
                    handle.close(true);
                } else {
                    alertEl.style.transform = '';
                    alertEl.style.opacity = '';
                }
            }

            alertEl.addEventListener('pointerup', endSwipe);
            alertEl.addEventListener('pointercancel', endSwipe);
        }

        var handle = {
            el: alertEl,
            _msg: opt.msg,
            _type: opt.type,
            close: function (immediate) {
                if (isClosed) {
                    return;
                }
                isClosed = true;
                if (timerId) {
                    clearTimeout(timerId);
                }
                var idx = activeAlerts.indexOf(handle);
                if (idx !== -1) {
                    activeAlerts.splice(idx, 1);
                }
                function removeEl() {
                    if (alertEl.parentNode) {
                        alertEl.parentNode.removeChild(alertEl);
                    }
                    if (typeof opt.onClose === 'function') {
                        opt.onClose(handle);
                    }
                }
                if (immediate || fadeTime === 0) {
                    removeEl();
                } else {
                    alertEl.classList.add('iao-leave');
                    setTimeout(removeEl, Math.min(fadeTime, 300));
                }
            },
            update: function (newOpts) {
                if (isClosed || !newOpts) {
                    return;
                }
                if (newOpts.msg !== undefined) {
                    handle._msg = newOpts.msg;
                    if (newOpts.html || opt.html) {
                        msgEl.innerHTML = newOpts.msg;
                    } else {
                        msgEl.textContent = newOpts.msg;
                    }
                }
                if (newOpts.type !== undefined) {
                    handle._type = newOpts.type;
                    alertEl.setAttribute('type', newOpts.type);
                    if (iconEl && typeof opt.icon !== 'string') {
                        iconEl.innerHTML = ICONS[newOpts.type] || ICONS.notification;
                    }
                }
                if (newOpts.mode !== undefined) {
                    alertEl.setAttribute('mode', newOpts.mode);
                }
            }
        };

        alertEl._iaoHandle = handle;
        activeAlerts.push(handle);

        if (typeof opt.onOpen === 'function') {
            opt.onOpen(handle);
        }

        return handle;
    }

    iaoAlert.clearAll = function () {
        var copy = activeAlerts.slice();
        for (var i = 0; i < copy.length; i++) {
            copy[i].close(true);
        }
    };

    return iaoAlert;
}));
