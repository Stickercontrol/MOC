/*
 * dc-lite: a small runtime that renders the Mission Ops Center prototype pages
 * as a plain static site (no build step). Each page holds:
 *   <script type="text/x-dc-template"> … markup with {{holes}}, <sc-for>, <sc-if>, <x-import> … </script>
 *   <script type="text/x-dc" data-dc-script> class Component extends DCLogic { renderVals() { … } } </script>
 * The template is rendered with React; components come from the SC Tech design system bundle.
 */
(function () {
  'use strict';
  var R = window.React;

  // Base class for page logic (React class component; the page supplies renderVals()).
  class DCLogic extends R.Component {
    constructor(props) { super(props); this.state = {}; }
    renderVals() { return {}; }
    render() { return renderTemplate(this.renderVals() || {}); }
  }

  // ---------- template parsing ----------
  // Table and select tags are renamed before parsing so the HTML parser does not move
  // <sc-for>/<sc-if> out of tables; they are turned back into real tags when rendering.
  var RENAMED = ['table', 'thead', 'tbody', 'tfoot', 'tr', 'td', 'th', 'select', 'option', 'caption', 'colgroup', 'col'];
  function parseTemplate(text) {
    var src = text.replace(/<(\/?)(table|thead|tbody|tfoot|tr|td|th|select|option|caption|colgroup|col)(?=[\s>\/])/gi, function (m, slash, tag) {
      return '<' + slash + 'dc-' + tag.toLowerCase();
    });
    var doc = new DOMParser().parseFromString('<!doctype html><html><body>' + src + '</body></html>', 'text/html');
    return Array.prototype.slice.call(doc.body.childNodes);
  }

  // ---------- holes ----------
  var WHOLE = /^\s*\{\{\s*([^}]*?)\s*\}\}\s*$/;
  var ANY = /\{\{\s*([^}]*?)\s*\}\}/g;
  function lookup(expr, scope) {
    if (expr === 'true') return true;
    if (expr === 'false') return false;
    if (expr === 'null') return null;
    if (/^-?\d+(\.\d+)?$/.test(expr)) return Number(expr);
    if (/^'.*'$|^".*"$/.test(expr)) return expr.slice(1, -1);
    var parts = expr.split('.');
    var v = scope;
    for (var i = 0; i < parts.length; i++) {
      if (v === null || v === undefined) return undefined;
      v = v[parts[i]];
    }
    return v;
  }
  function valueOf(raw, scope) {
    if (raw === null || raw === undefined) return raw;
    var m = raw.match(WHOLE);
    if (m) return lookup(m[1], scope);
    if (raw.indexOf('{{') < 0) return raw;
    return raw.replace(ANY, function (_, e) { var v = lookup(e, scope); return v === null || v === undefined ? '' : String(v); });
  }

  // ---------- attributes ----------
  var EVENTS = { onclick: 'onClick', onchange: 'onChange', oninput: 'onInput', onkeydown: 'onKeyDown', onkeyup: 'onKeyUp', onblur: 'onBlur', onfocus: 'onFocus', onsubmit: 'onSubmit', onmouseenter: 'onMouseEnter', onmouseleave: 'onMouseLeave' };
  var BOOL = { disabled: 1, checked: 1, selected: 1, readonly: 1, required: 1, hidden: 1, multiple: 1, autofocus: 1 };
  var RENAME_ATTR = { 'class': 'className', 'for': 'htmlFor', readonly: 'readOnly', tabindex: 'tabIndex', colspan: 'colSpan', rowspan: 'rowSpan', maxlength: 'maxLength', autocomplete: 'autoComplete', autofocus: 'autoFocus' };
  function camel(s) { return s.replace(/-([a-z])/g, function (_, c) { return c.toUpperCase(); }); }
  function styleObject(text) {
    var out = {};
    String(text || '').split(';').forEach(function (decl) {
      var i = decl.indexOf(':');
      if (i < 0) return;
      var k = decl.slice(0, i).trim(), v = decl.slice(i + 1).trim();
      if (!k) return;
      out[k.indexOf('--') === 0 ? k : camel(k)] = v;
    });
    return out;
  }
  function truthy(v) { return !(v === false || v === null || v === undefined || v === 0 || v === '' || v === 'false'); }

  function fixHref(h) {
    if (typeof h !== 'string') return h;
    return h.replace(/\.dc\.html(?=$|[#?])/, '.html');
  }

  // ---------- rendering ----------
  function renderNodes(nodes, scope) {
    var out = [];
    for (var i = 0; i < nodes.length; i++) {
      var r = renderNode(nodes[i], scope, i);
      if (r === null || r === undefined) continue;
      if (Array.isArray(r)) out.push.apply(out, r); else out.push(r);
    }
    return out;
  }

  function renderNode(node, scope, idx) {
    if (node.nodeType === 3) {
      var t = node.nodeValue;
      if (!t.trim() && t.indexOf('\n') >= 0) return null;
      var v = valueOf(t, scope);
      if (v === null || v === undefined || v === false || v === true) return null;
      return typeof v === 'object' ? null : String(v);
    }
    if (node.nodeType !== 1) return null;
    var tag = node.tagName.toLowerCase();
    var kids = Array.prototype.slice.call(node.childNodes);

    if (tag === 'helmet' || tag === 'script') return null;

    if (tag === 'sc-if') {
      return truthy(valueOf(node.getAttribute('value'), scope)) ? R.createElement(R.Fragment, { key: idx }, renderNodes(kids, scope)) : null;
    }
    if (tag === 'sc-for') {
      var list = valueOf(node.getAttribute('list'), scope) || [];
      var as = node.getAttribute('as') || 'item';
      return R.createElement(R.Fragment, { key: idx }, list.map(function (item, i) {
        var s = Object.create(scope); s[as] = item; s.$index = i;
        return R.createElement(R.Fragment, { key: i }, renderNodes(kids, s));
      }));
    }
    if (tag === 'x-import') {
      var path = node.getAttribute('component-from-global-scope') || '';
      var Comp = path.split('.').reduce(function (o, k) { return o ? o[k] : undefined; }, window);
      var cprops = { key: idx };
      Array.prototype.forEach.call(node.attributes, function (a) {
        if (a.name === 'component-from-global-scope' || a.name.indexOf('hint-') === 0) return;
        var val = valueOf(a.value, scope);
        if (a.name === 'style') { cprops.style = styleObject(val); return; }
        cprops[camel(a.name)] = val;
      });
      var ch = renderNodes(kids, scope);
      if (!Comp) return R.createElement('span', cprops, ch);
      return R.createElement(Comp, cprops, ch.length ? ch : undefined);
    }

    var real = tag.indexOf('dc-') === 0 && RENAMED.indexOf(tag.slice(3)) >= 0 ? tag.slice(3) : tag;
    var props = { key: idx };
    var hasOnChange = false;
    Array.prototype.forEach.call(node.attributes, function (a) {
      if (a.name.indexOf('hint-') === 0) return;
      var name = a.name;
      var val = valueOf(a.value, scope);
      if (EVENTS[name]) { if (typeof val === 'function') props[EVENTS[name]] = val; if (name === 'onchange' || name === 'oninput') hasOnChange = true; return; }
      if (name === 'style') { props.style = styleObject(val); return; }
      if (BOOL[name]) { props[RENAME_ATTR[name] || name] = truthy(val); return; }
      if (name === 'href') val = fixHref(val);
      props[RENAME_ATTR[name] || name] = val === undefined || val === null ? undefined : (typeof val === 'object' ? val : String(val));
    });

    var children = renderNodes(kids, scope);

    if (real === 'input' || real === 'textarea') {
      var isBox = props.type === 'checkbox' || props.type === 'radio';
      if (!hasOnChange) {
        if ('value' in props) { props.defaultValue = props.value; delete props.value; }
        if (isBox && 'checked' in props) { props.defaultChecked = props.checked; delete props.checked; }
      } else if (!isBox && props.value === undefined) { props.value = ''; }
      if (real === 'textarea' && children.length) { if (!('value' in props) && !('defaultValue' in props)) props.defaultValue = children.join(''); children = []; }
    }
    if (real === 'select') {
      // The selected option decides the select's value.
      var chosen;
      (function walk(list) { list.forEach(function (c) { if (c && c.props) { if (c.type === 'option' && c.props.selected) chosen = c.props.value !== undefined ? c.props.value : c.props.children; if (c.props.children) walk([].concat(c.props.children)); } }); })(children);
      if (chosen !== undefined) { if (hasOnChange) props.value = chosen; else props.defaultValue = chosen; }
    }
    if (real === 'option') delete props.selected;
    if (/^(br|hr|img|input|meta|link|col|area|base|source|wbr)$/.test(real)) return R.createElement(real, props);
    return R.createElement(real, props, children.length ? children : undefined);
  }

  // ---------- boot ----------
  var TEMPLATE = [];
  function renderTemplate(vals) {
    return R.createElement(R.Fragment, null, renderNodes(TEMPLATE, vals));
  }

  function boot() {
    var tpl = document.querySelector('script[type="text/x-dc-template"]');
    var code = document.querySelector('script[type="text/x-dc"][data-dc-script]');
    if (!tpl || !code) return;
    TEMPLATE = parseTemplate(tpl.textContent);
    // Page styles declared in <helmet> go into <head>.
    TEMPLATE.forEach(function (n) {
      if (n.nodeType === 1 && n.tagName.toLowerCase() === 'helmet') {
        Array.prototype.forEach.call(n.querySelectorAll('style'), function (st) {
          var s = document.createElement('style'); s.textContent = st.textContent; document.head.appendChild(s);
        });
      }
    });
    var Component = new Function('DCLogic', 'React', code.textContent + '\n;return Component;')(DCLogic, R);
    var mount = document.getElementById('dc-root');
    window.ReactDOM.createRoot(mount).render(R.createElement(Component, {}));
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
