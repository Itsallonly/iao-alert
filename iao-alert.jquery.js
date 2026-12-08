/*
 Plugin Name: iao alert
         Key: iao-alert
     Version: 2.0.0
      Author: Prashant Kapoor
     Website: http://www.itsallonly.com
        Repo: https://github.com/Itsallonly/iao-alert
      Issues: https://github.com/Itsallonly/iao-alert/issues
       Files: iao-alert.js, iao-alert.jquery.js, iao-alert.css
  Dependency: jQuery, iao-alert.js
*/
(function ($, global) {
    'use strict';

    function getCore() {
        if (typeof global.iaoAlert === 'function') {
            return global.iaoAlert;
        }
        if (typeof require === 'function') {
            return require('./iao-alert');
        }
        throw new Error('iao-alert.js must be loaded before iao-alert.jquery.js');
    }

    $.fn.iaoAlert = $.iaoAlert = function (options) {
        return getCore()(options);
    };

    $.iaoAlert.clearAll = function () {
        return getCore().clearAll();
    };
}(jQuery, typeof window !== 'undefined' ? window : this));
