# Changelog

All notable changes to this project will be documented in this file.

## [2.0.0] - 2026-12-08

### Added
- **Zero-dependency Vanilla JS core** (`iao-alert.js`) with UMD support alongside the jQuery wrapper (`iao-alert.jquery.js`).
- **Pause on hover/focus** (`pauseOnHover: true`) and **countdown progress bar** (`progressBar: true`).
- **Stacking & deduplication**: `maxAlerts`, `stackDirection` (`'top' | 'bottom'`), and `preventDuplicates`.
- **Programmatic API**: Returned handle with `.close()` and `.update()`, plus `iaoAlert.clearAll()` / `$.iaoAlert.clearAll()`.
- **Rich content & actions**: Built-in SVG icons (`icon: true` or custom SVG), `actions` buttons, and `onOpen` / `onClose` / `onClick` callbacks.
- **New positions & animations**: `top-center` and `bottom-center` positions, `animation` (`'fade' | 'slide' | 'zoom'`), and `swipeToDismiss`.
- **Packaging & Types**: Added `package.json`, `index.d.ts`, and `minified/js/iao-alert.min.js`.

### Fixed
- Fixed duplicate click handlers being attached to existing alerts on every `$.iaoAlert()` call.
- Fixed string defaults for `alertTime` and `fadeTime` so custom durations are respected.
- Fixed `chkMsg` whitespace check and moved word-wrapping into CSS.
- Fixed duplicate element IDs within the same millisecond using an incrementing counter.
- Fixed XSS risk by defaulting to `.textContent` (`.text()`) with an explicit `html: true` opt-in.
- Fixed empty `iao-alert-box` containers blocking pointer events on underlying page elements.
- Improved accessibility (`role="alert"`, keyboard-accessible close button) and dark-mode warning text contrast.

## [1.0.7] - Previous Release
- Initial jQuery plugin release with `success`, `error`, `warning`, and `notification` alert types, `light`/`dark` modes, and 4 corner positions.
