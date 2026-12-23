import { useState } from "react";
import { createRoot } from "react-dom/client";
import { Alert, AlertTitle, AlertDescription, Badge, Button, Checkbox, Input, Textarea, Select } from "./ui.js";
import { Field, FieldLabel, FieldTitle, FieldDescription, FieldError } from "./ui.js";
import { FieldContent, FieldGroup, FieldSet, FieldLegend } from "./ui.js";
import { Card, CardHeader, CardTitle, CardDescription, CardFooter } from "./ui.js";
import { Dialog, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "./ui.js";
import { SegmentedControl } from "./ui.js";

// live demos for the josemi/design documentation page
// each demo is rendered into the element with the matching [data-demo] attribute

// small icon used in the alert demo
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
const InfoIcon = () => /*#__PURE__*/_jsxs("svg", {
  width: "1em",
  height: "1em",
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: "2",
  strokeLinecap: "round",
  "aria-hidden": "true",
  children: [/*#__PURE__*/_jsx("circle", {
    cx: "12",
    cy: "12",
    r: "9"
  }), /*#__PURE__*/_jsx("path", {
    d: "M12 11v5M12 8h.01"
  })]
});
const AlertDemo = () => /*#__PURE__*/_jsxs("div", {
  className: "w-full flex flex-col gap-2",
  children: [/*#__PURE__*/_jsxs(Alert, {
    icon: /*#__PURE__*/_jsx(InfoIcon, {}),
    children: [/*#__PURE__*/_jsx(AlertTitle, {
      children: "Heads up!"
    }), /*#__PURE__*/_jsx(AlertDescription, {
      children: "You can use a title and a description to give more context to the alert."
    })]
  }), /*#__PURE__*/_jsxs(Alert, {
    variant: "error",
    children: [/*#__PURE__*/_jsx(AlertTitle, {
      children: "Unable to save your changes"
    }), /*#__PURE__*/_jsx(AlertDescription, {
      children: "Check your connection and try again."
    })]
  }), /*#__PURE__*/_jsx(Alert, {
    text: "This is a default alert."
  }), /*#__PURE__*/_jsx(Alert, {
    variant: "info",
    text: "This is an info alert."
  }), /*#__PURE__*/_jsx(Alert, {
    variant: "success",
    text: "Your changes have been saved."
  }), /*#__PURE__*/_jsx(Alert, {
    variant: "warning",
    text: "Your session will expire soon."
  }), /*#__PURE__*/_jsx(Alert, {
    variant: "error",
    text: "Something went wrong."
  })]
});
const BadgeDemo = () => /*#__PURE__*/_jsxs("div", {
  className: "flex flex-wrap items-center gap-2",
  children: [/*#__PURE__*/_jsx(Badge, {
    children: "Primary"
  }), /*#__PURE__*/_jsx(Badge, {
    variant: "secondary",
    children: "Secondary"
  }), /*#__PURE__*/_jsx(Badge, {
    variant: "info",
    children: "Info"
  }), /*#__PURE__*/_jsx(Badge, {
    variant: "success",
    children: "Success"
  }), /*#__PURE__*/_jsx(Badge, {
    variant: "warning",
    children: "Warning"
  }), /*#__PURE__*/_jsx(Badge, {
    variant: "error",
    children: "Error"
  })]
});
const ButtonDemo = () => /*#__PURE__*/_jsxs("div", {
  className: "w-full flex flex-col gap-4",
  children: [/*#__PURE__*/_jsxs("div", {
    className: "flex flex-wrap items-center gap-2",
    children: [/*#__PURE__*/_jsx(Button, {
      variant: "primary",
      children: "Primary"
    }), /*#__PURE__*/_jsx(Button, {
      variant: "secondary",
      children: "Secondary"
    }), /*#__PURE__*/_jsx(Button, {
      variant: "destructive",
      children: "Destructive"
    }), /*#__PURE__*/_jsx(Button, {
      disabled: true,
      children: "Disabled"
    })]
  }), /*#__PURE__*/_jsxs("div", {
    className: "flex flex-wrap items-center gap-2",
    children: [/*#__PURE__*/_jsx(Button, {
      size: "sm",
      children: "Small"
    }), /*#__PURE__*/_jsx(Button, {
      size: "md",
      children: "Medium"
    }), /*#__PURE__*/_jsx(Button, {
      size: "lg",
      children: "Large"
    })]
  })]
});
const InputDemo = () => {
  const [value, setValue] = useState("");
  return /*#__PURE__*/_jsxs("div", {
    className: "w-full max-w-sm flex flex-col gap-4",
    children: [/*#__PURE__*/_jsxs(Field, {
      children: [/*#__PURE__*/_jsx(FieldLabel, {
        htmlFor: "demo-input-name",
        children: "Name"
      }), /*#__PURE__*/_jsx(Input, {
        id: "demo-input-name",
        placeholder: "Your name",
        value: value,
        onChange: event => setValue(event.target.value)
      })]
    }), /*#__PURE__*/_jsxs(Field, {
      children: [/*#__PURE__*/_jsx(FieldLabel, {
        htmlFor: "demo-input-disabled",
        children: "Disabled"
      }), /*#__PURE__*/_jsx(Input, {
        id: "demo-input-disabled",
        placeholder: "Disabled input",
        disabled: true
      })]
    })]
  });
};
const TextareaDemo = () => /*#__PURE__*/_jsxs(Field, {
  className: "max-w-sm",
  children: [/*#__PURE__*/_jsx(FieldLabel, {
    htmlFor: "demo-textarea",
    children: "Message"
  }), /*#__PURE__*/_jsx(Textarea, {
    id: "demo-textarea",
    placeholder: "Write your message here"
  })]
});
const SelectDemo = () => {
  const [value, setValue] = useState("en");
  return /*#__PURE__*/_jsxs(Field, {
    className: "max-w-sm",
    children: [/*#__PURE__*/_jsx(FieldLabel, {
      htmlFor: "demo-select",
      children: "Language"
    }), /*#__PURE__*/_jsx(Select, {
      id: "demo-select",
      value: value,
      onChange: event => setValue(event.target.value),
      options: [{
        value: "en",
        text: "English"
      }, {
        value: "es",
        text: "Spanish"
      }, {
        value: "fr",
        text: "French",
        disabled: true
      }]
    })]
  });
};
const CheckboxDemo = () => {
  const [accepted, setAccepted] = useState(false);
  return /*#__PURE__*/_jsxs(FieldGroup, {
    className: "max-w-sm",
    children: [/*#__PURE__*/_jsxs(Field, {
      orientation: "horizontal",
      children: [/*#__PURE__*/_jsx(Checkbox, {
        id: "demo-checkbox-terms",
        checked: accepted,
        onChange: event => setAccepted(event.target.checked)
      }), /*#__PURE__*/_jsx(FieldLabel, {
        htmlFor: "demo-checkbox-terms",
        children: "Accept terms and conditions"
      })]
    }), /*#__PURE__*/_jsxs(Field, {
      orientation: "horizontal",
      children: [/*#__PURE__*/_jsx(Checkbox, {
        id: "demo-checkbox-newsletter",
        defaultChecked: true
      }), /*#__PURE__*/_jsxs(FieldContent, {
        children: [/*#__PURE__*/_jsx(FieldLabel, {
          htmlFor: "demo-checkbox-newsletter",
          children: "Subscribe to the newsletter"
        }), /*#__PURE__*/_jsx(FieldDescription, {
          children: "Receive an email when a new post is published."
        })]
      })]
    }), /*#__PURE__*/_jsxs(Field, {
      orientation: "horizontal",
      children: [/*#__PURE__*/_jsx(Checkbox, {
        id: "demo-checkbox-disabled",
        disabled: true
      }), /*#__PURE__*/_jsx(FieldLabel, {
        htmlFor: "demo-checkbox-disabled",
        children: "Disabled"
      })]
    })]
  });
};
const FieldDemo = () => {
  const [email, setEmail] = useState("hello@");
  const invalid = !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email);
  return /*#__PURE__*/_jsxs("div", {
    className: "w-full max-w-sm flex flex-col gap-6",
    children: [/*#__PURE__*/_jsxs(Field, {
      children: [/*#__PURE__*/_jsx(FieldLabel, {
        htmlFor: "demo-field-username",
        children: "Username"
      }), /*#__PURE__*/_jsx(Input, {
        id: "demo-field-username",
        placeholder: "josemi"
      }), /*#__PURE__*/_jsx(FieldDescription, {
        children: "Choose a unique username for your account."
      })]
    }), /*#__PURE__*/_jsxs(Field, {
      children: [/*#__PURE__*/_jsx(FieldLabel, {
        htmlFor: "demo-field-email",
        children: "Email"
      }), /*#__PURE__*/_jsx(Input, {
        id: "demo-field-email",
        type: "email",
        value: email,
        "aria-invalid": invalid,
        onChange: event => setEmail(event.target.value)
      }), invalid && /*#__PURE__*/_jsx(FieldError, {
        children: "Enter a valid email address."
      })]
    })]
  });
};
const FieldSetDemo = () => /*#__PURE__*/_jsxs(FieldSet, {
  className: "max-w-sm",
  children: [/*#__PURE__*/_jsx(FieldLegend, {
    children: "Notifications"
  }), /*#__PURE__*/_jsx(FieldDescription, {
    children: "Choose how you want to be notified."
  }), /*#__PURE__*/_jsxs(FieldGroup, {
    className: "gap-3",
    children: [/*#__PURE__*/_jsxs(Field, {
      orientation: "horizontal",
      children: [/*#__PURE__*/_jsx(Checkbox, {
        id: "demo-fieldset-email",
        defaultChecked: true
      }), /*#__PURE__*/_jsx(FieldLabel, {
        htmlFor: "demo-fieldset-email",
        children: "Email"
      })]
    }), /*#__PURE__*/_jsxs(Field, {
      orientation: "horizontal",
      children: [/*#__PURE__*/_jsx(Checkbox, {
        id: "demo-fieldset-push"
      }), /*#__PURE__*/_jsx(FieldLabel, {
        htmlFor: "demo-fieldset-push",
        children: "Push notifications"
      })]
    }), /*#__PURE__*/_jsxs(Field, {
      orientation: "horizontal",
      children: [/*#__PURE__*/_jsx(Checkbox, {
        id: "demo-fieldset-sms"
      }), /*#__PURE__*/_jsx(FieldLabel, {
        htmlFor: "demo-fieldset-sms",
        children: "SMS"
      })]
    })]
  })]
});
const CardDemo = () => /*#__PURE__*/_jsxs(Card, {
  className: "w-full max-w-sm",
  children: [/*#__PURE__*/_jsxs(CardHeader, {
    children: [/*#__PURE__*/_jsx(CardTitle, {
      children: "Create project"
    }), /*#__PURE__*/_jsx(CardDescription, {
      children: "Deploy your new project in one click."
    })]
  }), /*#__PURE__*/_jsxs(Field, {
    children: [/*#__PURE__*/_jsx(FieldLabel, {
      htmlFor: "demo-card-name",
      children: "Name"
    }), /*#__PURE__*/_jsx(Input, {
      id: "demo-card-name",
      placeholder: "Name of your project"
    })]
  }), /*#__PURE__*/_jsxs(CardFooter, {
    children: [/*#__PURE__*/_jsx(Button, {
      variant: "secondary",
      children: "Cancel"
    }), /*#__PURE__*/_jsx(Button, {
      children: "Create"
    })]
  })]
});
const DialogDemo = () => {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("Josemi");
  return /*#__PURE__*/_jsxs("div", {
    children: [/*#__PURE__*/_jsx(Button, {
      onClick: () => setOpen(true),
      children: "Edit profile"
    }), /*#__PURE__*/_jsxs(Dialog, {
      open: open,
      onClose: () => setOpen(false),
      children: [/*#__PURE__*/_jsxs(DialogHeader, {
        children: [/*#__PURE__*/_jsx(DialogTitle, {
          children: "Edit profile"
        }), /*#__PURE__*/_jsx(DialogDescription, {
          children: "Make changes to your profile here. Click save when you are done."
        })]
      }), /*#__PURE__*/_jsxs(Field, {
        children: [/*#__PURE__*/_jsx(FieldLabel, {
          htmlFor: "demo-dialog-name",
          children: "Name"
        }), /*#__PURE__*/_jsx(Input, {
          id: "demo-dialog-name",
          value: name,
          onChange: event => setName(event.target.value)
        })]
      }), /*#__PURE__*/_jsxs(DialogFooter, {
        children: [/*#__PURE__*/_jsx(Button, {
          variant: "secondary",
          onClick: () => setOpen(false),
          children: "Cancel"
        }), /*#__PURE__*/_jsx(Button, {
          onClick: () => setOpen(false),
          children: "Save changes"
        })]
      })]
    })]
  });
};
const SegmentedControlDemo = () => {
  const [language, setLanguage] = useState("en");
  const [speak, setSpeak] = useState(true);
  return /*#__PURE__*/_jsxs("div", {
    className: "w-full max-w-sm flex flex-col gap-4",
    children: [/*#__PURE__*/_jsxs(Field, {
      children: [/*#__PURE__*/_jsx(FieldTitle, {
        children: "Language"
      }), /*#__PURE__*/_jsx(SegmentedControl, {
        value: language,
        onChange: setLanguage,
        items: [{
          value: "en",
          text: "English"
        }, {
          value: "es",
          text: "Spanish"
        }]
      })]
    }), /*#__PURE__*/_jsxs(Field, {
      children: [/*#__PURE__*/_jsx(FieldTitle, {
        children: "Speak numbers"
      }), /*#__PURE__*/_jsx(SegmentedControl, {
        value: speak,
        onChange: setSpeak,
        items: [{
          value: true,
          text: "On"
        }, {
          value: false,
          text: "Off"
        }]
      })]
    })]
  });
};
export const demos = {
  "alert": AlertDemo,
  "badge": BadgeDemo,
  "button": ButtonDemo,
  "input": InputDemo,
  "textarea": TextareaDemo,
  "select": SelectDemo,
  "checkbox": CheckboxDemo,
  "field": FieldDemo,
  "field-set": FieldSetDemo,
  "card": CardDemo,
  "dialog": DialogDemo,
  "segmented-control": SegmentedControlDemo
};

// render all demos found in the provided root element
export const mount = (root = document) => {
  root.querySelectorAll("[data-demo]").forEach(element => {
    const Demo = demos[element.dataset.demo || ""];
    if (Demo) {
      createRoot(element).render(/*#__PURE__*/_jsx(Demo, {}));
    }
  });
};