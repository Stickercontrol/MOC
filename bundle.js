/* @ds-bundle: {"format":4,"namespace":"SCTechDesignSystem_9f6dac","components":[{"name":"PrimaryButton","sourcePath":"components/buttons/PrimaryButton.jsx"},{"name":"RowActionButton","sourcePath":"components/buttons/RowActionButton.jsx"},{"name":"SecondaryButton","sourcePath":"components/buttons/SecondaryButton.jsx"},{"name":"TextLink","sourcePath":"components/buttons/TextLink.jsx"},{"name":"PhotoAdd","sourcePath":"components/capture/PhotoAdd.jsx"},{"name":"PhotoThumb","sourcePath":"components/capture/PhotoThumb.jsx"},{"name":"ScannerOverlay","sourcePath":"components/capture/ScannerOverlay.jsx"},{"name":"EntityCard","sourcePath":"components/cards/EntityCard.jsx"},{"name":"ListRow","sourcePath":"components/cards/ListRow.jsx"},{"name":"SectionCard","sourcePath":"components/cards/SectionCard.jsx"},{"name":"AlertBanner","sourcePath":"components/display/AlertBanner.jsx"},{"name":"SafetyTag","sourcePath":"components/display/SafetyTag.jsx"},{"name":"StatusBadge","sourcePath":"components/display/StatusBadge.jsx"},{"name":"StepDot","sourcePath":"components/display/StepDot.jsx"},{"name":"ChecklistToggle","sourcePath":"components/forms/ChecklistToggle.jsx"},{"name":"FilterBar","sourcePath":"components/forms/FilterBar.jsx"},{"name":"FilterSelect","sourcePath":"components/forms/FilterSelect.jsx"},{"name":"SignatureField","sourcePath":"components/forms/SignatureField.jsx"},{"name":"AppNavBar","sourcePath":"components/navigation/AppNavBar.jsx"},{"name":"CheckOutChecklist","sourcePath":"ui_kits/mobile/CheckOutChecklist.jsx"},{"name":"CheckOutConfirm","sourcePath":"ui_kits/mobile/CheckOutConfirm.jsx"},{"name":"CheckOutScan","sourcePath":"ui_kits/mobile/CheckOutScan.jsx"},{"name":"FleetReport","sourcePath":"ui_kits/web/FleetReport.jsx"},{"name":"MaintenanceModal","sourcePath":"ui_kits/web/MaintenanceModal.jsx"}],"sourceHashes":{"components/buttons/PrimaryButton.jsx":"9f0f8d37d5d6","components/buttons/RowActionButton.jsx":"fe42e45cd5d2","components/buttons/SecondaryButton.jsx":"30b314b4e313","components/buttons/TextLink.jsx":"b77827a0219a","components/capture/PhotoAdd.jsx":"3b22582e0b96","components/capture/PhotoThumb.jsx":"1a3610ea1297","components/capture/ScannerOverlay.jsx":"bb2468410c3b","components/cards/EntityCard.jsx":"6ef47243538e","components/cards/ListRow.jsx":"4a73c1cf1946","components/cards/SectionCard.jsx":"3de8647c69dd","components/display/AlertBanner.jsx":"c611afd0aea9","components/display/SafetyTag.jsx":"484e1f099091","components/display/StatusBadge.jsx":"952c0aff6ba0","components/display/StepDot.jsx":"0bebd55e7782","components/forms/ChecklistToggle.jsx":"3ef98828c566","components/forms/FilterBar.jsx":"f91be083703f","components/forms/FilterSelect.jsx":"9b80077b8c69","components/forms/SignatureField.jsx":"631afb5c0401","components/navigation/AppNavBar.jsx":"7ca60b91fd69","ui_kits/mobile/CheckOutChecklist.jsx":"12137b9a49f1","ui_kits/mobile/CheckOutConfirm.jsx":"3c0dd1d48fe0","ui_kits/mobile/CheckOutScan.jsx":"f4b7e1cc9969","ui_kits/web/FleetReport.jsx":"4c435e837c18","ui_kits/web/MaintenanceModal.jsx":"bff6bf2d3532"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.SCTechDesignSystem_9f6dac = window.SCTechDesignSystem_9f6dac || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/buttons/PrimaryButton.jsx
try { (() => {
function PrimaryButton({
  children,
  destructive = false,
  disabled = false,
  fullWidth = false,
  onClick,
  style
}) {
  return /*#__PURE__*/React.createElement("button", {
    onClick: disabled ? undefined : onClick,
    disabled: disabled,
    style: {
      font: "var(--type-button)",
      color: "var(--text-on-primary)",
      background: destructive ? "var(--status-critical, var(--sc-danger))" : "var(--accent-primary)",
      border: "none",
      borderRadius: "var(--radius-button)",
      height: 52,
      padding: "0 28px",
      width: fullWidth ? "100%" : undefined,
      opacity: disabled ? 0.4 : 1,
      cursor: disabled ? "default" : "pointer",
      ...style
    }
  }, children);
}
Object.assign(__ds_scope, { PrimaryButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/buttons/PrimaryButton.jsx", error: String((e && e.message) || e) }); }

// components/buttons/RowActionButton.jsx
try { (() => {
function RowActionButton({
  children,
  onClick,
  style
}) {
  return /*#__PURE__*/React.createElement("button", {
    onClick: onClick,
    style: {
      font: "var(--type-button-sm)",
      color: "var(--text-on-primary)",
      background: "var(--accent-primary)",
      border: "none",
      borderRadius: 7,
      height: 44,
      padding: "0 20px",
      cursor: "pointer",
      ...style
    }
  }, children);
}
Object.assign(__ds_scope, { RowActionButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/buttons/RowActionButton.jsx", error: String((e && e.message) || e) }); }

// components/buttons/SecondaryButton.jsx
try { (() => {
function SecondaryButton({
  children,
  onClick,
  style
}) {
  return /*#__PURE__*/React.createElement("button", {
    onClick: onClick,
    style: {
      font: "var(--type-button-sm)",
      color: "var(--accent-primary)",
      background: "transparent",
      border: "1px solid var(--stroke-secondary-button)",
      borderRadius: 7,
      height: 44,
      padding: "0 20px",
      cursor: "pointer",
      ...style
    }
  }, children);
}
Object.assign(__ds_scope, { SecondaryButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/buttons/SecondaryButton.jsx", error: String((e && e.message) || e) }); }

// components/buttons/TextLink.jsx
try { (() => {
function TextLink({
  children,
  onClick,
  style
}) {
  return /*#__PURE__*/React.createElement("button", {
    onClick: onClick,
    style: {
      font: "400 15px/1.2 var(--font-ui)",
      color: "var(--accent-primary)",
      background: "none",
      border: "none",
      padding: 4,
      cursor: "pointer",
      ...style
    }
  }, children);
}
Object.assign(__ds_scope, { TextLink });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/buttons/TextLink.jsx", error: String((e && e.message) || e) }); }

// components/capture/PhotoAdd.jsx
try { (() => {
function PhotoAdd({
  size = 96,
  onClick,
  style
}) {
  return /*#__PURE__*/React.createElement("button", {
    onClick: onClick,
    style: {
      width: size,
      height: size,
      borderRadius: "var(--radius-button)",
      border: "2px dashed #bbb",
      background: "transparent",
      color: "var(--text-tertiary)",
      font: "600 28px var(--font-ui)",
      cursor: "pointer",
      ...style
    }
  }, "\uFF0B");
}
Object.assign(__ds_scope, { PhotoAdd });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/capture/PhotoAdd.jsx", error: String((e && e.message) || e) }); }

// components/capture/PhotoThumb.jsx
try { (() => {
function PhotoThumb({
  src,
  size = 96,
  alt = "",
  style
}) {
  return src ? /*#__PURE__*/React.createElement("img", {
    src: src,
    alt: alt,
    style: {
      width: size,
      height: size,
      objectFit: "cover",
      borderRadius: "var(--radius-button)",
      display: "block",
      ...style
    }
  }) : /*#__PURE__*/React.createElement("div", {
    style: {
      width: size,
      height: size,
      borderRadius: "var(--radius-button)",
      background: "repeating-linear-gradient(45deg,#e8e8e8 0 8px,#f6f6f6 8px 16px)",
      ...style
    }
  });
}
Object.assign(__ds_scope, { PhotoThumb });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/capture/PhotoThumb.jsx", error: String((e && e.message) || e) }); }

// components/capture/ScannerOverlay.jsx
try { (() => {
function ScannerOverlay({
  frame = "square",
  status,
  hint,
  height = 190,
  style
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      background: "var(--sc-camera-bg)",
      borderRadius: 12,
      height,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      overflow: "hidden",
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: frame === "plate" ? 340 : 120,
      maxWidth: "80%",
      height: 120,
      maxHeight: "70%",
      border: "3px solid rgba(255,255,255,.9)",
      borderRadius: 14
    }
  }), status && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      top: 10,
      left: 0,
      right: 0,
      textAlign: "center",
      font: "600 12.5px var(--font-ui)",
      color: "var(--sc-gold)"
    }
  }, status), hint && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      bottom: 10,
      left: 0,
      right: 0,
      textAlign: "center",
      font: "400 11.5px var(--font-ui)",
      color: "#cdd2e0"
    }
  }, hint));
}
Object.assign(__ds_scope, { ScannerOverlay });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/capture/ScannerOverlay.jsx", error: String((e && e.message) || e) }); }

// components/cards/EntityCard.jsx
try { (() => {
function EntityCard({
  label,
  title,
  pending = false,
  trailing,
  style
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 14,
      padding: "14px 18px",
      background: pending ? "var(--surface-card)" : "var(--surface-selected)",
      borderRadius: "var(--radius-card)",
      border: pending ? "2px dashed var(--stroke-secondary-button)" : "2px solid transparent",
      ...style
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 44,
      height: 44,
      flex: "none",
      borderRadius: pending ? 22 : 10,
      background: pending ? "var(--sc-blue-tint)" : "var(--accent-primary)",
      color: pending ? "var(--accent-primary)" : "#fff",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      font: "700 " + (pending ? "16px" : "18px") + " var(--font-ui)"
    }
  }, pending ? "?" : "✓"), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      font: "var(--type-section-label)",
      color: "var(--accent-primary)",
      textTransform: "uppercase"
    }
  }, label), /*#__PURE__*/React.createElement("div", {
    style: {
      font: pending ? "400 14px/1.35 var(--font-ui)" : "600 16px/1.35 var(--font-ui)",
      color: pending ? "#777" : "var(--text-body)"
    }
  }, title)), trailing);
}
Object.assign(__ds_scope, { EntityCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/cards/EntityCard.jsx", error: String((e && e.message) || e) }); }

// components/cards/ListRow.jsx
try { (() => {
function ListRow({
  icon,
  title,
  caption,
  trailing,
  onClick,
  style
}) {
  return /*#__PURE__*/React.createElement("div", {
    onClick: onClick,
    style: {
      display: "flex",
      alignItems: "center",
      gap: 14,
      padding: "var(--row-padding-v) var(--row-padding-h)",
      background: "var(--surface-card)",
      borderRadius: "var(--radius-card)",
      cursor: onClick ? "pointer" : "default",
      ...style
    }
  }, icon && /*#__PURE__*/React.createElement("span", {
    style: {
      width: 44,
      height: 44,
      flex: "none",
      borderRadius: "var(--radius-button)",
      background: "var(--sc-blue-tint)",
      color: "var(--accent-primary)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      font: "700 16px var(--font-ui)"
    }
  }, icon), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      font: "var(--type-body)",
      color: "var(--text-body)"
    }
  }, title), caption && /*#__PURE__*/React.createElement("div", {
    style: {
      font: "400 13px/1.4 var(--font-ui)",
      color: "var(--text-secondary)"
    }
  }, caption)), trailing);
}
Object.assign(__ds_scope, { ListRow });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/cards/ListRow.jsx", error: String((e && e.message) || e) }); }

// components/cards/SectionCard.jsx
try { (() => {
function SectionCard({
  label,
  children,
  style
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: "var(--surface-card)",
      borderRadius: "var(--radius-card)",
      padding: "16px 18px",
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      font: "var(--type-section-label)",
      color: "var(--accent-primary)",
      textTransform: "uppercase",
      marginBottom: 12
    }
  }, label), children);
}
Object.assign(__ds_scope, { SectionCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/cards/SectionCard.jsx", error: String((e && e.message) || e) }); }

// components/display/AlertBanner.jsx
try { (() => {
const KINDS = {
  blocking: {
    bg: "var(--status-critical, var(--sc-danger))",
    fg: "#fff",
    radius: "var(--radius-card)",
    pad: "14px 18px"
  },
  warning: {
    bg: "var(--sc-warning-tint)",
    fg: "var(--sc-maint-text)",
    radius: "var(--radius-button)",
    pad: "11px 15px"
  },
  info: {
    bg: "var(--sc-blue-tint)",
    fg: "var(--sc-info-text)",
    radius: "var(--radius-button)",
    pad: "11px 15px"
  }
};
function AlertBanner({
  kind = "info",
  title,
  detail,
  actionTitle,
  onAction,
  style
}) {
  const k = KINDS[kind] || KINDS.info;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 14,
      background: k.bg,
      color: k.fg,
      borderRadius: k.radius,
      padding: k.pad,
      ...style
    }
  }, kind === "blocking" && /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 700,
      fontSize: 20
    }
  }, "\u26A0"), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      font: kind === "blocking" ? "600 15px/1.35 var(--font-ui)" : "600 13.5px/1.5 var(--font-ui)"
    }
  }, title), detail && /*#__PURE__*/React.createElement("div", {
    style: {
      font: "400 13px/1.45 var(--font-ui)",
      opacity: 0.9
    }
  }, detail)), actionTitle && /*#__PURE__*/React.createElement("button", {
    onClick: onAction,
    style: {
      font: "var(--type-button-sm)",
      background: "#fff",
      color: kind === "blocking" ? "var(--status-critical, var(--sc-danger))" : k.fg,
      border: kind === "blocking" ? "none" : "1px solid rgba(0,0,0,.12)",
      padding: "9px 16px",
      borderRadius: 7,
      cursor: "pointer"
    }
  }, actionTitle));
}
Object.assign(__ds_scope, { AlertBanner });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/display/AlertBanner.jsx", error: String((e && e.message) || e) }); }

// components/display/SafetyTag.jsx
try { (() => {
function SafetyTag({
  style
}) {
  return /*#__PURE__*/React.createElement("span", {
    style: {
      font: "600 11px var(--font-ui)",
      color: "var(--text-on-primary)",
      background: "var(--sc-maint-text)",
      padding: "3px 8px",
      borderRadius: 4,
      whiteSpace: "nowrap",
      ...style
    }
  }, "SAFETY");
}
Object.assign(__ds_scope, { SafetyTag });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/display/SafetyTag.jsx", error: String((e && e.message) || e) }); }

// components/display/StatusBadge.jsx
try { (() => {
const STYLES = {
  in: {
    label: "IN",
    color: "var(--text-on-primary)",
    background: "var(--status-confirmed, var(--sc-success))"
  },
  out: {
    label: "OUT",
    color: "var(--text-on-primary)",
    background: "var(--sc-ink-2)"
  },
  maintDue: {
    label: "MAINT DUE",
    color: "var(--text-on-primary)",
    background: "var(--sc-maint-text)"
  },
  blocked: {
    label: "BLOCKED",
    color: "var(--text-on-primary)",
    background: "var(--status-critical, var(--sc-danger))"
  }
};
function StatusBadge({
  status = "in",
  style
}) {
  const s = STYLES[status] || STYLES.in;
  return /*#__PURE__*/React.createElement("span", {
    style: {
      font: "var(--type-button-sm)",
      color: s.color,
      background: s.background,
      padding: "6px 12px",
      borderRadius: "var(--radius-chip)",
      whiteSpace: "nowrap",
      ...style
    }
  }, s.label);
}
Object.assign(__ds_scope, { StatusBadge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/display/StatusBadge.jsx", error: String((e && e.message) || e) }); }

// components/display/StepDot.jsx
try { (() => {
function StepDot({
  state = "upcoming",
  number,
  style
}) {
  const base = {
    width: 30,
    height: 30,
    borderRadius: 15,
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    font: "700 14px var(--font-ui)",
    boxSizing: "border-box"
  };
  if (state === "done") return /*#__PURE__*/React.createElement("span", {
    style: {
      ...base,
      background: "var(--sc-success)",
      color: "#fff",
      ...style
    }
  }, "\u2713");
  if (state === "active") return /*#__PURE__*/React.createElement("span", {
    style: {
      ...base,
      background: "var(--accent-primary)",
      color: "#fff",
      ...style
    }
  }, number);
  return /*#__PURE__*/React.createElement("span", {
    style: {
      ...base,
      border: "2px solid #ccc",
      color: "var(--text-tertiary)",
      ...style
    }
  }, number);
}
Object.assign(__ds_scope, { StepDot });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/display/StepDot.jsx", error: String((e && e.message) || e) }); }

// components/forms/ChecklistToggle.jsx
try { (() => {
const SEGMENTS = [{
  key: "pass",
  label: "Pass",
  fill: "var(--sc-success)"
}, {
  key: "fail",
  label: "Fail",
  fill: "var(--status-critical, var(--sc-danger))"
}, {
  key: "na",
  label: "N/A",
  fill: "var(--sc-neutral)"
}];
function ChecklistToggle({
  value = null,
  onChange,
  style
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 6,
      ...style
    }
  }, SEGMENTS.map(s => {
    const active = value === s.key;
    return /*#__PURE__*/React.createElement("button", {
      key: s.key,
      onClick: () => onChange && onChange(s.key),
      style: {
        font: "var(--type-button-sm)",
        padding: "0 18px",
        minHeight: "var(--min-hit-target)",
        borderRadius: "var(--radius-chip)",
        background: active ? s.fill : "var(--surface-card)",
        color: active ? "#fff" : "var(--text-tertiary)",
        border: active ? "1px solid transparent" : "1px solid var(--stroke-input)",
        cursor: "pointer"
      }
    }, s.label);
  }));
}
Object.assign(__ds_scope, { ChecklistToggle });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/ChecklistToggle.jsx", error: String((e && e.message) || e) }); }

// components/forms/FilterBar.jsx
try { (() => {
function FilterBar({
  query = "",
  onQueryChange,
  chips = [],
  selectedChip,
  onChipSelect,
  placeholder = "Filter…",
  style
}) {
  const active = query.length > 0;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 8,
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      display: "flex",
      alignItems: "center",
      gap: 8,
      height: 46,
      padding: "0 14px",
      background: "var(--surface-card)",
      border: active ? "2px solid var(--accent-primary)" : "1px solid var(--stroke-input)",
      borderRadius: "var(--radius-card)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 16,
      color: "var(--text-tertiary)"
    }
  }, "\u2315"), /*#__PURE__*/React.createElement("input", {
    value: query,
    onChange: e => onQueryChange && onQueryChange(e.target.value),
    placeholder: placeholder,
    style: {
      flex: 1,
      border: "none",
      outline: "none",
      font: "400 15px var(--font-ui)",
      color: "var(--text-body)",
      background: "transparent"
    }
  })), chips.map(chip => {
    const sel = chip === selectedChip;
    return /*#__PURE__*/React.createElement("button", {
      key: chip,
      onClick: () => onChipSelect && onChipSelect(chip),
      style: {
        font: "var(--type-button-sm)",
        padding: "0 14px",
        borderRadius: "var(--radius-button)",
        background: sel ? "var(--accent-primary)" : "var(--surface-card)",
        color: sel ? "#fff" : "#555",
        border: sel ? "1px solid transparent" : "1px solid var(--stroke-input)",
        cursor: "pointer"
      }
    }, chip);
  }));
}
Object.assign(__ds_scope, { FilterBar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/FilterBar.jsx", error: String((e && e.message) || e) }); }

// components/forms/FilterSelect.jsx
try { (() => {
function FilterSelect({
  query = "",
  onQueryChange,
  options = [],
  value,
  onChange,
  label = "Status",
  placeholder = "Filter…",
  style
}) {
  const [open, setOpen] = React.useState(false);
  const ref = React.useRef(null);
  const active = query.length > 0;
  React.useEffect(() => {
    function onDoc(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    }
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, []);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 8,
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      display: "flex",
      alignItems: "center",
      gap: 8,
      height: 46,
      padding: "0 14px",
      background: "var(--surface-card)",
      border: active ? "2px solid var(--accent-primary)" : "1px solid var(--stroke-input)",
      borderRadius: "var(--radius-card)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 16,
      color: "var(--text-tertiary)"
    }
  }, "\u2315"), /*#__PURE__*/React.createElement("input", {
    value: query,
    onChange: e => onQueryChange && onQueryChange(e.target.value),
    placeholder: placeholder,
    style: {
      flex: 1,
      border: "none",
      outline: "none",
      font: "400 15px var(--font-ui)",
      color: "var(--text-body)",
      background: "transparent"
    }
  })), /*#__PURE__*/React.createElement("div", {
    ref: ref,
    style: {
      position: "relative"
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => setOpen(o => !o),
    "aria-haspopup": "listbox",
    "aria-expanded": open,
    style: {
      display: "flex",
      alignItems: "center",
      gap: 8,
      height: 46,
      padding: "0 14px",
      font: "var(--type-button-sm)",
      color: "var(--text-body)",
      background: "var(--surface-card)",
      border: open ? "2px solid var(--accent-primary)" : "1px solid var(--stroke-input)",
      borderRadius: "var(--radius-button)",
      cursor: "pointer",
      whiteSpace: "nowrap"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--text-tertiary)",
      fontWeight: 400
    }
  }, label, ":"), /*#__PURE__*/React.createElement("span", null, value), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      color: "var(--text-tertiary)",
      transform: open ? "rotate(180deg)" : "none"
    }
  }, "\u25BE")), open && /*#__PURE__*/React.createElement("ul", {
    role: "listbox",
    style: {
      position: "absolute",
      top: "calc(100% + 6px)",
      right: 0,
      minWidth: 180,
      margin: 0,
      padding: 6,
      listStyle: "none",
      background: "var(--surface-card)",
      border: "1px solid var(--sc-border)",
      borderRadius: "var(--radius-card)",
      boxShadow: "var(--shadow-modal)",
      zIndex: 20
    }
  }, options.map(opt => {
    const sel = opt === value;
    return /*#__PURE__*/React.createElement("li", {
      key: opt,
      role: "option",
      "aria-selected": sel,
      onClick: () => {
        onChange && onChange(opt);
        setOpen(false);
      },
      style: {
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 12,
        padding: "9px 12px",
        borderRadius: "var(--radius-chip)",
        font: "var(--type-button-sm)",
        fontWeight: sel ? 600 : 400,
        color: sel ? "var(--accent-primary)" : "var(--text-body)",
        background: sel ? "var(--sc-blue-tint)" : "transparent",
        cursor: "pointer"
      },
      onMouseEnter: e => {
        if (!sel) e.currentTarget.style.background = "var(--sc-bg)";
      },
      onMouseLeave: e => {
        if (!sel) e.currentTarget.style.background = "transparent";
      }
    }, opt, sel && /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 13
      }
    }, "\u2713"));
  }))));
}
Object.assign(__ds_scope, { FilterSelect });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/FilterSelect.jsx", error: String((e && e.message) || e) }); }

// components/forms/SignatureField.jsx
try { (() => {
function SignatureField({
  signedName,
  onTap,
  style
}) {
  return /*#__PURE__*/React.createElement("button", {
    onClick: onTap,
    style: {
      display: "flex",
      alignItems: "flex-end",
      width: "100%",
      minHeight: 80,
      padding: "8px 14px",
      background: "var(--surface-card)",
      border: "1px dashed #ccc",
      borderRadius: "var(--radius-button)",
      cursor: "pointer",
      textAlign: "left",
      ...style
    }
  }, signedName ? /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 22,
      fontFamily: "'Snell Roundhand','Segoe Script',cursive",
      color: "#333"
    }
  }, signedName) : /*#__PURE__*/React.createElement("span", {
    style: {
      font: "400 13px var(--font-ui)",
      color: "var(--text-tertiary)"
    }
  }, "Tap to sign"));
}
Object.assign(__ds_scope, { SignatureField });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/SignatureField.jsx", error: String((e && e.message) || e) }); }

// components/navigation/AppNavBar.jsx
try { (() => {
function AppNavBar({
  title,
  subtitle,
  danger = false,
  onBack,
  height = 56,
  style
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 12,
      height,
      padding: "0 16px",
      background: danger ? "var(--status-critical, var(--sc-danger))" : "var(--accent-primary)",
      color: "#fff",
      ...style
    }
  }, onBack ? /*#__PURE__*/React.createElement("button", {
    onClick: onBack,
    style: {
      background: "none",
      border: "none",
      color: "#fff",
      fontSize: 22,
      cursor: "pointer",
      minWidth: 34,
      padding: 0,
      textAlign: "left"
    }
  }, "\u2039") : /*#__PURE__*/React.createElement("span", {
    style: {
      minWidth: 34
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      textAlign: "center"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      font: "var(--type-nav-title)"
    }
  }, title), subtitle && /*#__PURE__*/React.createElement("div", {
    style: {
      font: "400 12px/1.4 var(--font-ui)",
      opacity: 0.85
    }
  }, subtitle)), /*#__PURE__*/React.createElement("span", {
    style: {
      minWidth: 34
    }
  }));
}
Object.assign(__ds_scope, { AppNavBar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/AppNavBar.jsx", error: String((e && e.message) || e) }); }

// ui_kits/mobile/CheckOutChecklist.jsx
try { (() => {
function CheckOutChecklist({
  vehicle,
  items,
  states,
  onSet,
  onContinue
}) {
  const done = items.every(it => states[it.id]);
  const safetyFail = items.some(it => it.safety && states[it.id] === "fail");
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      height: "100%",
      background: "var(--surface-app)"
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.AppNavBar, {
    title: "AF 1800 Checklist",
    subtitle: "Step 2 of 3 · " + vehicle,
    height: 52,
    onBack: () => {}
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      overflow: "auto",
      padding: "12px 14px",
      display: "flex",
      flexDirection: "column",
      gap: 10
    }
  }, safetyFail && /*#__PURE__*/React.createElement(__ds_scope.AlertBanner, {
    kind: "blocking",
    title: "Safety item failed \u2014 check out blocked",
    detail: "The VCO has been flagged automatically"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      background: "#fff",
      borderRadius: "var(--radius-card)",
      overflow: "hidden"
    }
  }, items.map((it, i) => /*#__PURE__*/React.createElement("div", {
    key: it.id,
    style: {
      padding: "12px 14px",
      borderTop: i ? "1px solid var(--sc-border-soft)" : "none",
      display: "flex",
      flexDirection: "column",
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      font: "600 13.5px/1.35 var(--font-ui)",
      color: "var(--text-body)",
      display: "flex",
      alignItems: "center",
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1
    }
  }, it.label), it.safety && /*#__PURE__*/React.createElement(__ds_scope.SafetyTag, null)), /*#__PURE__*/React.createElement(__ds_scope.ChecklistToggle, {
    value: states[it.id] || null,
    onChange: v => onSet(it.id, v)
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      background: "#fff",
      borderRadius: "var(--radius-card)",
      padding: 14,
      display: "flex",
      gap: 10,
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.PhotoThumb, {
    size: 64
  }), /*#__PURE__*/React.createElement(__ds_scope.PhotoAdd, {
    size: 64
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      font: "400 12px/1.4 var(--font-ui)",
      color: "var(--text-secondary)"
    }
  }, "Add photos anywhere \u2014 geotag + timestamp attached"))), /*#__PURE__*/React.createElement("div", {
    style: {
      background: "#fff",
      borderTop: "1px solid #E2E2E2",
      padding: "10px 14px"
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.PrimaryButton, {
    fullWidth: true,
    disabled: !done || safetyFail,
    onClick: onContinue
  }, "Continue")));
}
Object.assign(__ds_scope, { CheckOutChecklist });
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/mobile/CheckOutChecklist.jsx", error: String((e && e.message) || e) }); }

// ui_kits/mobile/CheckOutConfirm.jsx
try { (() => {
function CheckOutConfirm({
  vehicle,
  operator,
  signed,
  onSign,
  onComplete,
  completed
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      height: "100%",
      background: "var(--surface-app)"
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.AppNavBar, {
    title: "Confirm",
    subtitle: "Step 3 of 3 · " + vehicle,
    height: 52,
    onBack: () => {}
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      overflow: "auto",
      padding: "12px 14px",
      display: "flex",
      flexDirection: "column",
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 10,
      justifyContent: "center",
      padding: "2px 0"
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.StepDot, {
    state: "done"
  }), /*#__PURE__*/React.createElement(__ds_scope.StepDot, {
    state: "done"
  }), /*#__PURE__*/React.createElement(__ds_scope.StepDot, {
    state: "active",
    number: 3
  })), /*#__PURE__*/React.createElement(__ds_scope.SectionCard, {
    label: "Odometer reading"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      font: "var(--type-display-value)",
      color: "var(--text-body)"
    }
  }, "42,996 ", /*#__PURE__*/React.createElement("span", {
    style: {
      font: "400 16px var(--font-ui)",
      color: "var(--text-secondary)"
    }
  }, "mi"))), /*#__PURE__*/React.createElement(__ds_scope.AlertBanner, {
    kind: "warning",
    title: "Lube, oil & filter due at 43,000 mi \u2014 4 mi remaining"
  }), /*#__PURE__*/React.createElement(__ds_scope.SectionCard, {
    label: "Operator signature"
  }, /*#__PURE__*/React.createElement(__ds_scope.SignatureField, {
    signedName: signed ? operator : undefined,
    onTap: onSign
  })), completed && /*#__PURE__*/React.createElement(__ds_scope.AlertBanner, {
    kind: "info",
    title: "Checked out to " + operator + " — logged " + new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit"
    })
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      background: "#fff",
      borderTop: "1px solid #E2E2E2",
      padding: "10px 14px"
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.PrimaryButton, {
    fullWidth: true,
    disabled: !signed || completed,
    onClick: onComplete
  }, "Complete check out")));
}
Object.assign(__ds_scope, { CheckOutConfirm });
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/mobile/CheckOutConfirm.jsx", error: String((e && e.message) || e) }); }

// ui_kits/mobile/CheckOutScan.jsx
try { (() => {
function CheckOutScan({
  operator,
  vehicle,
  onScanOperator,
  onScanVehicle,
  onStart
}) {
  const ready = operator && vehicle;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      height: "100%",
      background: "var(--surface-app)"
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.AppNavBar, {
    title: "Check Out",
    subtitle: "Step 1 of 3 \xB7 Identify",
    height: 52,
    onBack: () => {}
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      overflow: "auto",
      padding: "12px 14px",
      display: "flex",
      flexDirection: "column",
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("div", {
    onClick: operator ? onScanVehicle : onScanOperator,
    style: {
      cursor: "pointer"
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.ScannerOverlay, {
    frame: operator ? "plate" : "square",
    status: operator ? "Scan vehicle — plate, VIN, or reg #" : "Scan CAC to identify operator",
    hint: "tap to simulate a scan",
    height: 200
  })), operator ? /*#__PURE__*/React.createElement(__ds_scope.EntityCard, {
    label: "Operator",
    title: operator
  }) : /*#__PURE__*/React.createElement(__ds_scope.EntityCard, {
    label: "Operator",
    title: "Scan CAC to identify",
    pending: true
  }), vehicle ? /*#__PURE__*/React.createElement(__ds_scope.EntityCard, {
    label: "Vehicle",
    title: vehicle,
    trailing: /*#__PURE__*/React.createElement(__ds_scope.StatusBadge, {
      status: "in"
    })
  }) : /*#__PURE__*/React.createElement(__ds_scope.EntityCard, {
    label: "Vehicle",
    title: "Scan plate / VIN / reg #",
    pending: true
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: "center"
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.TextLink, null, "Enter ID manually"))), /*#__PURE__*/React.createElement("div", {
    style: {
      background: "#fff",
      borderTop: "1px solid #E2E2E2",
      padding: "10px 14px"
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.PrimaryButton, {
    fullWidth: true,
    disabled: !ready,
    onClick: onStart
  }, "Start checklist")));
}
Object.assign(__ds_scope, { CheckOutScan });
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/mobile/CheckOutScan.jsx", error: String((e && e.message) || e) }); }

// ui_kits/web/FleetReport.jsx
try { (() => {
const VEHICLES = [{
  id: "09B12345",
  name: "09B12345 · Ford F-350 Crew",
  type: "Pickup 4×4",
  status: "in",
  to: "—",
  since: "—",
  odo: "42,996 mi",
  next: "LOF @ 43,000 · 4 mi",
  warn: true
}, {
  id: "09B12401",
  name: "09B12401 · Ford F-350 Crew",
  type: "Pickup 4×4",
  status: "out",
  to: "SrA K. Boyd",
  since: "today 07:15",
  odo: "58,110 mi",
  next: "Tire rotation @ 60,000"
}, {
  id: "09B12388",
  name: "09B12388 · Ford F-350 Utility",
  type: "Pickup 4×4",
  status: "maintDue",
  to: "—",
  since: "—",
  odo: "61,204 mi",
  next: "LOF overdue · 204 mi",
  danger: true
}, {
  id: "14K00218",
  name: "14K00218 · Toyota 8FGU25",
  type: "Forklift 5k",
  status: "out",
  to: "SSgt J. Ramirez",
  since: "today 09:42",
  odo: "1,284 hrs",
  next: "Hydraulic svc @ 1,400 hrs"
}, {
  id: "09B11902",
  name: "09B11902 · Chevy Silverado 2500",
  type: "Pickup",
  status: "blocked",
  to: "—",
  since: "—",
  odo: "33,450 mi",
  next: "Safety fail: tires (open)",
  danger: true
}, {
  id: "22G00071",
  name: "22G00071 · JLG 450AJ",
  type: "Aerial lift",
  status: "in",
  to: "—",
  since: "—",
  odo: "892 hrs",
  next: "Annual cert · 15 Mar 2027"
}];
const CHIP_STATUS = {
  In: "in",
  Out: "out",
  "Maint due": "maintDue",
  Discrepancy: "blocked"
};
function Hi({
  text,
  match
}) {
  if (!match) return text;
  const i = text.toLowerCase().indexOf(match.toLowerCase());
  if (i < 0) return text;
  return /*#__PURE__*/React.createElement("span", null, text.slice(0, i), /*#__PURE__*/React.createElement("span", {
    style: {
      background: "var(--sc-warning-tint)",
      fontWeight: 700
    }
  }, text.slice(i, i + match.length)), text.slice(i + match.length));
}
function FleetReport({
  onOpenMaintenance
}) {
  const [q, setQ] = React.useState("");
  const [chip, setChip] = React.useState("All");
  const rows = VEHICLES.filter(v => (chip === "All" || v.status === CHIP_STATUS[chip]) && (!q || (v.name + " " + v.type + " " + v.to).toLowerCase().includes(q.toLowerCase())));
  const grid = "1.4fr 1fr .8fr 1.2fr 1fr .9fr 1.3fr .9fr";
  const stat = (label, value, color) => /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      background: "#fff",
      borderRadius: 10,
      padding: "14px 18px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      font: "600 12px var(--font-ui)",
      color
    }
  }, label), /*#__PURE__*/React.createElement("div", {
    style: {
      font: "700 28px var(--font-ui)",
      color: "var(--text-body)"
    }
  }, value));
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: "var(--surface-app)",
      minHeight: "100%"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: "var(--accent-primary)",
      color: "#fff",
      height: 60,
      display: "flex",
      alignItems: "center",
      padding: "0 28px",
      gap: 18
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/sc_banner.png",
    alt: "SC Tech",
    style: {
      height: 22,
      filter: "brightness(0) invert(1)"
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      font: "600 15px var(--font-ui)",
      opacity: 0.85
    }
  }, "Vehicle Control"), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      font: "600 13px var(--font-ui)",
      background: "rgba(255,255,255,.15)",
      padding: "8px 16px",
      borderRadius: 6
    }
  }, "Maj T. Cole \u2014 VCO")), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "24px 28px",
      display: "flex",
      flexDirection: "column",
      gap: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 14
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      font: "700 24px var(--font-ui)",
      color: "var(--text-body)",
      flex: 1
    }
  }, "Fleet status"), /*#__PURE__*/React.createElement(__ds_scope.SecondaryButton, null, "\u2B07 Export CSV"), /*#__PURE__*/React.createElement(__ds_scope.PrimaryButton, {
    style: {
      height: 44,
      font: "600 13px var(--font-ui)",
      padding: "0 20px"
    }
  }, "\uFF0B Add vehicle")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 14
    }
  }, stat("TOTAL FLEET", 30, "var(--accent-primary)"), stat("CHECKED IN", 21, "var(--sc-success)"), stat("CHECKED OUT", 7, "var(--sc-out-text)"), stat("MAINTENANCE DUE", 2, "var(--sc-warning)"), stat("OPEN DISCREPANCIES", 3, "var(--status-critical, var(--sc-danger))")), /*#__PURE__*/React.createElement(__ds_scope.FilterBar, {
    query: q,
    onQueryChange: setQ,
    placeholder: "Filter by plate, reg #, type, or operator\u2026",
    chips: ["All", "In", "Out", "Maint due", "Discrepancy"],
    selectedChip: chip,
    onChipSelect: setChip
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      background: "#fff",
      borderRadius: 10,
      overflow: "hidden"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: grid,
      padding: "12px 18px",
      borderBottom: "2px solid #EEE",
      font: "600 12px var(--font-ui)",
      color: "var(--text-tertiary)",
      letterSpacing: ".04em"
    }
  }, /*#__PURE__*/React.createElement("span", null, "VEHICLE"), /*#__PURE__*/React.createElement("span", null, "TYPE"), /*#__PURE__*/React.createElement("span", null, "STATUS"), /*#__PURE__*/React.createElement("span", null, "CHECKED OUT TO"), /*#__PURE__*/React.createElement("span", null, "SINCE"), /*#__PURE__*/React.createElement("span", null, "ODOMETER"), /*#__PURE__*/React.createElement("span", null, "NEXT MAINTENANCE"), /*#__PURE__*/React.createElement("span", {
    style: {
      textAlign: "right"
    }
  }, "ACTIONS")), rows.map((v, i) => /*#__PURE__*/React.createElement("div", {
    key: v.id,
    style: {
      display: "grid",
      gridTemplateColumns: grid,
      alignItems: "center",
      padding: "13px 18px",
      borderBottom: "1px solid #EEE",
      font: "400 14px var(--font-ui)",
      color: "var(--text-body)",
      background: i % 2 ? "#FDFCF7" : "#fff"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 600
    }
  }, /*#__PURE__*/React.createElement(Hi, {
    text: v.name,
    match: q
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--text-secondary)"
    }
  }, /*#__PURE__*/React.createElement(Hi, {
    text: v.type,
    match: q
  })), /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement(__ds_scope.StatusBadge, {
    status: v.status,
    style: {
      font: "600 12px var(--font-ui)",
      padding: "4px 10px"
    }
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      color: v.to === "—" ? "var(--text-tertiary)" : "inherit"
    }
  }, /*#__PURE__*/React.createElement(Hi, {
    text: v.to,
    match: q
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--text-secondary)"
    }
  }, v.since), /*#__PURE__*/React.createElement("span", null, v.odo), /*#__PURE__*/React.createElement("span", {
    style: {
      color: v.danger ? "var(--status-critical, var(--sc-danger))" : v.warn ? "var(--sc-warning)" : "var(--text-secondary)",
      fontWeight: v.danger || v.warn ? 600 : 400
    }
  }, v.next), /*#__PURE__*/React.createElement("span", {
    style: {
      textAlign: "right"
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.TextLink, {
    style: {
      font: "600 13px var(--font-ui)"
    },
    onClick: () => onOpenMaintenance(v)
  }, "Maintenance \u203A")))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "12px 18px",
      font: "400 13px var(--font-ui)",
      color: "var(--text-tertiary)"
    }
  }, "Showing ", rows.length, " of 30 vehicles"))));
}
Object.assign(__ds_scope, { FleetReport });
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/web/FleetReport.jsx", error: String((e && e.message) || e) }); }

// ui_kits/web/MaintenanceModal.jsx
try { (() => {
function MaintenanceModal({
  vehicle,
  onClose
}) {
  if (!vehicle) return null;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: "fixed",
      inset: 0,
      background: "var(--overlay-scrim)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      zIndex: 10
    },
    onClick: onClose
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 760,
      maxWidth: "92%",
      background: "#fff",
      borderRadius: "var(--radius-modal)",
      boxShadow: "var(--shadow-modal)",
      overflow: "hidden"
    },
    onClick: e => e.stopPropagation()
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "20px 26px",
      borderBottom: "1px solid #EEE",
      display: "flex",
      alignItems: "center",
      gap: 14
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      font: "700 19px var(--font-ui)",
      color: "var(--text-body)"
    }
  }, "Maintenance schedule \u2014 ", vehicle.id), /*#__PURE__*/React.createElement("div", {
    style: {
      font: "400 13.5px var(--font-ui)",
      color: "var(--text-secondary)"
    }
  }, vehicle.type, " standard schedule \xB7 ", vehicle.odo)), /*#__PURE__*/React.createElement(__ds_scope.SecondaryButton, null, "Edit schedule"), /*#__PURE__*/React.createElement("button", {
    onClick: onClose,
    style: {
      width: 36,
      height: 36,
      borderRadius: 18,
      background: "var(--sc-bg)",
      color: "var(--text-secondary)",
      border: "none",
      fontSize: 16,
      cursor: "pointer"
    }
  }, "\u2715")), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "20px 26px",
      display: "flex",
      flexDirection: "column",
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      font: "600 12px var(--font-ui)",
      color: "var(--accent-primary)"
    }
  }, "UPCOMING"), /*#__PURE__*/React.createElement(__ds_scope.AlertBanner, {
    kind: "warning",
    title: "Lube, oil & filter",
    detail: "due at 43,000 mi \u2014 4 mi remaining",
    actionTitle: "Schedule now"
  }), /*#__PURE__*/React.createElement(__ds_scope.ListRow, {
    icon: "\u26ED",
    title: "Tire rotation",
    caption: "due at 45,500 mi \u2014 2,504 mi remaining \xB7 Oct 2026 est.",
    style: {
      border: "1px solid #EEE"
    }
  }), /*#__PURE__*/React.createElement(__ds_scope.ListRow, {
    icon: "\u2713",
    title: "Annual safety certification",
    caption: "due 15 Mar 2027 \u2014 calendar-based \xB7 238 days",
    style: {
      border: "1px solid #EEE"
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      font: "600 12px var(--font-ui)",
      color: "var(--accent-primary)",
      marginTop: 4
    }
  }, "HISTORY"), [["Lube, oil & filter", "38,020 mi", "02 Mar 2026"], ["Tire rotation + balance", "37,980 mi", "27 Feb 2026"]].map(([t, m, d]) => /*#__PURE__*/React.createElement("div", {
    key: t,
    style: {
      display: "flex",
      alignItems: "center",
      gap: 12,
      padding: "8px 4px",
      borderBottom: "1px solid var(--sc-border-soft)",
      font: "400 14px var(--font-ui)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--sc-success)",
      fontWeight: 700
    }
  }, "\u2713"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 600,
      color: "var(--text-body)",
      flex: 1
    }
  }, t), /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--text-secondary)"
    }
  }, m), /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--text-secondary)"
    }
  }, d), /*#__PURE__*/React.createElement(__ds_scope.TextLink, {
    style: {
      font: "600 13px var(--font-ui)"
    }
  }, "Record \u203A")))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "16px 26px",
      borderTop: "1px solid #EEE",
      display: "flex",
      justifyContent: "flex-end",
      gap: 10
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.SecondaryButton, {
    onClick: onClose
  }, "Close"), /*#__PURE__*/React.createElement(__ds_scope.PrimaryButton, {
    style: {
      height: 44,
      font: "600 14px var(--font-ui)",
      padding: "0 20px"
    }
  }, "Open vehicle detail"))));
}
Object.assign(__ds_scope, { MaintenanceModal });
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/web/MaintenanceModal.jsx", error: String((e && e.message) || e) }); }

// components/display/StatusBanner.jsx
try { (() => {
function StatusBanner({
  icon,
  children,
  onClick,
  style
}) {
  return /*#__PURE__*/React.createElement("button", {
    onClick: onClick,
    style: {
      display: "flex",
      alignItems: "center",
      gap: 8,
      minWidth: 0,
      minHeight: "var(--min-hit-target)",
      padding: "0 12px",
      background: "var(--sc-gold)",
      color: "var(--sc-gold-text, #3d2a00)",
      border: "none",
      borderRadius: "var(--radius-chip)",
      font: "600 13.5px/1.2 var(--font-ui)",
      cursor: "pointer",
      ...style
    }
  }, icon && /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      fontSize: 12,
      flex: "none"
    }
  }, icon), /*#__PURE__*/React.createElement("span", {
    style: {
      whiteSpace: "nowrap",
      overflow: "hidden",
      textOverflow: "ellipsis"
    }
  }, children), /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      flex: "none",
      opacity: 0.8
    }
  }, "\u203A"));
}
Object.assign(__ds_scope, { StatusBanner });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/display/StatusBanner.jsx", error: String((e && e.message) || e) }); }

__ds_ns.PrimaryButton = __ds_scope.PrimaryButton;

__ds_ns.RowActionButton = __ds_scope.RowActionButton;

__ds_ns.SecondaryButton = __ds_scope.SecondaryButton;

__ds_ns.TextLink = __ds_scope.TextLink;

__ds_ns.PhotoAdd = __ds_scope.PhotoAdd;

__ds_ns.PhotoThumb = __ds_scope.PhotoThumb;

__ds_ns.ScannerOverlay = __ds_scope.ScannerOverlay;

__ds_ns.EntityCard = __ds_scope.EntityCard;

__ds_ns.ListRow = __ds_scope.ListRow;

__ds_ns.SectionCard = __ds_scope.SectionCard;

__ds_ns.AlertBanner = __ds_scope.AlertBanner;

__ds_ns.SafetyTag = __ds_scope.SafetyTag;

__ds_ns.StatusBadge = __ds_scope.StatusBadge;

__ds_ns.StepDot = __ds_scope.StepDot;

__ds_ns.StatusBanner = __ds_scope.StatusBanner;

__ds_ns.ChecklistToggle = __ds_scope.ChecklistToggle;

__ds_ns.FilterBar = __ds_scope.FilterBar;

__ds_ns.FilterSelect = __ds_scope.FilterSelect;

__ds_ns.SignatureField = __ds_scope.SignatureField;

__ds_ns.AppNavBar = __ds_scope.AppNavBar;

__ds_ns.CheckOutChecklist = __ds_scope.CheckOutChecklist;

__ds_ns.CheckOutConfirm = __ds_scope.CheckOutConfirm;

__ds_ns.CheckOutScan = __ds_scope.CheckOutScan;

__ds_ns.FleetReport = __ds_scope.FleetReport;

__ds_ns.MaintenanceModal = __ds_scope.MaintenanceModal;

})();
