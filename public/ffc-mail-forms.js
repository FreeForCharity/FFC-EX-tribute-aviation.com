/* The WordPress server that received these forms is gone. Sending opens the
   visitor's own email app with the answers filled in, addressed to the charity,
   and a panel under the form says what is left to do. */
;(function () {
  var forms = [].slice.call(document.querySelectorAll('form[data-ffc-to]'))
  if (!forms.length) return

  function make(tag, text, css) {
    var el = document.createElement(tag)
    if (text) el.textContent = text
    if (css) el.style.cssText = css
    return el
  }
  function fields(form) {
    return [].slice.call(form.querySelectorAll('input,select,textarea')).filter(function (f) {
      return f.type !== 'hidden' && f.type !== 'submit' && !f.closest('.forminator-honeypot')
    })
  }
  function label(form, f) {
    var tag = f.id && form.querySelector('label[for="' + f.id + '"]')
    return ((tag && tag.textContent) || f.placeholder || f.name).replace(/\*/g, '').trim()
  }
  // Forminator's "material" forms show the label inside the empty field and move
  // it up on focus. Its own script waited for the server, so the labels stayed
  // above the field in a colour made for the other state.
  function floatLabels(form) {
    if (form.getAttribute('data-design') !== 'material') return
    fields(form).forEach(function (f) {
      var kind = f.tagName === 'TEXTAREA' ? 'textarea' : f.tagName === 'INPUT' ? 'input' : ''
      var field = f.closest('.forminator-field')
      var tag = f.id && form.querySelector('label[for="' + f.id + '"]')
      if (!kind || !field || !tag || !f.classList.contains('forminator-' + kind)) return
      var wrap = make('div')
      wrap.className = 'forminator-' + kind + '--wrap'
      f.parentNode.insertBefore(wrap, f)
      wrap.appendChild(f)
      tag.classList.add('forminator-floating--' + kind)
      if (kind === 'textarea') field.style.position = 'relative'
      function filled() {
        field.classList.toggle('forminator-is_filled', f.value.trim() !== '')
      }
      f.addEventListener('focus', function () {
        field.classList.add('forminator-is_active')
      })
      f.addEventListener('blur', function () {
        field.classList.remove('forminator-is_active')
        filled()
      })
      f.addEventListener('input', filled)
      filled()
    })
  }
  function closePanel(form) {
    var old = form.parentNode.querySelector('.ffc-mail-note')
    if (old) old.remove()
  }
  function clearError(f) {
    var note = document.getElementById(f.id + '-ffc-error')
    if (note) note.remove()
    f.removeAttribute('aria-invalid')
    f.removeAttribute('aria-describedby')
  }
  function problem(form, f) {
    var value = f.value.trim()
    var required = f.required || f.getAttribute('aria-required') === 'true'
    if (required && !value) return 'This field is required. Please fill in ' + label(form, f) + '.'
    if (f.type === 'email' && value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'This is not a valid email.'
    return ''
  }
  function check(form, f) {
    clearError(f)
    var text = problem(form, f)
    if (!text) return true
    var note = make('span', text, 'display:block;margin:6px 0 0;color:#b3261e;font-weight:600;line-height:1.4')
    note.id = f.id + '-ffc-error'
    f.insertAdjacentElement('afterend', note)
    f.setAttribute('aria-invalid', 'true')
    f.setAttribute('aria-describedby', note.id)
    return false
  }
  function copyText(text, done) {
    function fallback() {
      var area = make('textarea', '', 'position:fixed;top:0;opacity:0')
      area.value = text
      document.body.appendChild(area)
      area.select()
      var ok = document.execCommand('copy')
      area.remove()
      done(ok)
    }
    if (!navigator.clipboard) return fallback()
    navigator.clipboard.writeText(text).then(function () {
      done(true)
    }, fallback)
  }
  function button(text) {
    var el = make(
      'button',
      text,
      'display:inline-block;margin:10px 10px 0 0;padding:8px 16px;border:1px solid #1f5673;background:#fff;color:#1f5673;font:inherit;font-weight:600;cursor:pointer'
    )
    el.type = 'button'
    return el
  }
  function showNext(form, to, subject, body, href) {
    var box = make(
      'div',
      '',
      'clear:both;margin:20px 0 0;padding:18px 20px;line-height:1.6;background:#f4f4f4;color:#333;border-left:4px solid #1f5673;text-align:left;outline:none'
    )
    box.className = 'ffc-mail-note'
    box.setAttribute('role', 'status')
    box.tabIndex = -1
    box.appendChild(make('p', 'One step left', 'margin:0 0 6px;padding:0;font-weight:700;font-size:1.15em'))
    box.appendChild(
      make(
        'p',
        'Your email app should open with your message filled in. Press send there. If nothing opens, copy it and email it to ' +
          to +
          '.',
        'margin:0;padding:0;overflow-wrap:anywhere'
      )
    )
    var open = button('Open my email app')
    open.addEventListener('click', function () {
      window.location.href = href
    })
    var copy = button('Copy the message')
    copy.addEventListener('click', function () {
      copyText('To: ' + to + '\nSubject: ' + subject + '\n\n' + body, function (ok) {
        copy.textContent = ok ? 'Copied' : 'Copying did not work'
      })
    })
    box.appendChild(open)
    box.appendChild(copy)
    form.insertAdjacentElement('afterend', box)
    box.focus({ preventScroll: true })
    box.scrollIntoView({ block: 'center' })
  }

  forms.forEach(function (form) {
    floatLabels(form)
    form.noValidate = true
    fields(form).forEach(function (f) {
      var counter = f.id && document.getElementById(f.id + '-description')
      counter = counter && counter.querySelector('[data-limit]')
      f.addEventListener('input', function () {
        closePanel(form)
        clearError(f)
        if (counter) counter.textContent = f.value.length + ' / ' + counter.getAttribute('data-limit')
      })
      f.addEventListener('blur', function () {
        if (f.value.trim() || f.getAttribute('data-ffc-used')) check(form, f)
        f.setAttribute('data-ffc-used', '1')
      })
    })
  })

  // Divi's newsletter button is a link that its own script sends to WordPress.
  function signup(target) {
    var form = target.closest && target.closest('form[data-ffc-to]')
    return form && form.querySelector('.et_pb_newsletter_button') ? form : null
  }
  window.addEventListener(
    'click',
    function (e) {
      if (!e.target.closest || !e.target.closest('.et_pb_newsletter_button')) return
      var form = signup(e.target)
      if (!form) return
      e.preventDefault()
      e.stopImmediatePropagation()
      form.requestSubmit()
    },
    true
  )
  window.addEventListener(
    'keydown',
    function (e) {
      if (e.key !== 'Enter' || !e.target.matches || !e.target.matches('input,.et_pb_newsletter_button')) return
      var form = signup(e.target)
      if (!form) return
      e.preventDefault()
      e.stopImmediatePropagation()
      form.requestSubmit()
    },
    true
  )

  // Capture on window, so the old plugin scripts never see the submit.
  window.addEventListener(
    'submit',
    function (e) {
      var form = e.target
      if (forms.indexOf(form) < 0) return
      e.preventDefault()
      e.stopImmediatePropagation()
      closePanel(form)
      var bad = fields(form).filter(function (f) {
        return !check(form, f)
      })
      if (bad.length) {
        bad[0].focus({ preventScroll: true })
        bad[0].scrollIntoView({ block: 'center' })
        return
      }
      var to = form.getAttribute('data-ffc-to')
      var subject = form.getAttribute('data-ffc-subject')
      var body = fields(form)
        .filter(function (f) {
          return f.value.trim()
        })
        .map(function (f) {
          return label(form, f) + ': ' + f.value.trim()
        })
        .join('\r\n')
      var href = 'mailto:' + encodeURIComponent(to).replace(/%40/g, '@') + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body)
      window.location.href = href
      showNext(form, to, subject, body, href)
    },
    true
  )
})()
