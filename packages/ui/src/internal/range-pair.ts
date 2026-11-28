class TuiRangePair extends HTMLElement {
  private controller: AbortController | undefined;
  connectedCallback() {
    if (this.controller) return;
    const a = this.querySelector<HTMLInputElement>('[data-range-start]'),
      b = this.querySelector<HTMLInputElement>('[data-range-end]'),
      status = this.querySelector<HTMLElement>('[data-range-status]');
    if (!a || !b) return;
    this.controller = new AbortController();
    const signal = this.controller.signal;
    const validate = () => {
      const invalid = a.value !== '' && b.value !== '' && a.value > b.value;
      const message = invalid ? 'End must not precede start.' : '';
      b.setCustomValidity(message);
      if (status) status.textContent = message;
    };
    a.addEventListener('input', validate, { signal });
    b.addEventListener('input', validate, { signal });
    a.addEventListener('change', validate, { signal });
    b.addEventListener('change', validate, { signal });
    const forms = new Set([a.form, b.form]);
    for (const form of forms) form?.addEventListener('reset', () => queueMicrotask(validate), { signal });
    validate();
  }
  disconnectedCallback() {
    this.controller?.abort();
    this.controller = undefined;
  }
}
if (!customElements.get('tui-range-pair')) customElements.define('tui-range-pair', TuiRangePair);
