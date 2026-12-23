import { useEffect, useId, useRef, useState } from "react";
import { Button, Card, Input, Field, FieldLabel, FieldTitle } from "./ui.js";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
const STORAGE_KEY = "lapse";

// columns of the fields of an interval: start, end and elapsed
const FIELDS_GRID_STYLE = {
  gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1fr) 5rem"
};

// position of the total card when it sticks to the top of the page
const STICKY_STYLE = {
  top: "1rem"
};

// create an empty interval
const createInterval = () => ({
  start: "",
  end: ""
});

// "HH:MM" -> minutes since 00:00 (null if empty)
export const toMinutes = value => {
  if (!value) {
    return null;
  }
  const [hours, minutes] = value.split(":").map(Number);
  return hours * 60 + minutes;
};

// minutes elapsed in the interval: null if it is not complete, negative if the end is before the start
export const getElapsed = interval => {
  const start = toMinutes(interval.start);
  const end = toMinutes(interval.end);
  return start === null || end === null ? null : end - start;
};

// total of minutes of all the valid intervals
export const getTotal = intervals => {
  return intervals.reduce((total, interval) => {
    const elapsed = getElapsed(interval);
    return elapsed !== null && elapsed >= 0 ? total + elapsed : total;
  }, 0);
};

// 90 -> "1h 30m"
export const formatDuration = minutes => {
  return `${Math.floor(minutes / 60)}h ${String(minutes % 60).padStart(2, "0")}m`;
};

// 90 -> "1.50 h"
export const formatDecimal = minutes => {
  const value = (minutes / 60).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
  return `${value} h`;
};

// load the saved intervals (or a single empty interval)
export const loadIntervals = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    if (Array.isArray(saved) && saved.length > 0) {
      return saved.map(item => ({
        start: item?.start || "",
        end: item?.end || ""
      }));
    }
  } catch (error) {
    // storage unavailable or invalid data: start blank
  }
  return [createInterval()];
};

// save the intervals in the local storage
export const saveIntervals = intervals => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(intervals));
  } catch (error) {
    // ignore
  }
};
const PlusIcon = () => /*#__PURE__*/_jsx("svg", {
  className: "w-4 h-4",
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: "2",
  strokeLinecap: "round",
  "aria-hidden": "true",
  children: /*#__PURE__*/_jsx("path", {
    d: "M12 4L12 20M4 12L20 12"
  })
});
const RemoveIcon = () => /*#__PURE__*/_jsx("svg", {
  className: "w-4 h-4",
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: "2",
  strokeLinecap: "round",
  "aria-hidden": "true",
  children: /*#__PURE__*/_jsx("path", {
    d: "M7 16.9L17 7M7 7L17 16.9"
  })
});

// elapsed time of a single interval
const Elapsed = ({
  interval
}) => {
  const elapsed = getElapsed(interval);
  if (elapsed === null) {
    return /*#__PURE__*/_jsx("span", {
      className: "text-sm text-muted-foreground",
      children: "—"
    });
  }
  if (elapsed < 0) {
    return /*#__PURE__*/_jsx("span", {
      className: "text-sm font-medium text-destructive",
      children: "End < start"
    });
  }
  return /*#__PURE__*/_jsx("span", {
    className: "text-sm font-bold",
    children: formatDuration(elapsed)
  });
};
// card to edit a single interval
const IntervalCard = ({
  index,
  interval,
  inputRef,
  onChange,
  onRemove
}) => {
  const id = useId();
  return /*#__PURE__*/_jsxs(Card, {
    className: "bg-background p-4 gap-3",
    "data-testid": "lapse:interval",
    children: [/*#__PURE__*/_jsxs("div", {
      className: "flex items-center justify-between",
      children: [/*#__PURE__*/_jsxs("span", {
        className: "text-sm font-medium text-muted-foreground",
        children: ["Interval ", index + 1]
      }), /*#__PURE__*/_jsx(Button, {
        variant: "secondary",
        size: "sm",
        "aria-label": "Remove interval",
        onClick: onRemove,
        children: /*#__PURE__*/_jsx(RemoveIcon, {})
      })]
    }), /*#__PURE__*/_jsxs("div", {
      className: "grid gap-3",
      style: FIELDS_GRID_STYLE,
      children: [/*#__PURE__*/_jsxs(Field, {
        children: [/*#__PURE__*/_jsx(FieldLabel, {
          htmlFor: `${id}-start`,
          children: "Start"
        }), /*#__PURE__*/_jsx(Input, {
          ref: inputRef,
          id: `${id}-start`,
          type: "time",
          value: interval.start,
          onChange: event => onChange("start", event.target.value)
        })]
      }), /*#__PURE__*/_jsxs(Field, {
        children: [/*#__PURE__*/_jsx(FieldLabel, {
          htmlFor: `${id}-end`,
          children: "End"
        }), /*#__PURE__*/_jsx(Input, {
          id: `${id}-end`,
          type: "time",
          value: interval.end,
          onChange: event => onChange("end", event.target.value)
        })]
      }), /*#__PURE__*/_jsxs(Field, {
        children: [/*#__PURE__*/_jsx(FieldTitle, {
          children: "Elapsed"
        }), /*#__PURE__*/_jsx("div", {
          className: "flex items-center h-10",
          "data-testid": "lapse:elapsed",
          children: /*#__PURE__*/_jsx(Elapsed, {
            interval: interval
          })
        })]
      })]
    })]
  });
};

// @description calculate the time elapsed between two times, across as many intervals as needed
export const Lapse = () => {
  const [intervals, setIntervals] = useState(loadIntervals);
  const lastInputRef = useRef(null);
  const focusLastInput = useRef(false);
  const total = getTotal(intervals);

  // save the intervals on every change, and focus the new interval after adding it
  useEffect(() => {
    saveIntervals(intervals);
    if (focusLastInput.current) {
      focusLastInput.current = false;
      lastInputRef.current?.focus();
    }
  }, [intervals]);
  const handleChange = (index, field, value) => {
    setIntervals(previous => previous.map((interval, i) => {
      return i === index ? {
        ...interval,
        [field]: value
      } : interval;
    }));
  };
  const handleRemove = index => {
    setIntervals(previous => {
      const next = previous.filter((interval, i) => i !== index);
      return next.length > 0 ? next : [createInterval()];
    });
  };
  const handleAdd = () => {
    focusLastInput.current = true;
    setIntervals(previous => [...previous, createInterval()]);
  };
  return /*#__PURE__*/_jsxs("div", {
    className: "grid grid-cols-1 lg:grid-cols-3 gap-4 items-start",
    children: [/*#__PURE__*/_jsxs("div", {
      className: "lg:col-span-2 flex flex-col gap-4",
      children: [intervals.map((interval, index) => /*#__PURE__*/_jsx(IntervalCard, {
        index: index,
        interval: interval,
        inputRef: index === intervals.length - 1 ? lastInputRef : undefined,
        onChange: (field, value) => handleChange(index, field, value),
        onRemove: () => handleRemove(index)
      }, index)), /*#__PURE__*/_jsx("div", {
        className: "flex",
        children: /*#__PURE__*/_jsxs(Button, {
          onClick: handleAdd,
          children: [/*#__PURE__*/_jsx(PlusIcon, {}), /*#__PURE__*/_jsx("span", {
            children: "Add interval"
          })]
        })
      })]
    }), /*#__PURE__*/_jsxs(Card, {
      className: "bg-background lg:sticky",
      style: STICKY_STYLE,
      children: [/*#__PURE__*/_jsxs("div", {
        className: "flex flex-col gap-1",
        children: [/*#__PURE__*/_jsx("span", {
          className: "text-sm font-medium text-muted-foreground",
          children: "Total"
        }), /*#__PURE__*/_jsxs("div", {
          style: {
            fontVariantNumeric: "tabular-nums"
          },
          children: [/*#__PURE__*/_jsx("div", {
            className: "text-4xl font-bold",
            "data-testid": "lapse:total",
            children: formatDuration(total)
          }), /*#__PURE__*/_jsx("div", {
            className: "text-sm text-muted-foreground",
            "data-testid": "lapse:decimal",
            children: formatDecimal(total)
          })]
        })]
      }), /*#__PURE__*/_jsxs("div", {
        className: "text-sm text-muted-foreground",
        children: [intervals.length, " ", intervals.length === 1 ? "interval" : "intervals"]
      }), /*#__PURE__*/_jsx(Button, {
        variant: "secondary",
        onClick: () => setIntervals([createInterval()]),
        children: "Clear"
      })]
    })]
  });
};
export default Lapse;