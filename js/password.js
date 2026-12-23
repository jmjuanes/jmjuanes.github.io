import { useEffect, useId, useRef, useState } from "react";
import { Badge, Button, Card, Checkbox, Field, FieldContent, FieldDescription, FieldGroup, FieldLabel, FieldLegend, FieldSet } from "./ui.js";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export const MIN_LENGTH = 8;
export const MAX_LENGTH = 64;
const COPIED_TIMEOUT = 2000;
export const CHARSETS = {
  uppercase: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  lowercase: "abcdefghijklmnopqrstuvwxyz",
  numbers: "0123456789",
  symbols: "!@#$%&*-_=+,.?",
  // brackets, quotes, slashes... less common, and rejected by some sites
  complexSymbols: "()[]{}<>/\\|^~;:'\"`"
};

// characters that are easy to mistake for another one
export const AMBIGUOUS_CHARACTERS = "Il1|O0o";
export const DEFAULT_OPTIONS = {
  length: 20,
  uppercase: true,
  lowercase: true,
  numbers: true,
  symbols: true,
  complexSymbols: false,
  avoidAmbiguous: false
};
const CHARSET_NAMES = Object.keys(CHARSETS);
const CHARSET_LABELS = {
  uppercase: {
    text: "Uppercase letters",
    example: "A-Z"
  },
  lowercase: {
    text: "Lowercase letters",
    example: "a-z"
  },
  numbers: {
    text: "Numbers",
    example: "0-9"
  },
  symbols: {
    text: "Symbols",
    example: CHARSETS.symbols
  },
  complexSymbols: {
    text: "Complex symbols",
    example: CHARSETS.complexSymbols
  }
};

// random integer in [0, max), for max <= 256. Uses the crypto generator of the browser, and discards
// the bytes over the last multiple of max: otherwise the first values would be more likely (modulo bias)
export const randomInt = max => {
  const limit = 256 - 256 % max;
  const bytes = new Uint8Array(1);
  do {
    crypto.getRandomValues(bytes);
  } while (bytes[0] >= limit);
  return bytes[0] % max;
};

// characters of each one of the enabled charsets
export const getCharsets = options => {
  return CHARSET_NAMES.filter(name => options[name]).map(name => {
    return Array.from(CHARSETS[name]).filter(character => !options.avoidAmbiguous || !AMBIGUOUS_CHARACTERS.includes(character)).join("");
  });
};

// generate a password with at least one character of each enabled charset. Passwords missing a charset
// are discarded instead of patched, so all the valid passwords are equally likely
export const generatePassword = options => {
  const charsets = getCharsets(options);
  if (charsets.length === 0 || options.length < charsets.length) {
    return "";
  }
  const pool = charsets.join("");
  while (true) {
    const characters = Array.from({
      length: options.length
    }, () => pool[randomInt(pool.length)]);
    if (charsets.every(charset => characters.some(character => charset.includes(character)))) {
      return characters.join("");
    }
  }
};

// approximated bits of entropy of the passwords generated with the provided options
export const getEntropy = options => {
  const poolSize = getCharsets(options).join("").length;
  return poolSize > 0 ? Math.floor(options.length * Math.log2(poolSize)) : 0;
};
export const getStrength = entropy => {
  if (entropy < 60) {
    return {
      text: "Weak",
      variant: "error"
    };
  }
  if (entropy < 80) {
    return {
      text: "Fair",
      variant: "warning"
    };
  }
  return entropy < 120 ? {
    text: "Strong",
    variant: "success"
  } : {
    text: "Very strong",
    variant: "success"
  };
};
const COPY_LABELS = {
  idle: "Copy",
  copied: "Copied!",
  error: "Copy failed"
};

// @description password generator: this is the component to mount in the page of the tool
export const Password = () => {
  const id = useId();
  const [options, setOptions] = useState(DEFAULT_OPTIONS);
  const [password, setPassword] = useState(() => generatePassword(DEFAULT_OPTIONS));
  const [copyStatus, setCopyStatus] = useState("idle");
  const copyTimer = useRef(undefined);
  const entropy = getEntropy(options);
  const strength = getStrength(entropy);
  const enabledCharsets = CHARSET_NAMES.filter(name => options[name]);
  useEffect(() => () => window.clearTimeout(copyTimer.current), []);
  const updateCopyStatus = status => {
    window.clearTimeout(copyTimer.current);
    setCopyStatus(status);
    if (status !== "idle") {
      copyTimer.current = window.setTimeout(() => setCopyStatus("idle"), COPIED_TIMEOUT);
    }
  };

  // every change in the options generates a new password
  const handleGenerate = (changes = {}) => {
    const newOptions = {
      ...options,
      ...changes
    };
    setOptions(newOptions);
    setPassword(generatePassword(newOptions));
    updateCopyStatus("idle");
  };
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(password);
      updateCopyStatus("copied");
    } catch (error) {
      // clipboard not available or permission denied
      updateCopyStatus("error");
    }
  };
  return /*#__PURE__*/_jsxs("div", {
    className: "flex flex-col gap-4",
    children: [/*#__PURE__*/_jsxs(Card, {
      className: "bg-background",
      children: [/*#__PURE__*/_jsxs("div", {
        className: "flex items-center justify-between gap-2",
        children: [/*#__PURE__*/_jsx("span", {
          className: "text-sm font-medium text-muted-foreground",
          children: "Your password"
        }), /*#__PURE__*/_jsxs("div", {
          className: "flex items-center gap-2",
          children: [/*#__PURE__*/_jsxs("span", {
            className: "text-sm text-muted-foreground",
            "data-testid": "password:entropy",
            children: ["~", entropy, " bits"]
          }), /*#__PURE__*/_jsx(Badge, {
            variant: strength.variant,
            "data-testid": "password:strength",
            children: strength.text
          })]
        })]
      }), /*#__PURE__*/_jsx("div", {
        className: "font-mono text-2xl break-all select-all",
        translate: "no",
        "data-testid": "password:value",
        children: password
      }), /*#__PURE__*/_jsxs("div", {
        className: "grid grid-cols-2 gap-2",
        children: [/*#__PURE__*/_jsx(Button, {
          onClick: handleCopy,
          children: /*#__PURE__*/_jsx("span", {
            "aria-live": "polite",
            children: COPY_LABELS[copyStatus]
          })
        }), /*#__PURE__*/_jsx(Button, {
          variant: "secondary",
          onClick: () => handleGenerate(),
          children: "Generate another"
        })]
      })]
    }), /*#__PURE__*/_jsxs(Card, {
      className: "bg-background",
      children: [/*#__PURE__*/_jsxs(Field, {
        children: [/*#__PURE__*/_jsxs("div", {
          className: "flex items-center justify-between",
          children: [/*#__PURE__*/_jsx(FieldLabel, {
            htmlFor: `${id}-length`,
            children: "Length"
          }), /*#__PURE__*/_jsx("span", {
            className: "text-sm font-bold",
            "data-testid": "password:length",
            children: options.length
          })]
        }), /*#__PURE__*/_jsx("input", {
          id: `${id}-length`,
          type: "range",
          min: MIN_LENGTH,
          max: MAX_LENGTH,
          value: options.length,
          className: "w-full m-0 cursor-pointer",
          style: {
            accentColor: "var(--primary)"
          },
          onChange: event => handleGenerate({
            length: Number(event.target.value)
          })
        })]
      }), /*#__PURE__*/_jsxs(FieldSet, {
        children: [/*#__PURE__*/_jsx(FieldLegend, {
          className: "mb-3",
          children: "Characters"
        }), /*#__PURE__*/_jsxs(FieldGroup, {
          className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3",
          children: [CHARSET_NAMES.map(name => /*#__PURE__*/_jsxs(Field, {
            orientation: "horizontal",
            children: [/*#__PURE__*/_jsx(Checkbox, {
              id: `${id}-${name}`,
              checked: options[name]
              // at least one charset is required
              ,
              disabled: options[name] && enabledCharsets.length === 1,
              onChange: event => handleGenerate({
                [name]: event.target.checked
              })
            }), /*#__PURE__*/_jsxs(FieldContent, {
              children: [/*#__PURE__*/_jsx(FieldLabel, {
                htmlFor: `${id}-${name}`,
                children: CHARSET_LABELS[name].text
              }), /*#__PURE__*/_jsx(FieldDescription, {
                className: "break-all",
                children: CHARSET_LABELS[name].example
              })]
            })]
          }, name)), /*#__PURE__*/_jsxs(Field, {
            orientation: "horizontal",
            children: [/*#__PURE__*/_jsx(Checkbox, {
              id: `${id}-ambiguous`,
              checked: options.avoidAmbiguous,
              onChange: event => handleGenerate({
                avoidAmbiguous: event.target.checked
              })
            }), /*#__PURE__*/_jsxs(FieldContent, {
              children: [/*#__PURE__*/_jsx(FieldLabel, {
                htmlFor: `${id}-ambiguous`,
                children: "Avoid ambiguous characters"
              }), /*#__PURE__*/_jsx(FieldDescription, {
                children: Array.from(AMBIGUOUS_CHARACTERS).join(" ")
              })]
            })]
          })]
        })]
      })]
    })]
  });
};
export default Password;