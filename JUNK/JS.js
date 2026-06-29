(function () {
  'use strict';

  var GLOBAL_KEY = '__ctz_checkout_state34_redesign__';
  var STYLE_ID = 'ctz-checkout-state34-redesign-style';

  if (window[GLOBAL_KEY] && typeof window[GLOBAL_KEY].refresh === 'function') {
    window[GLOBAL_KEY].refresh();
    return;
  }

  function matchesSelector(element, selector) {
    if (!element || element.nodeType !== 1) {
      return false;
    }

    var proto = Element.prototype;
    var fn = proto.matches || proto.matchesSelector || proto.msMatchesSelector || proto.webkitMatchesSelector;
    if (!fn) {
      return false;
    }

    return fn.call(element, selector);
  }

  function findClosest(element, selector) {
    var current = element;
    while (current && current.nodeType === 1) {
      if (matchesSelector(current, selector)) {
        return current;
      }
      current = current.parentElement;
    }
    return null;
  }

  function isVisible(element) {
    if (!element) {
      return false;
    }

    if (element.offsetWidth || element.offsetHeight || element.getClientRects().length) {
      var style = window.getComputedStyle(element);
      return style.display !== 'none' && style.visibility !== 'hidden' && style.opacity !== '0';
    }

    return false;
  }

  function dispatchNativeEvent(element, eventName) {
    if (!element) {
      return;
    }

    var event;
    if (typeof Event === 'function') {
      event = new Event(eventName, { bubbles: true });
    } else {
      event = document.createEvent('Event');
      event.initEvent(eventName, true, false);
    }

    element.dispatchEvent(event);
  }

  function ensureStyleTag() {
    if (document.getElementById(STYLE_ID)) {
      return;
    }

    var style = document.createElement('style');
    style.id = STYLE_ID;
    style.type = 'text/css';
    style.textContent = [
      '.checkout-customer-login .form.form-create-password {',
      '  margin-top: 10px;',
      '}',
      'body.checkout-index-index #checkout-customer-login-checkout-create-account .checkout-customer-login-footer-checkout-create-account {',
      '  display: none !important;',
      '}',
      'body.checkout-index-index #checkout-customer-login-checkout-create-account .checkout-customer-login {',
      '  padding: 40px !important;',
      '  margin-bottom: 0 !important;',
      '}',
      '@media only screen and (max-width: 479px) {',
      '  body.checkout-index-index #checkout-customer-login-checkout-create-account .checkout-customer-login {',
      '    padding: 40px 20px !important;',
      '  }',
      '}',
      '.checkout-customer-login[data-ctz-checkout-mode="guest"] .form.form-create-password {',
      '  display: none !important;',
      '}',
      '.checkout-customer-login .ctz-hide-guest-row {',
      '  display: none !important;',
      '}',
      '.checkout-customer-login #customer-email-fieldset .field.with-tooltip .control._with-tooltip > div[data-bind*="isNewCustomerPasswordVisible"] {',
      '  display: none !important;',
      '}',
      '.ctz-choice-panel {',
      '  display: none;',
      '  margin: 16px 0 0;',
      '}',
      '.checkout-customer-login[data-ctz-unknown-active="1"] .ctz-choice-panel {',
      '  display: block;',
      '}',
      '.ctz-choice-panel .ctz-radio-option-btn {',
      '  appearance: none;',
      '  border: 0 !important;',
      '  background: transparent !important;',
      '  width: 100%;',
      '  padding: 5px 10px !important;',
      '  margin: 0;',
      '  display: flex !important;',
      '  flex-direction: row !important;',
      '  align-items: center !important;',
      '  gap: 12px;',
      '  text-align: left;',
      '  cursor: pointer;',
      '  color: #323333;',
      '  font-size: 17px;',
      '  line-height: 1;',
      '  font-weight: 700;',
      '}',
      '.ctz-choice-panel .ctz-radio-option-btn + .ctz-radio-option-btn {',
      '  margin-top: 14px;',
      '}',
      '.ctz-choice-panel .ctz-radio-option-btn > span {',
      '  float: none !important;',
      '}',
      '.ctz-choice-panel .ctz-radio-option-btn .ctz-radio-text {',
      '  display: inline-flex !important;',
      '  width: auto !important;',
      '  flex: 0 1 auto !important;',
      '  align-items: center !important;',
      '  min-height: 18px;',
      '  margin: 0 !important;',
      '  padding: 0 !important;',
      '  line-height: 1;',
      '}',
      '.ctz-choice-panel .ctz-radio-option-btn:active {',
      '  box-shadow: none !important;',
      '}',
      '.ctz-choice-panel .ctz-radio-icon {',
      '  display: inline-block;',
      '  width: 18px;',
      '  height: 18px;',
      '  min-width: 18px;',
      '  min-height: 18px;',
      '  border-radius: 50%;',
      '  border: 2px solid #000;',
      '  box-sizing: border-box;',
      '  position: relative;',
      '  flex: 0 0 18px;',
      '  align-self: center;',
      '}',
      '.ctz-choice-panel .ctz-radio-icon::after {',
      '  content: "";',
      '  position: absolute;',
      '  width: 8px;',
      '  height: 8px;',
      '  border-radius: 50%;',
      '  background: #000;',
      '  top: 50%;',
      '  left: 50%;',
      '  transform: translate(-50%, -50%) scale(0);',
      '  transition: transform 120ms ease;',
      '}',
      '.ctz-choice-panel .ctz-radio-option-btn.is-active .ctz-radio-icon::after {',
      '  transform: translate(-50%, -50%) scale(1);',
      '}',
      '.ctz-choice-panel .ctz-benefits {',
      '  display: none;',
      '  list-style: none;',
      '  margin: 0 0 0 30px;',
      '  padding: 0;',
      '}',
      '.checkout-customer-login[data-ctz-checkout-mode="guest"] .ctz-choice-panel .ctz-benefits {',
      '  display: block;',
      '}',
      '.ctz-choice-panel .ctz-benefits li {',
      '  margin: 6px 0;',
      '  color: #20201F;',
      '  font-size: 16px;',
      '  line-height: 1.35;',
      '  display: flex;',
      '  align-items: flex-start;',
      '  gap: 8px;',
      '}',
      '.ctz-choice-panel .ctz-benefits li::before {',
      '  content: "✓";',
      '  color: #73CBB7;',
      '  font-weight: 700;',
      '}'
    ].join('\n');

    document.head.appendChild(style);
  }

  function ensureChoicePanel(root) {
    var existing = root.querySelector('.ctz-choice-panel');
    if (existing) {
      return existing;
    }

    var panel = document.createElement('div');
    panel.className = 'ctz-choice-panel';
    panel.setAttribute('role', 'radiogroup');
    panel.setAttribute('aria-label', 'Checkout keuze');
    panel.innerHTML = [
      '<button type="button" class="ctz-radio-option-btn" data-ctz-mode="guest" role="radio" aria-checked="false">',
      '  <span class="ctz-radio-icon" aria-hidden="true">'</span>,
      '  <span class="ctz-radio-text">Ga door als gast'</span>,
      '</button>',
      '<button type="button" class="ctz-radio-option-btn" data-ctz-mode="account" role="radio" aria-checked="false">',
      '  <span class="ctz-radio-icon" aria-hidden="true">'</span>,
      '  <span class="ctz-radio-text">Account aanmaken'</span>,
      '</button>',
      '<ul class="ctz-benefits" aria-live="polite">',
      '  <li>Sneller afrekenen in de toekomst</li>',
      '  <li>Gegevens eenvoudig wijzigen</li>',
      '  <li>Overzicht van al je bestellingen</li>',
      '</ul>'
    ].join('');

    panel.addEventListener('click', function (event) {
      var target = event.target;
      var button = findClosest(target, 'button[data-ctz-mode]');
      if (!button) {
        return;
      }

      var mode = button.getAttribute('data-ctz-mode');
      if (mode === 'guest' || mode === 'account') {
        setMode(root, mode, true);
      }
    });

    var emailField = root.querySelector('#customer-email-fieldset > .field.with-tooltip');
    var createForm = root.querySelector('.form-create-password');

    if (emailField && emailField.parentNode) {
      emailField.parentNode.insertBefore(panel, emailField.nextSibling);
    } else if (createForm && createForm.parentNode) {
      createForm.parentNode.insertBefore(panel, createForm);
    } else {
      root.appendChild(panel);
    }

    return panel;
  }

  function updateRadioState(root, mode) {
    var panel = root.querySelector('.ctz-choice-panel');
    if (!panel) {
      return;
    }

    var buttons = panel.querySelectorAll('button[data-ctz-mode]');
    var index;
    for (index = 0; index < buttons.length; index += 1) {
      var button = buttons[index];
      var active = button.getAttribute('data-ctz-mode') === mode;
      button.className = active ? 'ctz-radio-option-btn is-active' : 'ctz-radio-option-btn';
      button.setAttribute('aria-checked', active ? 'true' : 'false');
      button.setAttribute('tabindex', active ? '0' : '-1');
    }
  }

  function markAlwaysHiddenElements(root) {
    var guestCheckbox = root.querySelector('#new-customer-password-guest');
    if (!guestCheckbox) {
      return;
    }

    var guestRow = findClosest(guestCheckbox, 'div');
    if (guestRow) {
      guestRow.classList.add('ctz-hide-guest-row');
    }
  }

  function isKnownAccountState(root) {
    var loginPassword = root.querySelector('#customer-password');
    if (!loginPassword) {
      return false;
    }

    var loginFieldset = findClosest(loginPassword, 'fieldset');
    return isVisible(loginFieldset);
  }

  function isUnknownEmailState(root) {
    var createFieldset = root.querySelector('.form-create-password .fieldset.hidden-fields');
    if (!createFieldset) {
      return false;
    }

    var inlineStyle = (createFieldset.getAttribute('style') || '').toLowerCase().replace(/\s+/g, '');
    if (inlineStyle.indexOf('display:none') !== -1) {
      return false;
    }

    return true;
  }

  function setMode(root, mode, isUserAction) {
    var guestCheckbox = root.querySelector('#new-customer-password-guest');

    if (!guestCheckbox) {
      return;
    }

    var useGuest = mode === 'guest';

    if (isUserAction) {
      root.setAttribute('data-ctz-user-selected', '1');
    }

    root.setAttribute('data-ctz-checkout-mode', useGuest ? 'guest' : 'account');

    if (guestCheckbox.checked !== useGuest) {
      guestCheckbox.checked = useGuest;
      dispatchNativeEvent(guestCheckbox, 'input');
      dispatchNativeEvent(guestCheckbox, 'change');
    }

    updateRadioState(root, useGuest ? 'guest' : 'account');
  }

  function reconcileRoot(root) {
    if (!root) {
      return;
    }

    ensureChoicePanel(root);
    markAlwaysHiddenElements(root);

    var unknownState = isUnknownEmailState(root);
    var knownState = isKnownAccountState(root);

    if (unknownState && !knownState) {
      root.setAttribute('data-ctz-unknown-active', '1');

      var wasUnknown = root.getAttribute('data-ctz-was-unknown') === '1';
      if (!wasUnknown) {
        root.setAttribute('data-ctz-user-selected', '0');
        setMode(root, 'guest', false);
      } else {
        var currentMode = root.getAttribute('data-ctz-checkout-mode');
        var guestCheckbox = root.querySelector('#new-customer-password-guest');
        if (!currentMode && guestCheckbox) {
          currentMode = guestCheckbox.checked ? 'guest' : 'account';
        }
        setMode(root, currentMode === 'account' ? 'account' : 'guest', false);
      }

      root.setAttribute('data-ctz-was-unknown', '1');
      return;
    }

    root.setAttribute('data-ctz-unknown-active', '0');
    root.setAttribute('data-ctz-was-unknown', '0');
  }

  var app = {
    root: null,
    rootObserver: null,
    documentObserver: null,
    scheduled: false,
    refresh: function () {
      ensureStyleTag();
      this.scheduleReconcile();
    },
    scheduleReconcile: function () {
      var self = this;
      if (self.scheduled) {
        return;
      }

      self.scheduled = true;
      window.requestAnimationFrame(function () {
        self.scheduled = false;
        self.reconcile();
      });
    },
    watchRoot: function (root) {
      var self = this;

      if (self.root === root && self.rootObserver) {
        return;
      }

      if (self.rootObserver) {
        self.rootObserver.disconnect();
      }

      self.root = root;

      if (!root) {
        return;
      }

      self.rootObserver = new MutationObserver(function () {
        self.scheduleReconcile();
      });

      self.rootObserver.observe(root, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ['class', 'style', 'disabled', 'readonly', 'checked']
      });
    },
    reconcile: function () {
      var root = document.querySelector('.checkout-customer-login');
      this.watchRoot(root);
      reconcileRoot(root);
    },
    start: function () {
      var self = this;

      ensureStyleTag();
      self.reconcile();

      self.documentObserver = new MutationObserver(function () {
        self.scheduleReconcile();
      });

      self.documentObserver.observe(document.documentElement, {
        childList: true,
        subtree: true
      });
    }
  };

  window[GLOBAL_KEY] = app;
  app.start();
}());
 