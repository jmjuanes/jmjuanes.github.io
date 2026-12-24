import { Fragment, useEffect, useReducer, useState } from "react";
import { Badge, Button, Card, Field, FieldTitle, SegmentedControl, cn } from "./ui.js";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export const MAX_NUMBERS = 90;
export const EXTRACT_INTERVAL = 5000; // use 7500 for a slower pace
const LAST_CALLS = 5;
export const LANGUAGES = {
  ENGLISH: "en-US",
  SPANISH: "es-ES"
};
export const GAME_STATUS = {
  NOT_STARTED: "not-started",
  STARTED: "started",
  PAUSED: "paused",
  FINISHED: "finished"
};
const ENGLISH_MESSAGES = {
  "language": "Language",
  "language.english": "English",
  "language.spanish": "Spanish",
  "speak": "Speak numbers",
  "speak.enabled": "On",
  "speak.disabled": "Off",
  "speak.unsupported": "Your browser can not speak the numbers.",
  "settings": "Settings",
  "currentCall": "Current number",
  "lastCalls": "Last numbers",
  "board": "Board",
  "game.ready": "Press start to draw the first number",
  "game.start": "Start Game",
  "game.pause": "Pause Game",
  "game.resume": "Resume Game",
  "game.finished": "Game Over",
  "game.new": "New Game"
};
const MESSAGES = {
  [LANGUAGES.ENGLISH]: ENGLISH_MESSAGES,
  [LANGUAGES.SPANISH]: {
    "language": "Idioma",
    "language.english": "Inglés",
    "language.spanish": "Español",
    "speak": "Cantar números",
    "speak.enabled": "Sí",
    "speak.disabled": "No",
    "speak.unsupported": "Tu navegador no puede cantar los números.",
    "settings": "Ajustes",
    "currentCall": "Número actual",
    "lastCalls": "Últimos números",
    "board": "Tablero",
    "game.ready": "Pulsa empezar para sacar el primer número",
    "game.start": "Empezar Juego",
    "game.pause": "Parar Juego",
    "game.resume": "Continuar Juego",
    "game.finished": "Fin del Juego",
    "game.new": "Nuevo Juego"
  }
};
const createTranslate = language => {
  return key => MESSAGES[language][key];
};

// label of the main action of the game for each status
const ACTION_LABELS = {
  [GAME_STATUS.NOT_STARTED]: "game.start",
  [GAME_STATUS.STARTED]: "game.pause",
  [GAME_STATUS.PAUSED]: "game.resume",
  [GAME_STATUS.FINISHED]: "game.finished"
};

// board: 10 numbers per row, and the rows fill all the available height
const BOARD_GRID_STYLE = {
  flex: 1,
  gridTemplateColumns: "repeat(10, minmax(0, 1fr))",
  gridTemplateRows: `repeat(${MAX_NUMBERS / 10}, minmax(0, 1fr))`
};

// generate an array [1, 2, ..., length]
export const range = length => {
  return Array.from({
    length
  }, (x, index) => index + 1);
};

// shuffle the provided array (returns a new array)
export const shuffleArray = array => {
  const result = [...array];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
};

// get the text to speak for a number: 42 -> "42, 4, 2"
export const autoChant = (num = 0) => {
  return num < 10 ? String(num) : [String(num), ...String(num).split("")].join(", ");
};

// check if the browser supports speech synthesis
const canSpeak = () => {
  return typeof window !== "undefined" && "speechSynthesis" in window;
};

// speak the provided text
const speak = (text, lang) => {
  if (canSpeak()) {
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = lang;
    window.speechSynthesis.speak(utter);
  }
};

// create a new game: calls are shuffled outside of the reducer to keep it pure
export const createGame = () => ({
  status: GAME_STATUS.NOT_STARTED,
  calls: shuffleArray(range(MAX_NUMBERS)),
  currentCall: -1
});

// extract the next ball, or finish the game if there are no more balls
const extractNext = state => {
  if (state.currentCall + 1 >= state.calls.length) {
    return {
      ...state,
      status: GAME_STATUS.FINISHED
    };
  }
  return {
    ...state,
    currentCall: state.currentCall + 1
  };
};
export const reducer = (state, action) => {
  switch (action.type) {
    case "reset":
      return action.game;
    case "toggle":
      if (state.status === GAME_STATUS.STARTED) {
        return {
          ...state,
          status: GAME_STATUS.PAUSED
        };
      }
      if (state.status === GAME_STATUS.PAUSED || state.status === GAME_STATUS.NOT_STARTED) {
        // starting or resuming extracts a ball right away
        return extractNext({
          ...state,
          status: GAME_STATUS.STARTED
        });
      }
      return state;
    case "tick":
      return state.status === GAME_STATUS.STARTED ? extractNext(state) : state;
    default:
      return state;
  }
};

// section title inside the cards of the game
const SectionTitle = ({
  text
}) => /*#__PURE__*/_jsx("div", {
  className: "text-sm font-medium text-muted-foreground",
  children: text
});

// settings of the game: language and speak options

export const BingoSettings = ({
  settings,
  onChange
}) => {
  const t = createTranslate(settings.language);
  const speechSupported = canSpeak();
  return /*#__PURE__*/_jsxs(Card, {
    className: "bg-background",
    "data-testid": "bingo:settings",
    children: [/*#__PURE__*/_jsx(SectionTitle, {
      text: t("settings")
    }), /*#__PURE__*/_jsxs(Field, {
      children: [/*#__PURE__*/_jsx(FieldTitle, {
        children: t("language")
      }), /*#__PURE__*/_jsx(SegmentedControl, {
        value: settings.language,
        onChange: language => onChange({
          ...settings,
          language
        }),
        items: [{
          value: LANGUAGES.ENGLISH,
          text: t("language.english")
        }, {
          value: LANGUAGES.SPANISH,
          text: t("language.spanish")
        }]
      })]
    }), /*#__PURE__*/_jsxs(Field, {
      children: [/*#__PURE__*/_jsx(FieldTitle, {
        children: t("speak")
      }), /*#__PURE__*/_jsx(SegmentedControl, {
        value: settings.speak && speechSupported,
        disabled: !speechSupported,
        onChange: value => onChange({
          ...settings,
          speak: value
        }),
        items: [{
          value: true,
          text: t("speak.enabled")
        }, {
          value: false,
          text: t("speak.disabled")
        }]
      }), !speechSupported && /*#__PURE__*/_jsx("div", {
        className: "text-sm text-muted-foreground",
        children: t("speak.unsupported")
      })]
    })]
  });
};

// @description bingo caller: this is the component to mount in the page of the tool
export const Bingo = () => {
  const [settings, setSettings] = useState({
    language: LANGUAGES.ENGLISH,
    speak: canSpeak()
  });
  const [state, dispatch] = useReducer(reducer, undefined, createGame);
  const t = createTranslate(settings.language);
  const {
    status,
    calls,
    currentCall
  } = state;
  const currentNumber = calls[currentCall];
  const extractedCalls = new Set(currentCall >= 0 ? calls.slice(0, currentCall + 1) : []);
  const lastCalls = currentCall > 0 ? calls.slice(0, currentCall).reverse().slice(0, LAST_CALLS) : [];

  // extract a ball every interval while the game is running
  useEffect(() => {
    if (status !== GAME_STATUS.STARTED) {
      return;
    }
    const timer = window.setInterval(() => dispatch({
      type: "tick"
    }), EXTRACT_INTERVAL);
    return () => window.clearInterval(timer);
  }, [status]);

  // speak each new number
  useEffect(() => {
    if (currentNumber && settings.speak) {
      speak(autoChant(currentNumber), settings.language);
    }
  }, [currentNumber, settings.speak, settings.language]);

  // stop any pending speech when leaving the page
  useEffect(() => {
    return () => {
      if (canSpeak()) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);
  return /*#__PURE__*/_jsxs("div", {
    className: "grid grid-cols-1 lg:grid-cols-3 gap-4",
    "data-testid": "bingo:game",
    children: [/*#__PURE__*/_jsxs("div", {
      className: "flex flex-col gap-4",
      children: [/*#__PURE__*/_jsxs(Card, {
        className: "bg-background items-center",
        children: [/*#__PURE__*/_jsx(SectionTitle, {
          text: t("currentCall")
        }), /*#__PURE__*/_jsx("div", {
          className: "w-48 h-48 rounded-full flex flex-col items-center justify-center bg-primary text-primary-foreground",
          children: currentNumber ? /*#__PURE__*/_jsxs(Fragment, {
            children: [/*#__PURE__*/_jsx("span", {
              className: "text-sm font-bold leading-none mb-1 opacity-60",
              children: "bingo."
            }), /*#__PURE__*/_jsx("span", {
              className: "text-8xl font-bold leading-none",
              "data-testid": "bingo:current",
              children: currentNumber
            })]
          }) : /*#__PURE__*/_jsx("span", {
            className: "text-sm text-center px-8 opacity-80",
            children: t("game.ready")
          })
        }), /*#__PURE__*/_jsxs(Badge, {
          variant: "secondary",
          "data-testid": "bingo:count",
          children: [currentCall + 1, " / ", MAX_NUMBERS]
        })]
      }), /*#__PURE__*/_jsxs(Card, {
        className: "bg-background",
        children: [/*#__PURE__*/_jsx(SectionTitle, {
          text: t("lastCalls")
        }), /*#__PURE__*/_jsx("div", {
          className: "flex items-center gap-2 h-12",
          "data-testid": "bingo:last-calls",
          children: lastCalls.map(number => /*#__PURE__*/_jsx("div", {
            className: "w-12 h-12 shrink-0 rounded-full flex items-center justify-center border-2 border-primary text-lg font-bold",
            children: number
          }, number))
        })]
      }), /*#__PURE__*/_jsx(Card, {
        className: "bg-background",
        children: /*#__PURE__*/_jsxs("div", {
          className: "flex flex-col gap-2",
          children: [/*#__PURE__*/_jsx(Button, {
            size: "lg",
            disabled: status === GAME_STATUS.FINISHED,
            onClick: () => dispatch({
              type: "toggle"
            }),
            children: t(ACTION_LABELS[status])
          }), /*#__PURE__*/_jsx(Button, {
            size: "lg",
            variant: "secondary",
            onClick: () => dispatch({
              type: "reset",
              game: createGame()
            }),
            children: t("game.new")
          })]
        })
      }), /*#__PURE__*/_jsx(BingoSettings, {
        settings: settings,
        onChange: setSettings
      })]
    }), /*#__PURE__*/_jsxs(Card, {
      className: "bg-background lg:col-span-2",
      children: [/*#__PURE__*/_jsx(SectionTitle, {
        text: t("board")
      }), /*#__PURE__*/_jsx("div", {
        className: "grid gap-1",
        style: BOARD_GRID_STYLE,
        "data-testid": "bingo:board",
        children: range(MAX_NUMBERS).map(number => {
          const extracted = extractedCalls.has(number);
          return /*#__PURE__*/_jsx("div", {
            "data-extracted": extracted,
            className: cn({
              "flex items-center justify-center py-2 rounded-lg text-lg md:text-xl lg:text-2xl font-bold": true,
              "bg-primary text-primary-foreground": extracted,
              "text-muted-foreground opacity-40": !extracted
            }),
            children: number
          }, number);
        })
      })]
    })]
  });
};
export default Bingo;