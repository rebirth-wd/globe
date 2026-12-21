# Pool Table Interactive Effect - Complete Documentation

## Overview
This document describes the interactive pool table physics effect implemented in the Globe Hotel website. The effect features 4 pool balls with realistic physics, a pool cue that follows the mouse, and click-to-hit interaction.

## File Structure

### Main Component
- **File**: `src/components/PoolTableSection.astro`
- **Purpose**: Contains all markup, styles, and physics logic

### Image Assets
- **Balls**: `src/assets/images/backgrounds/balls/`
  - `red.png` - Red pool ball (232×233px source, rendered 30% smaller)
  - `yellow.png` - Yellow pool ball (232×233px source, rendered 30% smaller)
  - `white.png` - White pool ball (232×233px source, rendered 30% smaller)
  - `black.png` - Black pool ball (232×233px source, rendered 30% smaller)
- **Cue**: `src/assets/images/backgrounds/pool-table/cue.png`
  - Pool cue image with tip on the right side
- **Background**: `src/assets/images/backgrounds/`
  - `join-bg-top.png` - Top section (cushion/rail area)
  - `join-bg-middle.png` - Middle section (playing surface)
  - `join-bg-bottom.png` - Bottom section (cushion/rail area)

### Integration Point
- **File**: `src/components/sections/home/JoinUs.astro`
- **Purpose**: Hosts the background images that the pool table overlays

---

## Component Structure

### PoolTableSection.astro

#### Frontmatter (Lines 1-7)
```astro
---
import redBall from '@assets/images/backgrounds/balls/red.png';
import yellowBall from '@assets/images/backgrounds/balls/yellow.png';
import whiteBall from '@assets/images/backgrounds/balls/white.png';
import blackBall from '@assets/images/backgrounds/balls/black.png';
import cue from '@assets/images/backgrounds/pool-table/cue.png';
---
```

#### HTML Markup (Lines 9-26)
```html
<section
  id="pool-table"
  class="relative z-10 w-full select-none overflow-hidden"
>
  <div class="pool-ball" data-ball="0">
    <img src={redBall.src} alt="" class="pool-ball-img" />
  </div>
  <div class="pool-ball" data-ball="1">
    <img src={yellowBall.src} alt="" class="pool-ball-img" />
  </div>
  <div class="pool-ball" data-ball="2">
    <img src={whiteBall.src} alt="" class="pool-ball-img" />
  </div>
  <div class="pool-ball" data-ball="3">
    <img src={blackBall.src} alt="" class="pool-ball-img" />
  </div>
  <img src={cue.src} alt="" class="pool-cue" />
</section>
```

**Key Points:**
- Section has `z-index: 10` to overlay the JoinUs section
- No fixed height - dynamically matches JoinUs section height via JavaScript
- 4 balls with `data-ball` attributes (0-3)
- White ball is index 2 (the one the cue aims at)
- Cue image positioned absolutely with `transform-origin: right center`

#### CSS Styles (Lines 28-48)
```css
.pool-ball {
  position: absolute;
  top: 0;
  left: 0;
  filter: drop-shadow(0 25px 30px rgba(0, 0, 0, 0.8));
}

.pool-ball-img {
  display: block;
}

.pool-cue {
  position: absolute;
  top: 0;
  left: 0;
  transform-origin: right center;
  pointer-events: none;
  z-index: 5;
}
```

**Key Points:**
- Balls use `filter: drop-shadow` for realistic shadow effect
- Cue has `transform-origin: right center` so it rotates around its tip
- Cue has `pointer-events: none` so it doesn't interfere with mouse events
- Cue has `z-index: 5` to appear above balls

---

## Physics System

### Constants (Lines 59-62)
```javascript
const FRICTION = 0.986;      // Velocity damping per frame
const MAX_SPEED = 31.2;      // Maximum velocity magnitude (30% higher so hits aren't clamped)
const RESTITUTION = 0.85;    // Bounce energy retention (0-1)
const HIT_FORCE = 45.5;      // Force applied when clicking to hit (30% stronger)
```

### Dynamic Variables (Lines 63-66)
```javascript
let W = table.clientWidth;                    // Table width
let H = joinUs.offsetHeight;                  // Table height (matches JoinUs)
let r = balls[0].offsetWidth / 2;             // Ball radius (81px for 162px rendered balls)
let TOP_RAIL = topImage ? topImage.offsetHeight : 270;  // Top boundary
```

**Important:**
- `TOP_RAIL` is dynamically calculated from the top background image height
- This ensures the boundary matches the visual cushion regardless of screen size

### Height Synchronization (Lines 68-88)
```javascript
function syncHeight() {
  H = joinUs.offsetHeight;
  table.style.height = H + 'px';
  table.style.marginBottom = '-' + H + 'px';
}
syncHeight();

// Recalculate when images load
const joinImages = joinUs.querySelectorAll('img');
joinImages.forEach((img) => {
  if (!img.complete) {
    img.addEventListener('load', () => {
      TOP_RAIL = topImage ? topImage.offsetHeight : 270;
      syncHeight();
      for (const b of state) {
        clampBall(b);
      }
    });
  }
});
```

**Purpose:**
- Pool table section overlays JoinUs section using negative margin
- Recalculates when background images finish loading
- Ensures physics boundaries match visual boundaries

### Ball State Interface (Lines 90-108)
```javascript
interface BallState {
  x: number;              // Center X position
  y: number;              // Center Y position
  vx: number;             // Velocity X
  vy: number;             // Velocity Y
  setX: (v: number) => void;  // GSAP quickSetter for X position
  setY: (v: number) => void;  // GSAP quickSetter for Y position
  hit: boolean;           // Whether ball has been hit in current set
}

const state: BallState[] = balls.map((el) => ({
  x: 0,
  y: 0,
  vx: 0,
  vy: 0,
  setX: gsap.quickSetter(el, 'x', 'px'),
  setY: gsap.quickSetter(el, 'y', 'px'),
  hit: false,
}));

const whiteBall = state[2]; // White ball is index 2
```

**Key Points:**
- Uses GSAP `quickSetter` for high-performance DOM updates
- Tracks hit state to implement "one hit per set" rule
- White ball (index 2) is the target ball for the cue

### Mouse Tracking (Lines 112-114)
```javascript
let mx = -9999;
let my = -9999;
let cueFrozen = false;
```

- `mx`, `my`: Mouse position relative to table
- `cueFrozen`: Prevents cue from following mouse after hit

### Cue Positioning Helpers (Lines 116-132)
```javascript
const setCueX = gsap.quickSetter(cue, 'x', 'px');
const setCueY = gsap.quickSetter(cue, 'y', 'px');
const setCueRotation = gsap.quickSetter(cue, 'rotation', 'deg');
let cueWidth = 0;
let cueHeight = 0;

// Wait for cue image to load to get dimensions
if (cue.complete) {
  cueWidth = cue.offsetWidth;
  cueHeight = cue.offsetHeight;
} else {
  cue.addEventListener('load', () => {
    cueWidth = cue.offsetWidth;
    cueHeight = cue.offsetHeight;
  });
}
```

---

## Initialization

### Starting Positions (Lines 134-170)
```javascript
function initializePositions() {
  const minX = r;
  const maxX = W - r;
  const minY = TOP_RAIL + r;
  const maxY = H - r;

  // 2x2 grid with 1px gap between balls
  const gap = 1;
  const spacing = r * 2 + gap; // diameter + gap

  // Center the 2x2 block in the playable area
  const blockWidth = spacing;
  const blockHeight = spacing;
  const centerX = (minX + maxX) / 2;
  const centerY = (minY + maxY) / 2;

  // Positions for 2x2 grid (top-left, top-right, bottom-left, bottom-right)
  const positions = [
    { x: centerX - spacing / 2, y: centerY - spacing / 2 }, // top-left (red)
    { x: centerX + spacing / 2, y: centerY - spacing / 2 }, // top-right (yellow)
    { x: centerX - spacing / 2, y: centerY + spacing / 2 }, // bottom-left (white)
    { x: centerX + spacing / 2, y: centerY + spacing / 2 }, // bottom-right (black)
  ];

  for (let i = 0; i < state.length; i++) {
    state[i].x = positions[i].x;
    state[i].y = positions[i].y;
    state[i].vx = 0;
    state[i].vy = 0;
  }

  // Clamp to bounds
  for (const b of state) {
    b.x = Math.max(minX, Math.min(maxX, b.x));
    b.y = Math.max(minY, Math.min(maxY, b.y));
  }
}
```

**Key Points:**
- Balls start in a 2x2 formation centered in the playable area
- 1px gap between balls (almost touching but not overlapping)
- All balls are clamped to valid bounds

### Ball Clamping (Lines 172-197)
```javascript
function clampBall(b: BallState) {
  const minX = r;
  const maxX = W - r;
  const minY = TOP_RAIL + r;
  const maxY = H - r;

  if (b.x - r < 0) {
    b.x = r;
    b.vx = Math.abs(b.vx) * RESTITUTION;
  }
  if (b.x + r > W) {
    b.x = W - r;
    b.vx = -Math.abs(b.vx) * RESTITUTION;
  }
  if (b.y - r < TOP_RAIL) {
    b.y = TOP_RAIL + r;
    b.vy = Math.abs(b.vy) * RESTITUTION;
  }
  if (b.y + r > H) {
    b.y = H - r;
    b.vy = -Math.abs(b.vy) * RESTITUTION;
  }

  b.x = Math.max(minX, Math.min(maxX, b.x));
  b.y = Math.max(minY, Math.min(maxY, b.y));
}
```

**Purpose:**
- Ensures balls never leave the playable area
- Applies restitution (energy loss) on bounce
- Handles all 4 boundaries: left (0), right (W), top (TOP_RAIL), bottom (H)

---

## Event Handlers

### Mouse Movement (Lines 201-210)
```javascript
table.addEventListener('pointermove', (e) => {
  const rect = table.getBoundingClientRect();
  mx = e.clientX - rect.left;
  my = e.clientY - rect.top;
});

table.addEventListener('pointerleave', () => {
  mx = -9999;
  my = -9999;
});
```

**Purpose:**
- Tracks mouse position relative to table
- Resets to -9999 when mouse leaves (hides cue)

### Click to Hit (Lines 212-236)
```javascript
table.addEventListener('click', () => {
  // Check if any ball has been hit (one hit per set)
  const anyHit = state.some((b) => b.hit);
  if (anyHit) return;

  // Calculate direction from mouse to white ball (opposite of cue direction)
  const dx = whiteBall.x - mx;
  const dy = whiteBall.y - my;
  const dist = Math.hypot(dx, dy);

  if (dist > 0) {
    // Apply velocity to white ball in the direction away from the mouse
    whiteBall.vx += (dx / dist) * HIT_FORCE;
    whiteBall.vy += (dy / dist) * HIT_FORCE;

    // Mark ALL balls as hit (one hit per set for all balls)
    for (const b of state) {
      b.hit = true;
    }

    // Freeze the cue in place
    cueFrozen = true;
  }
});
```

**Key Points:**
- Click anywhere in the pool table to hit
- Ball shoots in direction away from mouse (opposite of cue)
- All balls marked as hit (one hit per set rule)
- Cue freezes in place until all balls stop

---

## Physics Loop (Lines 238-345)

### Main Loop Structure
```javascript
gsap.ticker.add(() => {
  const dt = gsap.ticker.deltaRatio(60);
  
  // 1. Check if all balls stopped
  // 2. Update cue position
  // 3. Apply friction and speed cap
  // 4. Integrate position
  // 5. Handle rail collisions
  // 6. Handle ball-to-ball collisions
  // 7. Sync DOM
});
```

### 1. Check if All Balls Stopped (Lines 241-249)
```javascript
const STOP_THRESHOLD = 0.1;
const allStopped = state.every((b) => Math.hypot(b.vx, b.vy) < STOP_THRESHOLD);
if (allStopped) {
  for (const b of state) {
    b.hit = false;
  }
  cueFrozen = false;
}
```

**Purpose:**
- When all balls stop moving (velocity < 0.1), reset hit state
- Unfreeze cue so it can follow mouse again

### 2. Update Cue Position (Lines 251-275)
```javascript
if (!cueFrozen && cueWidth > 0 && mx > -9000) {
  const dx = mx - whiteBall.x;
  const dy = my - whiteBall.y;
  const dist = Math.hypot(dx, dy);

  if (dist > 0) {
    // Calculate angle from white ball to mouse, then add 180 to flip the cue direction
    const angle = Math.atan2(dy, dx) * (180 / Math.PI) + 180;

    // Calculate tip position (where cue touches the ball edge, on the side facing the mouse)
    const tipX = whiteBall.x + (dx / dist) * r;
    const tipY = whiteBall.y + (dy / dist) * r;

    // Position cue so its right-center (tip) is at tipX, tipY
    const cueLeft = tipX - cueWidth;
    const cueTop = tipY - cueHeight / 2;

    setCueX(cueLeft);
    setCueY(cueTop);
    setCueRotation(angle);
  }
}
```

**Key Points:**
- Cue only updates when not frozen
- Tip always touches white ball's circumference
- Angle calculated from ball to mouse, then flipped 180° so body points toward mouse
- Uses `transform-origin: right center` so rotation happens at the tip

### 3. Friction and Speed Cap (Lines 277-289)
```javascript
for (const b of state) {
  const damp = Math.pow(FRICTION, dt);
  b.vx *= damp;
  b.vy *= damp;

  const speed = Math.hypot(b.vx, b.vy);
  if (speed > MAX_SPEED) {
    const scale = MAX_SPEED / speed;
    b.vx *= scale;
    b.vy *= scale;
  }
}
```

**Purpose:**
- Applies frame-rate-independent friction
- Prevents balls from moving too fast (tunneling through walls)

### 4. Integrate Position (Lines 291-295)
```javascript
for (const b of state) {
  b.x += b.vx * dt;
  b.y += b.vy * dt;
}
```

### 5. Rail Collisions (Lines 297-300)
```javascript
for (const b of state) {
  clampBall(b);
}
```

### 6. Ball-to-Ball Collisions (Lines 302-338)
```javascript
for (let i = 0; i < state.length; i++) {
  for (let j = i + 1; j < state.length; j++) {
    const a = state[i];
    const b = state[j];
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const dist = Math.hypot(dx, dy);
    const minDist = r * 2;

    if (dist > 0 && dist < minDist) {
      const nx = dx / dist;
      const ny = dy / dist;

      // Separate overlapping balls
      const overlap = (minDist - dist) * 0.5;
      a.x -= nx * overlap;
      a.y -= ny * overlap;
      b.x += nx * overlap;
      b.y += ny * overlap;

      // Re-clamp both balls
      clampBall(a);
      clampBall(b);

      // Calculate impulse
      const relNormalVel = (a.vx - b.vx) * nx + (a.vy - b.vy) * ny;
      if (relNormalVel > 0) {
        const impulse = relNormalVel * RESTITUTION;
        a.vx -= impulse * nx;
        a.vy -= impulse * ny;
        b.vx += impulse * nx;
        b.vy += impulse * ny;
      }
    }
  }
}
```

**Key Points:**
- Checks all unique pairs (i < j)
- Separates overlapping balls equally
- Applies elastic collision impulse
- Re-clamps after separation to prevent clipping through walls

### 7. Sync DOM (Lines 340-344)
```javascript
for (const b of state) {
  b.setX(b.x - r);
  b.setY(b.y - r);
}
```

**Purpose:**
- Updates ball positions in DOM
- Subtracts radius because balls are positioned by top-left corner, not center

---

## Resize Handler (Lines 347-355)
```javascript
window.addEventListener('resize', () => {
  W = table.clientWidth;
  r = balls[0].offsetWidth / 2;
  TOP_RAIL = topImage ? topImage.offsetHeight : 270;
  syncHeight();
  for (const b of state) {
    clampBall(b);
  }
});
```

**Purpose:**
- Recalculates all dimensions on window resize
- Ensures physics boundaries match new layout

---

## JoinUs Section Integration

### JoinUs.astro Structure
```astro
---
import joinBgTop from '@assets/images/backgrounds/join-bg-top.png';
import joinBgMiddle from '@assets/images/backgrounds/join-bg-middle.png';
import joinBgBottom from '@assets/images/backgrounds/join-bg-bottom.png';
---

<section class="JoinUs" id="JoinUs" aria-labelledby="join-us-title">
  <div class="join-us-images">
    <img
      class="pointer-events-none w-full h-auto select-none block"
      src={joinBgTop.src}
      alt=""
      aria-hidden="true"
      draggable="false"
      data-join-top
    />
    <img
      class="pointer-events-none w-full h-auto select-none block"
      src={joinBgMiddle.src}
      alt=""
      aria-hidden="true"
      draggable="false"
      data-join-middle
    />
    <img
      class="pointer-events-none w-full h-auto select-none block"
      src={joinBgBottom.src}
      alt=""
      aria-hidden="true"
      draggable="false"
      data-join-bottom
    />
  </div>
</section>
```

**Key Points:**
- Three background images stacked vertically
- Top image defines the top cushion/rail area (TOP_RAIL boundary)
- Middle image is the playing surface
- Bottom image defines the bottom cushion/rail area (BOTTOM_RAIL boundary)
- `data-join-top` / `data-join-bottom` attributes allow JavaScript to measure rail heights
- Images are `pointer-events-none` so they don't interfere with pool table interaction

---

## Interaction Flow

1. **Mouse Movement**
   - Cue follows mouse, always pointing at white ball center
   - Tip touches white ball's circumference on the side facing the mouse
   - Body extends away from mouse

2. **Click to Hit**
   - Click anywhere in pool table section
   - White ball shoots in direction away from mouse
   - Cue freezes in place
   - All balls marked as "hit" (one hit per set)

3. **Physics Simulation**
   - Balls bounce off walls and each other
   - Friction gradually slows balls down
   - Energy lost on each collision (restitution = 0.85)

4. **Reset**
   - When all balls stop moving (velocity < 0.1)
   - Hit state resets for all balls
   - Cue unfreezes and follows mouse again

---

## Performance Considerations

1. **GSAP QuickSetter**
   - Uses `gsap.quickSetter()` for high-performance DOM updates
   - Avoids style recalculation overhead

2. **GSAP Ticker**
   - Uses `gsap.ticker.add()` for frame-rate-independent physics
   - `deltaRatio(60)` normalizes to 60fps

3. **Event Delegation**
   - Single event listener on table for all mouse events
   - No per-ball event listeners

4. **Image Optimization**
   - Astro's built-in image optimization
   - PNGs with transparent backgrounds
   - Drop shadows applied via CSS filter (not baked into images)

---

## Customization Points

### Physics Constants
```javascript
const FRICTION = 0.986;      // Lower = more friction
const MAX_SPEED = 24;        // Maximum velocity
const RESTITUTION = 0.85;    // Bounce energy (0 = no bounce, 1 = perfect bounce)
const HIT_FORCE = 35;        // Click force multiplier
```

### Ball Configuration
- Change ball count by adding/removing `.pool-ball` divs
- Update `whiteBall` index if white ball position changes
- Adjust starting positions in `initializePositions()`

### Visual Styling
- Ball/cue size: Change `SPRITE_SCALE` in `PoolTableSection.astro` (currently 0.7 = 30% smaller)
- Drop shadow: Adjust `filter: drop-shadow()` values
- Cue appearance: Modify cue image or CSS

### Boundaries
- `TOP_RAIL`: Automatically calculated from top image height
- Can be hardcoded if needed: `let TOP_RAIL = 270;`

---

## Troubleshooting

### Balls not visible
- Check that ball images are in correct location
- Verify `data-ball` attributes are present
- Check browser console for errors

### Cue not following mouse
- Ensure `cueFrozen` is false
- Check that mouse coordinates are being tracked
- Verify cue image has loaded (check `cueWidth > 0`)

### Balls flying off screen
- Check `clampBall()` is being called
- Verify `TOP_RAIL` is calculated correctly
- Ensure `syncHeight()` is running on resize

### One hit per set not working
- Check that `hit` flag is being set on click
- Verify `allStopped` check is working
- Ensure `STOP_THRESHOLD` is appropriate (0.1)

---

## Future Enhancements

Potential improvements that could be added:

1. **Cue Animation**
   - Pull back and snap forward on click
   - Visual feedback before hit

2. **Sound Effects**
   - Ball collision sounds
   - Rail bounce sounds
   - Cue hit sound

3. **Score Tracking**
   - Track ball pockets
   - Display score

4. **Multiplayer**
   - Turn-based play
   - Network synchronization

5. **Advanced Physics**
   - Spin/curve shots
   - Variable hit force based on mouse speed
   - More realistic collision response

---

## Credits

- **Physics Engine**: Custom implementation using GSAP
- **Images**: Custom pool ball and cue graphics
- **Integration**: Astro + Tailwind CSS
- **Animation Library**: GSAP (GreenSock Animation Platform)

---

## License

This code is part of the Globe Hotel website project.

---

**Document Version**: 1.0  
**Last Updated**: 2026-12-17  
**Author**: Hermes Agent
