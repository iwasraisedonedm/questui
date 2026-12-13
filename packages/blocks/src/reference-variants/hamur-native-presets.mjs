export const hamurNativePresets = /** @type {const} */ ([
  { id: 'hamur-input-1', title: 'Email input', hamurNative: 'email' },
  { id: 'hamur-input-group-1', title: 'Joined search field', hamurNative: 'search' },
  { id: 'hamur-input-otp-1', title: 'Grouped one-time code field', hamurNative: 'OTPInput' },
  { id: 'hamur-number-field-1', title: 'Quantity field with steppers', hamurNative: 'NumberInput' },
  { id: 'hamur-password-input-1', title: 'Password reveal field', hamurNative: 'PasswordInput' },
  { id: 'hamur-textarea-1', title: 'Message textarea', hamurNative: 'message' },
  { id: 'hamur-slider-1', title: 'Native level slider', hamurNative: 'Slider' },
  { id: 'hamur-switch-1', title: 'Initially on switch', hamurNative: 'Switch' },
]);

export const hamurNativeSkin = {
  PasswordInput:
    '.hamur-password-skin [data-password-toggle]{flex:0 0 auto;inline-size:auto;min-inline-size:5ch;white-space:nowrap}',
  Slider: `@media not (forced-colors:active) {
    .hamur-slider-skin input[type=range]{appearance:none;background:transparent;min-block-size:24px;cursor:pointer}
    .hamur-slider-skin input[type=range]::-webkit-slider-runnable-track{height:6px;background:var(--tui-panel);border:1px solid var(--tui-control-line)}
    .hamur-slider-skin input[type=range]::-webkit-slider-thumb{appearance:none;width:12px;height:16px;margin-top:-6px;border:1px solid var(--tui-fg);background:var(--tui-accent);border-radius:0}
    .hamur-slider-skin input[type=range]::-moz-range-track{height:4px;background:var(--tui-panel);border:1px solid var(--tui-control-line)}
    .hamur-slider-skin input[type=range]::-moz-range-thumb{width:10px;height:14px;border:1px solid var(--tui-fg);background:var(--tui-accent);border-radius:0}
  }`,
};
