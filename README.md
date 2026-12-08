# iao alert

Flexible toast and alert plugin for **Vanilla JS** (zero dependencies) and **jQuery**, with rich customization options.

## Meta Data
- **Plugin Name**: iao alert
- **Key**: iao-alert
- **Version**: 2.0.0
- **Author**: Prashant Kapoor
- **Website**: http://itsallonly.github.io/iao-alert
- **Repo**: https://github.com/Itsallonly/iao-alert
- **Issues**: https://github.com/Itsallonly/iao-alert/issues
- **Files**: `iao-alert.js`, `iao-alert.jquery.js`, `iao-alert.css`
- **Dependency**: None (optional jQuery wrapper available)

## Installation & Usage

### Vanilla JS (Zero Dependencies)
```html
<link rel="stylesheet" href="iao-alert.css">
<script src="iao-alert.js"></script>
<script>
  iaoAlert({
    msg: "This is a demo iao alert message.",
    type: "success"
  });
</script>
```

### jQuery
```html
<link rel="stylesheet" href="iao-alert.css">
<script src="jquery.min.js"></script>
<script src="iao-alert.js"></script>
<script src="iao-alert.jquery.js"></script>
<script>
  $.iaoAlert({
    msg: "This is a demo iao alert message.",
    type: "success"
  });
</script>
```

## Options

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `msg` | `string` | `"This is default iao alert message."` | Alert message text (or HTML if `html: true`). |
| `type` | `'success' \| 'error' \| 'warning' \| 'notification'` | `'notification'` | Alert style variant. |
| `mode` | `'light' \| 'dark'` | `'light'` | Color theme. |
| `autoHide` | `boolean` | `true` | Automatically close after `alertTime`. |
| `alertTime` | `number` | `3000` | Display duration in milliseconds. |
| `fadeTime` | `number` | `500` | Fade/leave transition duration in milliseconds. |
| `closeButton` | `boolean` | `true` | Show the close (`×`) button. |
| `closeOnClick` | `boolean` | `false` | Close the alert when clicked. |
| `fadeOnHover` | `boolean` | `true` | Reduce opacity on hover. |
| `pauseOnHover` | `boolean` | `true` | Pause auto-hide countdown on hover or focus. |
| `progressBar` | `boolean` | `false` | Show a countdown progress bar. |
| `position` | `'top-left' \| 'top-center' \| 'top-right' \| 'bottom-left' \| 'bottom-center' \| 'bottom-right'` | `'top-right'` | Screen corner or center position. |
| `zIndex` | `string \| number` | `'999'` | CSS `z-index` of the alert container. |
| `roundedCorner` | `boolean` | `false` | Apply rounded corners. |
| `alertClass` | `string` | `''` | Custom CSS class added to `<iao-alert>`. |
| `html` | `boolean` | `false` | Render `msg` as HTML instead of plain text. |
| `icon` | `boolean \| string` | `false` | `true` for built-in SVG icon, or pass custom SVG/HTML. |
| `actions` | `Array<{ text, onClick, closeOnClick }>` | `[]` | Action buttons rendered inside the alert. |
| `maxAlerts` | `number` | `0` | Max simultaneous alerts per position (`0` = unlimited). |
| `stackDirection` | `'top' \| 'bottom'` | `'top'` | Where new alerts are inserted in the stack. |
| `preventDuplicates` | `boolean` | `false` | Skip showing if an identical `msg` + `type` is active. |
| `animation` | `'fade' \| 'slide' \| 'zoom'` | `'fade'` | Enter/leave animation style. |
| `swipeToDismiss` | `boolean` | `true` | Allow horizontal swipe to dismiss on touch/pointer devices. |
| `onOpen` | `(handle) => void` | `null` | Callback fired when the alert opens. |
| `onClose` | `(handle) => void` | `null` | Callback fired after the alert closes. |
| `onClick` | `(handle, event) => void` | `null` | Callback fired when the alert is clicked. |

## Programmatic Control

```js
var alert = iaoAlert({
  msg: "Saving...",
  type: "notification",
  autoHide: false
});

// Update message or type
alert.update({ msg: "Saved!", type: "success" });

// Close this alert
alert.close();

// Close all active alerts
iaoAlert.clearAll(); // or $.iaoAlert.clearAll()
```
