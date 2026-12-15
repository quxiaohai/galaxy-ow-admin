/**
 * Copyright (c) Tiny Technologies, Inc. All rights reserved.
 * Licensed under the LGPL or a commercial license.
 * For LGPL see License.txt in the project root for license information.
 * For commercial licenses see https://www.tiny.cloud/
 *
 * Version: 5.10.0 (2021-10-11)
 */
(function() {
    'use strict';

    var global$1 = tinymce.util.Tools.resolve('tinymce.PluginManager');

    window.__previewMode = 'h5';
    var selectMobile = false;
    var register$1 = function(editor) {
        editor.addCommand('mceMobile', function(e) {
            selectMobile = !selectMobile;
            window.__previewMode = selectMobile ? 'h5' : 'pc';
            const body = editor.getDoc().body;
            if (selectMobile) {
                body.style.width = '375px';
                body.style.boxSizing = 'border-box';
                body.style.margin = '0 auto';
                body.style.border = '2px solid blue';
                body.style.minHeight = '598px';
            } else {
                body.style.width = '100%';
                body.style.boxSizing = 'border-box';
                body.style.margin = '0 auto';
                body.style.border = 'none';
                body.style.minHeight = 'auto';
            }
            editor.fire('MobileStateChanged', { state: selectMobile });
        });
    };
    var makeSetupHandler = function(editor) {
        return function(api) {
            const body = editor.getDoc().body;
            // body.style.width = '375px';
            // body.style.boxSizing = 'border-box';
            // body.style.margin = '0 auto';
            // body.style.border = '2px solid blue';
            // body.style.minHeight = '598px';
            // api.setActive(true);
            // setTimeout(() => {
            //     body.style.minHeight = '598px';
            // }, 80);
            body.style.width = '100%';
            body.style.boxSizing = 'border-box';
            body.style.margin = '0 auto';
            body.style.border = 'none';
            body.style.minHeight = 'auto';
            var editorEventCallback = function(e) {
                return api.setActive(e.state);
            };
            editor.on('MobileStateChanged', editorEventCallback);
            return function() {
                return editor.off('MobileStateChanged', editorEventCallback);
            };
        };
    };
    var register = function(editor) {
        var onAction = function() {
            return editor.execCommand('mceMobile');
        };
        editor.ui.registry.addToggleButton('mobile', {
            icon: 'mobile',
            tooltip: 'Mobile',
            onAction: onAction,
            onSetup: makeSetupHandler(editor)
        });
        editor.ui.registry.addToggleMenuItem('mobile', {
            text: 'Mobile...',
            icon: 'mobile',
            onAction: onAction,
            onSetup: makeSetupHandler(editor)
        });
    };

    function Plugin() {
        global$1.add('mobile', function(editor) {
            register$1(editor);
            register(editor);
        });
    }

    Plugin();

}());
