// colors of the polar palette. Each one has a letter, that is used to draw the sprites
const COLORS = {
  // dark
  D: "#1B1F27",
  I: "#2B303B",
  J: "#3B424F",
  K: "#4D5566",
  // mist
  S: "#D6DCE8",
  M: "#E4E9F1",
  W: "#EEF1F6",
  // glacier
  T: "#8CB8B4",
  B: "#7B9BC2",
  N: "#5A7CA6",
  // accents
  R: "#BB6C71",
  // red
  O: "#D18C5E",
  // orange
  Y: "#D9BE6C",
  // yellow
  G: "#8FAE7D",
  // green
  V: "#A084A6",
  // purple
  P: "#C58398" // magenta
};

// each character of a row is a pixel, with the letter of its color. "." is a transparent pixel

// @description paint a sprite, with x and y as its top left corner. Use flip to mirror it horizontally
const paintSprite = (ctx, sprite, x, y, flip = false) => {
  sprite.forEach((row, j) => {
    [...row].forEach((pixel, i) => {
      if (pixel !== ".") {
        ctx.fillStyle = COLORS[pixel];
        ctx.fillRect(Math.round(x) + (flip ? row.length - 1 - i : i), Math.round(y) + j, 1, 1);
      }
    });
  });
};

// Hops, the mascot of the website: it never walks, it always moves with small hops
const HOPS_WIDTH = 12;
const HOPS_HEIGHT = 13;
const TUFT = ["......BBB...", ".....BB.B...", ".....B......"];
const TUFT_JUMPING = [".....BB.....", ".....BB.....", ".....B......"];
const BODY = ["...BBBBBB...", ".BBBBBBBBBB.", "BBBBBBBBBBBB", "BBBBBBBBBBBB", "BBBBBBBBBBBB", "BBBBBBBBBBBB", "BBBBBBBBBBBB", ".BBBBBBBBBB."];

// body when it touches the ground: one pixel shorter, and one pixel wider on each side
const BODY_SQUASHED = ["....BBBBBB....", ".BBBBBBBBBBBB.", "BBBBBBBBBBBBBB", "BBBBBBBBBBBBBB", "BBBBBBBBBBBBBB", "BBBBBBBBBBBBBB", ".BBBBBBBBBBBB."];

// elevation of Hops in each frame of a hop. In the first one it is squashed on the ground
const HOP_FRAMES = [0, 1, 2, 1];
const HAT = ["......RRR...", ".....RRRRR..", "....RRRRR.WW", "...RRRRRR.WW", "..WSWWSWWSW."];
// @description paint Hops, with x and y as its top left corner
// to turn around only the eyes, the tuft and the hat change their side
const paintHops = (ctx, x, y, pose = {}) => {
  const {
    direction = 0,
    hop,
    jumping = false,
    blinking = false,
    hat = false
  } = pose;
  const frame = hop === undefined || jumping ? -1 : Math.floor(hop * HOP_FRAMES.length);
  const squashed = frame === 0;
  const falling = jumping || frame === 3;
  const flip = direction < 0;
  const left = Math.round(x);
  const bottom = Math.round(y) + HOPS_HEIGHT - (HOP_FRAMES[frame] || 0);
  const top = bottom - HOPS_HEIGHT + (squashed ? 2 : 0);
  if (!hat) {
    paintSprite(ctx, falling ? TUFT_JUMPING : TUFT, left, top, flip);
  }
  paintSprite(ctx, squashed ? BODY_SQUASHED : BODY, squashed ? left - 1 : left, top + 3, flip);
  // legs: they are shorter when it is not standing
  ctx.fillStyle = COLORS.B;
  [2, 8].forEach(leg => {
    ctx.fillRect(left + leg, squashed ? bottom - 1 : bottom - 2, 2, jumping || frame >= 0 ? 1 : 2);
  });
  ctx.fillStyle = COLORS.D;
  [3, 7].forEach(eye => {
    ctx.fillRect(left + eye + direction, top + (blinking ? 7 : 5), 2, blinking ? 1 : 3);
  });
  if (hat) {
    paintSprite(ctx, HAT, left, falling ? top - 1 : top, flip);
  }
};

const GIFT = ["....YY.YY....", ".....YYY.....", "RRRRRRYRRRRRR", "RRRRRRYRRRRRR", ".RRRRRYRRRRR.", ".RRRRRYRRRRR.", ".YYYYYYYYYYY.", ".RRRRRYRRRRR.", ".RRRRRYRRRRR.", ".RRRRRYRRRRR."];
const SNOWMAN = ["...DDDD...", "...DDDD...", ".DDDDDDDD.", "..WWWWWS..", "..WDWWDS..", "..WWWOOO..", "..WWWWWS..", "..RRRRRR..", ".WWWWWRWS.", "WWWWDWRWWS", "WWWWWWWWWS", "WWWWDWWWWS", "WWWWWWWWSS", ".WWWWWSSS."];
const PINE = [".....S.....", "....SSS....", "....GSG....", "...GGGGG...", "..SGGGGSS..", "...SGGGG...", "..GGGGGGG..", ".SGGGGGGSS.", "..SSGGGSG..", ".GGGGGGGGG.", "SGGGGGGGGGS", "SSSSGGGSSSS", "....KKK....", "....KKK...."];
const BIG_PINE = [".......S.......", "......SSS......", "......GSG......", ".....GGGGG.....", "....SGGGGSS....", ".....SGGGG.....", "....GGGGGGG....", "...GGGGGGGGG...", "..SGGGGGGGGSS..", "..SSSGGGGSSS...", "....GGGGGGG....", "...GGGGGGGGG...", "..GGGGGGGGGGG..", ".SGGGGGGGGGGSS.", ".SSSGGGGGGSSS..", "...GGGGGGGGG...", "..GGGGGGGGGGG..", "SGGGGGGGGGGGGGS", "SSSSGGGGGGSSSSS", "......KKK......", "......KKK......"];

// a gift that flies hanging from a balloon
const BALLOON = ["...RRRRR...", "..RRRRRRR..", ".RRWRRRRRR.", ".RWRRRRRRR.", ".RRRRRRRRR.", ".RRRRRRRRR.", "..RRRRRRR..", "...RRRRR...", "....RRR....", ...Array(15).fill(".....S....."), "...YY.YY...", "....YYY....", ".GGGGYGGGG.", ".GGGGYGGGG.", ".YYYYYYYYY.", ".GGGGYGGGG.", ".GGGGYGGGG."];
const BIRD_UP = ["....TT...", "...TTT...", ".WWTWWW..", "ODWWWWWWW", "..WWWWW..", "........."];
const BIRD_DOWN = [".........", ".........", ".WWWWWW..", "ODWWWWWWW", "..WTTT...", "...TT...."];

// three birds flying in diagonal
const createFlock = (top, middle, bottom) => {
  const space = Array(5).fill("");
  return [...top.map(row => ".".repeat(10) + row), ...space, ...middle.map(row => ".".repeat(5) + row), ...space, ...bottom].map(row => row.padEnd(19, "."));
};
const BIRDS = [createFlock(BIRD_UP, BIRD_DOWN, BIRD_UP), createFlock(BIRD_DOWN, BIRD_UP, BIRD_DOWN)];
const LIGHT = ["..Y..", ".YYY.", "YYWYY", ".YYY.", "..Y.."];

// logic of the game, without any dependency on the browser
// vertical positions are measured from the ground: 0 is the ground, and positive values are above it
const PLAYER = {
  x: 28,
  width: HOPS_WIDTH,
  height: HOPS_HEIGHT
};
const LIGHTS_GOAL = 10; // lights to collect to get the bonus
const LIGHTS_BONUS = 500;
const FLYING_HEIGHT = 17; // free space below the flying obstacles

const START_SPEED = 95;
const MAX_SPEED = 170;
const ACCELERATION = 1.6;
const JUMP_SPEED = 195;
const GRAVITY = 680;
const HOLD_GRAVITY = 430; // softer gravity when the jump is held

const OBSTACLES = {
  gift: {
    frames: [GIFT],
    from: 0
  },
  snowman: {
    frames: [SNOWMAN],
    from: 400
  },
  pine: {
    frames: [PINE],
    from: 800
  },
  balloon: {
    frames: [BALLOON],
    from: 1200,
    flying: true
  },
  bigPine: {
    frames: [BIG_PINE],
    from: 1800
  },
  birds: {
    frames: BIRDS,
    from: 2200,
    flying: true
  }
};
const createGame = (status = "ready") => ({
  status,
  y: 0,
  velocity: 0,
  speed: START_SPEED,
  distance: 0,
  obstacles: [],
  lights: [],
  collected: 0,
  bonus: 0,
  nextObstacle: 1.2,
  jumps: 0
});
const getScore = game => {
  return Math.floor(game.distance / 10) + game.bonus;
};

// @description start a jump, only if the player is on the ground
const jump = game => {
  if (game.status !== "running" || game.y > 0) {
    return game;
  }
  return {
    ...game,
    velocity: JUMP_SPEED,
    jumps: game.jumps + 1
  };
};

// check if two boxes overlap, ignoring a margin to forgive the almost collisions
const overlaps = (a, b, margin) => {
  return a.x + margin < b.x + b.width - margin && a.x + a.width - margin > b.x + margin && a.y + margin < b.y + b.height && a.y + a.height - margin > b.y;
};

// @description create an obstacle, with the size of its sprite
const createObstacle = (kind, x) => {
  const {
    frames,
    flying
  } = OBSTACLES[kind];
  return {
    kind,
    x,
    y: flying ? FLYING_HEIGHT : 0,
    width: frames[0][0].length,
    height: frames[0].length
  };
};

// create the next obstacle, and maybe a light close to it
const spawn = (game, x, random) => {
  const kinds = Object.keys(OBSTACLES).filter(kind => OBSTACLES[kind].from <= game.distance);
  const kind = kinds[Math.floor(random() * kinds.length)];
  const obstacle = createObstacle(kind, x);
  const nextObstacle = 1.1 + random() * 0.9;
  const lights = [...game.lights];
  if (random() < 0.75) {
    const light = {
      width: 5,
      height: 5,
      x: x + obstacle.width / 2 - 2,
      y: 40
    };
    if (obstacle.y > 0) {
      light.y = 5;
    } else if (random() < 0.5) {
      // on the ground, halfway to the next obstacle
      light.x = x + game.speed * nextObstacle * 0.55;
      light.y = 8;
    }
    lights.push(light);
  }
  return {
    ...game,
    nextObstacle,
    lights,
    obstacles: [...game.obstacles, obstacle]
  };
};
// @description update the game
const updateGame = (game, dt, options) => {
  if (game.status !== "running") {
    return game;
  }
  const {
    holding,
    width,
    random = Math.random
  } = options;
  const speed = Math.min(MAX_SPEED, game.speed + ACCELERATION * dt);
  const gravity = holding && game.velocity > 0 ? HOLD_GRAVITY : GRAVITY;
  const velocity = game.velocity - gravity * dt;
  const y = Math.max(0, game.y + velocity * dt);
  const move = items => {
    return items.map(item => ({
      ...item,
      x: item.x - speed * dt
    })).filter(item => item.x + item.width > -4);
  };
  let next = {
    ...game,
    speed,
    y,
    velocity: y === 0 ? 0 : velocity,
    distance: game.distance + speed * dt,
    obstacles: move(game.obstacles),
    lights: move(game.lights),
    nextObstacle: game.nextObstacle - dt
  };
  if (next.nextObstacle <= 0) {
    next = spawn(next, width + 4, random);
  }
  // collect lights
  const player = {
    ...PLAYER,
    y: next.y
  };
  const lights = next.lights.filter(light => !overlaps(player, light, -1));
  if (lights.length < next.lights.length) {
    const collected = next.collected + next.lights.length - lights.length;
    const completed = collected >= LIGHTS_GOAL;
    next = {
      ...next,
      lights,
      collected: completed ? 0 : collected,
      bonus: next.bonus + (completed ? LIGHTS_BONUS : 0)
    };
  }
  if (next.obstacles.some(obstacle => overlaps(player, obstacle, 2))) {
    next.status = "over";
  }
  return next;
};

const MAX_STEP = 1 / 30; // if the browser is slower than this, the game slows down
const GROUND_HEIGHT = 10;
const HOP_LENGTH = 36; // distance of each hop of Hops
const RESTART_DELAY = 0.45; // prevent restarting the game by accident
const BONUS_TIME = 1.5; // time displaying the message of the bonus
const JUMP_KEYS = ["Space", "ArrowUp"];
const STORAGE_KEY = "hops:christmas-runner:best";
const BULB_COLORS = ["R", "Y", "G", "B"];
const loadBest = () => {
  try {
    return Number(localStorage.getItem(STORAGE_KEY)) || 0;
  } catch (error) {
    return 0;
  }
};
const saveBest = best => {
  try {
    localStorage.setItem(STORAGE_KEY, String(best));
  } catch (error) {
    // localStorage is not available (e.g. private mode)
  }
};

// @description initialize the game. It only needs a canvas, and it uses the size that the canvas has in the page
const initChristmasRunner = canvas => {
  const ctx = canvas.getContext("2d");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const flakes = Array.from({
    length: 45
  }, (_, index) => ({
    x: Math.random(),
    y: Math.random(),
    speed: 9 + Math.random() * 16,
    size: index % 4 === 0 ? 2 : 1
  }));
  let game = createGame();
  let best = loadBest();
  let holding = false;
  let overTime = -RESTART_DELAY;
  let bonusTime = -BONUS_TIME;
  // size of the game in pixels of the sprites, and size of each one of them in pixels of the screen
  let width = 0;
  let height = 0;
  let ground = 0;
  let scale = 1;
  const paintHills = (opacity, parallax, base, size, length) => {
    const offset = Math.floor(game.distance * parallax);
    ctx.globalAlpha = opacity;
    for (let x = 0; x < width; x++) {
      const position = Math.floor((x + offset) / 2) * 2 / length;
      const hill = Math.round((base + size * Math.sin(position) + size * 0.5 * Math.sin(position * 2.3)) / 2) * 2;
      ctx.fillRect(x, ground - hill, 1, hill);
    }
    ctx.globalAlpha = 1;
  };
  const paintBackground = () => {
    ctx.fillStyle = COLORS.W;
    ctx.fillRect(0, 0, width, height);
    // the sky and the hills are the same blue, each one a bit darker
    ctx.fillStyle = COLORS.B;
    ctx.globalAlpha = 0.2;
    ctx.fillRect(0, 0, width, ground);
    paintHills(0.12, 0.12, 30, 8, 46);
    paintHills(0.16, 0.3, 15, 5, 30);
    ctx.fillStyle = COLORS.S;
    ctx.fillRect(0, ground, width, GROUND_HEIGHT);
    ctx.fillStyle = COLORS.W;
    const size = width + 32;
    for (let i = 0; i < 24; i++) {
      const x = ((i * 31 - game.distance) % size + size) % size - 16;
      ctx.fillRect(Math.round(x), ground + 2 + i * 3 % (GROUND_HEIGHT - 3), 5 + i % 3 * 3, 1);
    }
  };

  // garland at the top, with a bulb for each collected light
  const paintGarland = () => {
    const space = width / LIGHTS_GOAL;
    ctx.fillStyle = COLORS.K;
    for (let x = 0; x < width; x++) {
      ctx.fillRect(x, Math.round(4 * Math.sin(x % space / space * Math.PI)), 1, 1);
    }
    for (let i = 0; i < LIGHTS_GOAL; i++) {
      ctx.fillStyle = COLORS[i < game.collected ? BULB_COLORS[i % BULB_COLORS.length] : "W"];
      ctx.fillRect(Math.round((i + 0.5) * space) - 1, 5, 3, 4);
    }
  };
  const paintSnow = time => {
    ctx.fillStyle = COLORS.W;
    flakes.forEach(flake => {
      const x = ((flake.x * width - time * 4 - game.distance * 0.12) % width + width) % width;
      const y = (flake.y * height + time * flake.speed) % height;
      ctx.fillRect(Math.floor(x), Math.floor(y), flake.size, flake.size);
    });
  };
  const getHint = time => {
    if (game.status !== "running") {
      return game.status === "over" ? "Click or tap to try again" : "Click or tap to play";
    }
    if (time - bonusTime < BONUS_TIME) {
      return `+${LIGHTS_BONUS} points!`;
    }
    if (game.obstacles.some(obstacle => obstacle.y > 0 && obstacle.x > PLAYER.x) && game.distance < 3000) {
      return "Stay low!";
    }
    return game.jumps < 2 ? "Hold to jump higher" : "";
  };

  // the size and the position of the texts are in pixels of the sprites
  const paintText = (text, x, y, size, align = "center") => {
    ctx.font = `${size * scale}px "Jersey 10", monospace`;
    ctx.textAlign = align;
    ctx.fillText(text, Math.round(x * scale), Math.round(y * scale));
  };
  const paintTexts = time => {
    const score = String(getScore(game)).padStart(5, "0");
    const middle = Math.round((ground + 6) / 2);
    // without scaling the canvas, or the space between the letters is not correct
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = COLORS.D;
    paintText(best > 0 ? `Best ${best} / ${score}` : score, width - 6, 20, 8, "right");
    if (game.status !== "running") {
      paintText(game.status === "over" ? "Game over" : "Merry Christmas!", width / 2, middle, 18);
    }
    paintText(getHint(time), width / 2, middle + 11, 9);
  };
  const paint = time => {
    const running = game.status === "running";
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    paintBackground();
    paintGarland();
    game.lights.forEach(light => paintSprite(ctx, LIGHT, light.x, ground - light.y - light.height));
    game.obstacles.forEach(({
      kind,
      x,
      y,
      height
    }) => {
      const {
        frames
      } = OBSTACLES[kind];
      paintSprite(ctx, frames[Math.floor(time * 6) % frames.length], x, ground - y - height);
    });
    paintHops(ctx, PLAYER.x, ground - HOPS_HEIGHT - game.y, {
      direction: game.status === "ready" ? 0 : 2,
      hop: running && game.y === 0 ? game.distance / HOP_LENGTH % 1 : undefined,
      jumping: game.y > 0,
      blinking: game.status === "over" || !running && time % 3.6 > 3.45,
      hat: true
    });
    if (!reducedMotion) {
      paintSnow(time);
    }
    paintTexts(time);
  };
  const start = () => {
    if (game.status === "running" || performance.now() / 1000 - overTime < RESTART_DELAY) {
      return;
    }
    game = createGame("running");
    // while playing, touching the canvas does not scroll the page
    canvas.style.touchAction = "none";
  };
  const press = () => {
    holding = true;
    game = jump(game);
  };
  const release = () => {
    holding = false;
  };
  const resize = () => {
    const ratio = window.devicePixelRatio;
    canvas.width = Math.round(canvas.clientWidth * ratio);
    canvas.height = Math.round(canvas.clientHeight * ratio);
    scale = Math.round((canvas.clientWidth < 480 ? 2 : 3) * ratio);
    width = Math.ceil(canvas.width / scale);
    height = Math.ceil(canvas.height / scale);
    ground = height - GROUND_HEIGHT;
    paint(performance.now() / 1000);
  };
  let lastTime = 0;
  let frame = 0;
  const loop = now => {
    const time = now / 1000;
    const previous = game;
    game = updateGame(game, Math.min(MAX_STEP, time - lastTime), {
      holding,
      width
    });
    lastTime = time;
    if (game.bonus > previous.bonus) {
      bonusTime = time;
    }
    if (previous.status === "running" && game.status === "over") {
      overTime = time;
      canvas.style.touchAction = "";
      if (getScore(game) > best) {
        best = getScore(game);
        saveBest(best);
      }
    }
    paint(time);
    frame = window.requestAnimationFrame(loop);
  };

  // the keys only work when the canvas has the focus, to not block the scroll of the page
  canvas.addEventListener("keydown", event => {
    if (JUMP_KEYS.includes(event.code)) {
      event.preventDefault();
      if (!event.repeat) {
        press();
        start();
      }
    }
  });
  canvas.addEventListener("keyup", release);
  // the game starts with a click, so it does not start by accident when scrolling the page with the finger
  canvas.addEventListener("pointerdown", press);
  canvas.addEventListener("click", start);
  window.addEventListener("pointerup", release);
  window.addEventListener("pointercancel", release);
  new ResizeObserver(resize).observe(canvas);
  // the game is paused when it is not visible
  new IntersectionObserver(entries => {
    window.cancelAnimationFrame(frame);
    if (entries[entries.length - 1].isIntersecting) {
      frame = window.requestAnimationFrame(loop);
    }
  }).observe(canvas);
};

// available games, by id
const GAMES = {
  "christmas-runner": initChristmasRunner
};
// @description play a game in the provided canvas
const play = (canvas, id) => {
  if (!GAMES[id]) {
    throw new Error(`Unknown game '${id}'`);
  }
  GAMES[id](canvas);
};

export { play };
