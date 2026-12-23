import { createContext, useContext, useEffect, useId, useRef } from "react";
import { createPortal } from "react-dom";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// classes that conflict with each other: gap, padding and margin (including their axis/side variants)
// and background color, with their modifiers (e.g. "sm:p-6" only conflicts with other "sm:p-*" classes)
const CONFLICT_REGEX = /^((?:[a-z0-9-]+:)*)(gap-x|gap-y|gap|p[xytrbl]?|m[xytrbl]?|bg)-.+$/;

// remove the classes overridden by a later class of the same group (and the exact duplicates)
const dedupeClassNames = names => {
  const seen = new Set();
  return names.slice().reverse().filter(name => {
    const match = name.match(CONFLICT_REGEX);
    const key = match ? match[1] + match[2] : name;
    if (seen.has(key)) {
      return false;
    }
    seen.add(key);
    return true;
  }).reverse();
};

// utility to join classnames. When two classes conflict (e.g. "gap-6" and "gap-2"), the last one wins
export const cn = (...args) => {
  const names = (args || []).map(item => {
    if (typeof item === "string") {
      return item.split(" ").filter(value => !!value);
    } else if (!!item && Array.isArray(item)) {
      return item.filter(value => typeof value === "string" && !!value);
    } else if (!!item && typeof item === "object") {
      return Object.keys(item || {}).filter(key => !!item[key]);
    }
    // Over value --> return an empty array
    return [];
  });
  const classNames = names.flat().flatMap(name => name.split(" ")).filter(name => !!name);
  return dedupeClassNames(classNames).join(" ");
};
// @description: simple alert component
// @param {object} props React props
// @param {string} [props.className] additional class names
// @param {string} [props.variant] alert variant ("default", "info", "warning", "error" or "success")
// @param {ReactNode} [props.icon] icon component
// @param {string} [props.iconClassName] custom class name for the icon container
// @param {string} [props.text] alert text
// @param {ReactNode} [props.children] alert children (overrides text), e.g. an AlertTitle and an AlertDescription
export const Alert = ({
  className,
  variant,
  icon,
  iconClassName,
  text,
  children,
  ...props
}) => {
  const alertClassName = cn({
    "rounded-xl border-1 p-3 flex gap-2 items-start": true,
    "bg-card text-card-foreground border-border": !variant || variant === "default",
    "bg-info text-info-foreground border-info": variant === "info",
    "bg-warning text-warning-foreground border-warning": variant === "warning",
    "bg-destructive text-destructive-foreground border-destructive": variant === "error",
    "bg-success text-success-foreground border-success": variant === "success"
  }, className);
  return /*#__PURE__*/_jsxs("div", {
    "data-testid": "ui:alert",
    role: "alert",
    className: alertClassName,
    ...props,
    children: [icon && /*#__PURE__*/_jsx("div", {
      className: cn("shrink-0 flex items-center text-lg leading-none", iconClassName),
      children: icon
    }), /*#__PURE__*/_jsx("div", {
      className: "w-full min-w-0 flex flex-col gap-1 text-sm leading-tight",
      children: children || text
    })]
  });
};
// @description title of the alert
// @param {object} props React props
// @param {string} [props.className] custom class for the title
export const AlertTitle = ({
  className,
  ...otherProps
}) => /*#__PURE__*/_jsx("div", {
  "data-testid": "ui:alert-title",
  className: cn("font-medium", className),
  ...otherProps
});

// @description description of the alert, displayed below the title
// @param {object} props React props
// @param {string} [props.className] custom class for the description
export const AlertDescription = ({
  className,
  ...otherProps
}) => /*#__PURE__*/_jsx("div", {
  "data-testid": "ui:alert-description",
  className: cn("opacity-80", className),
  ...otherProps
});
// @description badge component, to display a small status or label
// @param {object} props React props
// @param {string} [props.className] custom class for the badge
// @param {string} [props.variant] badge variant ("primary", "secondary", "info", "success", "warning" or "error")
export const Badge = ({
  className,
  variant = "primary",
  ...otherProps
}) => /*#__PURE__*/_jsx("span", {
  "data-testid": "ui:badge",
  className: cn({
    "inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium leading-none whitespace-nowrap select-none": true,
    "bg-primary text-primary-foreground": variant === "primary",
    "bg-secondary text-secondary-foreground": variant === "secondary",
    "bg-info text-info-foreground": variant === "info",
    "bg-success text-success-foreground": variant === "success",
    "bg-warning text-warning-foreground": variant === "warning",
    "bg-destructive text-destructive-foreground": variant === "error"
  }, className),
  ...otherProps
});
// @description button component
// @param {object} props React props to configure the button
// @param {string} [props.className] custom class for the button
// @param {boolean} [props.disabled] display the button as disabled
// @param {string} [props.variant] variant of the button ("primary", "secondary" or "destructive")
// @param {string} [props.size] size of the button ("sm", "md" or "lg")
export const Button = ({
  className,
  disabled,
  variant = "primary",
  size = "md",
  type = "button",
  ...otherProps
}) => /*#__PURE__*/_jsx("button", {
  "data-testid": "ui:button",
  type: type,
  disabled: !!disabled,
  className: cn({
    "flex items-center justify-center gap-2 select-none font-medium border-0": true,
    "px-3 py-1 rounded-md text-xs": size === "sm",
    "px-4 py-2 rounded-lg text-sm": size === "md",
    "px-6 py-3 rounded-xl text-base": size === "lg",
    "bg-primary text-primary-foreground": variant === "primary",
    "bg-secondary text-secondary-foreground": variant === "secondary",
    "bg-destructive text-destructive-foreground": variant === "destructive",
    "cursor-pointer hover:opacity-90": !disabled,
    "opacity-60 cursor-not-allowed": disabled
  }, className),
  ...otherProps
});

// shared styles for form fields (input, textarea and select)
// note: input and select also have a fixed height, as empty date/time inputs have no height in iOS Safari
const fieldClassName = disabled => cn({
  "w-full rounded-lg p-2 border-1 border-border bg-input text-foreground text-sm": true,
  "opacity-60 cursor-not-allowed": !!disabled
});
// @description input component
// @param {object} props React props
// @param {string} [props.className] custom class for the input
// @param {boolean} [props.disabled] display the input as disabled
export const Input = ({
  className,
  disabled,
  ...otherProps
}) => /*#__PURE__*/_jsx("input", {
  "data-testid": "ui:input",
  disabled: !!disabled,
  className: cn(fieldClassName(disabled), "h-10", className),
  ...otherProps
});
// @description textarea component
// @param {object} props React props
// @param {string} [props.className] custom class for the textarea
// @param {boolean} [props.disabled] display the textarea as disabled
export const Textarea = ({
  className,
  disabled,
  rows = 3,
  ...otherProps
}) => /*#__PURE__*/_jsx("textarea", {
  "data-testid": "ui:textarea",
  rows: rows,
  disabled: !!disabled,
  className: cn(fieldClassName(disabled), className),
  ...otherProps
});
// @description native select component
// @param {object} props React props
// @param {string} [props.className] custom class for the select
// @param {boolean} [props.disabled] display the select as disabled
// @param {array} [props.options] list of options to render ({value, text, disabled}). Ignored if children are provided
export const Select = ({
  className,
  disabled,
  options,
  children,
  ...otherProps
}) => /*#__PURE__*/_jsx("select", {
  "data-testid": "ui:select",
  disabled: !!disabled,
  className: cn(fieldClassName(disabled), "h-10", {
    "cursor-pointer": !disabled
  }, className),
  ...otherProps,
  children: children || (options || []).map(option => /*#__PURE__*/_jsx("option", {
    value: option.value,
    disabled: option.disabled,
    children: option.text
  }, option.value))
});
// @description native checkbox, colored with the primary color of the theme
// @param {object} props React props
// @param {string} [props.className] custom class for the checkbox
// @param {boolean} [props.disabled] display the checkbox as disabled
export const Checkbox = ({
  className,
  disabled,
  style,
  ...otherProps
}) => /*#__PURE__*/_jsx("input", {
  "data-testid": "ui:checkbox",
  type: "checkbox",
  disabled: !!disabled,
  className: cn({
    "shrink-0 w-4 h-4 m-0": true,
    "cursor-pointer": !disabled,
    "opacity-60 cursor-not-allowed": !!disabled
  }, className),
  style: {
    accentColor: "var(--primary)",
    ...style
  },
  ...otherProps
});
// @description field container, to group a form control with its label, description and error
// @param {object} props React props
// @param {string} [props.className] custom class for the field
// @param {string} [props.orientation] "vertical" (default) stacks the children, "horizontal" places them in a row (for checkboxes)
export const Field = ({
  className,
  orientation = "vertical",
  ...otherProps
}) => /*#__PURE__*/_jsx("div", {
  "data-testid": "ui:field",
  role: "group",
  "data-orientation": orientation,
  className: cn({
    "w-full flex gap-2": true,
    "flex-col": orientation === "vertical",
    "flex-row items-start gap-3": orientation === "horizontal"
  }, className),
  ...otherProps
});
// @description content of a horizontal field, to stack the label and the description next to the control
// @param {object} props React props
// @param {string} [props.className] custom class for the content
export const FieldContent = ({
  className,
  ...otherProps
}) => /*#__PURE__*/_jsx("div", {
  "data-testid": "ui:field-content",
  className: cn("w-full flex flex-col gap-1", className),
  ...otherProps
});

// @description group of fields, stacked vertically
// @param {object} props React props
// @param {string} [props.className] custom class for the group (e.g. "gap-2" to change the gap between the fields)
export const FieldGroup = ({
  className,
  ...otherProps
}) => /*#__PURE__*/_jsx("div", {
  "data-testid": "ui:field-group",
  className: cn("w-full flex flex-col gap-4", className),
  ...otherProps
});
// @description set of related fields (native fieldset), titled with a FieldLegend
// @param {object} props React props
// @param {string} [props.className] custom class for the fieldset
export const FieldSet = ({
  className,
  ...otherProps
}) => /*#__PURE__*/_jsx("fieldset", {
  "data-testid": "ui:field-set",
  className: cn("w-full min-w-0 flex flex-col gap-4 border-0 p-0 m-0", className),
  ...otherProps
});
// @description title of a FieldSet (native legend)
// @param {object} props React props
// @param {string} [props.className] custom class for the legend
export const FieldLegend = ({
  className,
  ...otherProps
}) => /*#__PURE__*/_jsx("legend", {
  "data-testid": "ui:field-legend",
  className: cn("p-0 mb-1 text-base font-medium text-foreground", className),
  ...otherProps
});
// @description label of a field, linked to the form control with the htmlFor prop
// @param {object} props React props
// @param {string} [props.className] custom class for the label
export const FieldLabel = ({
  className,
  ...otherProps
}) => /*#__PURE__*/_jsx("label", {
  "data-testid": "ui:field-label",
  className: cn("block select-none text-sm font-medium leading-none text-foreground", className),
  ...otherProps
});

// @description title of a field, for fields whose control can not be linked to a label
// @param {object} props React props
// @param {string} [props.className] custom class for the title
export const FieldTitle = ({
  className,
  ...otherProps
}) => /*#__PURE__*/_jsx("div", {
  "data-testid": "ui:field-title",
  className: cn("select-none text-sm font-medium leading-none text-foreground", className),
  ...otherProps
});

// @description helper text of a field
// @param {object} props React props
// @param {string} [props.className] custom class for the description
export const FieldDescription = ({
  className,
  ...otherProps
}) => /*#__PURE__*/_jsx("div", {
  "data-testid": "ui:field-description",
  className: cn("text-sm leading-tight text-muted-foreground", className),
  ...otherProps
});

// @description validation error of a field
// @param {object} props React props
// @param {string} [props.className] custom class for the error
export const FieldError = ({
  className,
  ...otherProps
}) => /*#__PURE__*/_jsx("div", {
  "data-testid": "ui:field-error",
  role: "alert",
  className: cn("text-sm leading-tight text-destructive", className),
  ...otherProps
});
// @description card container
// @param {object} props React props
// @param {string} [props.className] custom class for the card
export const Card = ({
  className,
  ...otherProps
}) => /*#__PURE__*/_jsx("div", {
  "data-testid": "ui:card",
  className: cn("flex flex-col gap-4 p-6 rounded-xl border-1 border-border bg-card text-card-foreground", className),
  ...otherProps
});

// @description card header, to wrap the title and the description of the card
export const CardHeader = ({
  className,
  ...otherProps
}) => /*#__PURE__*/_jsx("div", {
  className: cn("flex flex-col gap-1", className),
  ...otherProps
});

// @description card title
export const CardTitle = ({
  className,
  ...otherProps
}) => /*#__PURE__*/_jsx("div", {
  className: cn("font-bold text-lg leading-none", className),
  ...otherProps
});

// @description card description
export const CardDescription = ({
  className,
  ...otherProps
}) => /*#__PURE__*/_jsx("div", {
  className: cn("text-sm text-muted-foreground", className),
  ...otherProps
});

// @description card footer, to place the actions of the card
export const CardFooter = ({
  className,
  ...otherProps
}) => /*#__PURE__*/_jsx("div", {
  className: cn("flex items-center justify-end gap-2", className),
  ...otherProps
});
const DialogContext = /*#__PURE__*/createContext({
  titleId: "",
  descriptionId: ""
});
// @description modal dialog, rendered in a portal on top of the page
// @param {object} props React props
// @param {string} [props.className] custom class for the content of the dialog
// @param {boolean} props.open display the dialog
// @param {function} [props.onClose] called when the user requests to close the dialog (escape, overlay or close button)
// @param {boolean} [props.showCloseButton] display the close button in the top right corner (default true)
export const Dialog = ({
  className,
  open,
  onClose,
  showCloseButton = true,
  children,
  ...otherProps
}) => {
  const contentRef = useRef(null);
  const onCloseRef = useRef(onClose);
  const id = useId();
  const context = {
    titleId: `${id}-title`,
    descriptionId: `${id}-description`
  };
  onCloseRef.current = onClose;

  // while open: lock the page scroll, close on escape and move the focus into the dialog
  useEffect(() => {
    if (!open) {
      return;
    }
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    const handleKeyDown = event => {
      if (event.key === "Escape") {
        onCloseRef.current?.();
      }
    };
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);
    contentRef.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      previousFocus?.focus?.();
    };
  }, [open]);
  if (!open) {
    return null;
  }
  return /*#__PURE__*/createPortal(/*#__PURE__*/_jsx(DialogContext.Provider, {
    value: context,
    children: /*#__PURE__*/_jsxs("div", {
      className: "fixed top-0 left-0 w-full h-full z-50 flex items-center justify-center p-4",
      children: [/*#__PURE__*/_jsx("div", {
        "data-testid": "ui:dialog-overlay",
        className: "absolute top-0 left-0 w-full h-full bg-foreground opacity-50",
        onClick: () => onClose?.()
      }), /*#__PURE__*/_jsxs("div", {
        ref: contentRef,
        "data-testid": "ui:dialog",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": context.titleId,
        "aria-describedby": context.descriptionId,
        tabIndex: -1,
        className: cn("relative w-full max-w-lg max-h-full overflow-y-auto flex flex-col gap-4 p-6 rounded-xl border-1 border-border bg-popover text-popover-foreground shadow-lg outline-none", className),
        ...otherProps,
        children: [children, showCloseButton && /*#__PURE__*/_jsx("button", {
          type: "button",
          "aria-label": "Close",
          className: "absolute top-0 right-0 mt-4 mr-4 flex items-center p-1 rounded-md border-0 bg-transparent text-current cursor-pointer opacity-60 hover:opacity-100",
          onClick: () => onClose?.(),
          children: /*#__PURE__*/_jsx("svg", {
            className: "w-4 h-4",
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            "aria-hidden": "true",
            children: /*#__PURE__*/_jsx("path", {
              d: "M18 6L6 18M6 6l12 12"
            })
          })
        })]
      })]
    })
  }), document.body);
};
// @description dialog header, to wrap the title and the description of the dialog
export const DialogHeader = ({
  className,
  ...otherProps
}) => /*#__PURE__*/_jsx("div", {
  className: cn("flex flex-col gap-2 pr-6", className),
  ...otherProps
});

// @description dialog title, used as the accessible name of the dialog
export const DialogTitle = ({
  className,
  ...otherProps
}) => /*#__PURE__*/_jsx("div", {
  id: useContext(DialogContext).titleId,
  className: cn("font-bold text-lg leading-none", className),
  ...otherProps
});

// @description dialog description, used as the accessible description of the dialog
export const DialogDescription = ({
  className,
  ...otherProps
}) => /*#__PURE__*/_jsx("div", {
  id: useContext(DialogContext).descriptionId,
  className: cn("text-sm text-muted-foreground", className),
  ...otherProps
});

// @description dialog footer, to place the actions of the dialog
export const DialogFooter = ({
  className,
  ...otherProps
}) => /*#__PURE__*/_jsx("div", {
  className: cn("flex flex-col-reverse sm:flex-row sm:justify-end gap-2", className),
  ...otherProps
});
// @description segmented control to pick a single value from a small list of options
// @param {object} props React props
// @param {string} [props.className] custom class for the container
// @param {array} props.items list of items ({value, text, disabled})
// @param {any} props.value current selected value
// @param {boolean} [props.disabled] disable all the items
// @param {function} [props.onChange] called with the new value when an item is selected
export const SegmentedControl = ({
  className,
  items,
  value,
  disabled,
  onChange
}) => /*#__PURE__*/_jsx("div", {
  "data-testid": "ui:segmented-control",
  role: "radiogroup",
  className: cn("flex items-center gap-1 p-1 rounded-lg bg-secondary", className),
  children: items.map(item => {
    const active = item.value === value;
    const itemDisabled = !!disabled || !!item.disabled;
    return /*#__PURE__*/_jsx("button", {
      type: "button",
      role: "radio",
      "aria-checked": active,
      disabled: itemDisabled,
      className: cn({
        "w-full flex items-center justify-center px-3 py-1 rounded-md text-sm font-medium border-0 select-none": true,
        "bg-primary text-primary-foreground": active,
        "bg-transparent text-secondary-foreground": !active,
        "cursor-pointer hover:opacity-80": !active && !itemDisabled,
        "opacity-60 cursor-not-allowed": itemDisabled
      }),
      onClick: () => !active && onChange?.(item.value),
      children: item.text
    }, String(item.value));
  })
});