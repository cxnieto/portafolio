/** The real game, with rules. It is the same one the network watched to learn: dreamcart/game.py. */
export const S = 48;
const PADDLE = 8, FLOOR = 44, ROWS = [6, 8, 10, 12];

export class Breakout {
  private bricks!: boolean[][];
  private paddle!: number;
  ball!: [number, number];
  private speed!: [number, number];
  constructor() {
    this.reset();
  }
  private reset() {
    this.bricks = ROWS.map(() => Array<boolean>(11).fill(true));
    this.paddle = 2 + Math.floor(Math.random() * (S - 4 - PADDLE));
    this.ball = [10 + Math.floor(Math.random() * 28), 24];
    this.speed = [Math.random() < 0.5 ? -1 : 1, 1];
  }
  frame() {
    const f = new Uint8Array(S * S);
    for (let i = 0; i < S; i++) f[i] = f[S + i] = f[i * S] = f[i * S + 1] = f[i * S + S - 1] = f[i * S + S - 2] = 1;
    ROWS.forEach((y, r) => this.bricks[r].forEach((on, c) => on && f.fill(2, y * S + 3 + c * 4, y * S + 6 + c * 4)));
    for (const y of [FLOOR, FLOOR + 1]) f.fill(3, y * S + this.paddle, y * S + this.paddle + PADDLE);
    const [x, y] = this.ball;
    for (const v of [y, y + 1]) if (v < S) f.fill(3, v * S + x, v * S + x + 2);
    return f;
  }
  private brickAt(x: number, y: number) {
    const r = ROWS.indexOf(y), c = Math.floor((x - 3) / 4);
    return r >= 0 && c >= 0 && c < 11 && x - 3 - c * 4 < 3 && this.bricks[r][c] ? ([r, c] as const) : null;
  }
  /** Follows the ball, as the player that taught the network did. */
  pilot() {
    const target = this.ball[0] + 1 - PADDLE / 2;
    return this.paddle < target - 1 ? 2 : this.paddle > target + 1 ? 0 : 1;
  }
  /** Returns true when the ball was lost and the board starts again. */
  step(action: number) {
    this.paddle = Math.min(Math.max(this.paddle + (action - 1) * 2, 2), S - 2 - PADDLE);
    const [x, y] = this.ball;
    let [vx, vy] = this.speed, nx = x + vx, ny = y + vy;
    if (nx < 2 || nx + 2 > S - 2) [nx, vx] = [x - vx, -vx];
    if (ny < 2) [ny, vy] = [y - vy, -vy];
    const hit = this.brickAt(nx, ny) ?? this.brickAt(nx, ny + 1) ?? this.brickAt(nx + 1, ny) ?? this.brickAt(nx + 1, ny + 1);
    if (hit) {
      this.bricks[hit[0]][hit[1]] = false;
      [vy, ny] = [-vy, y];
    }
    if (vy > 0 && ny + 2 > FLOOR && y + 2 <= FLOOR && this.paddle - 1 <= nx && nx <= this.paddle + PADDLE - 1) [vy, ny, vx] = [-1, FLOOR - 2, nx + 1 < this.paddle + PADDLE / 2 ? -1 : 1];
    [this.ball, this.speed] = [[nx, ny], [vx, vy]];
    const over = ny > S - 2 || !this.bricks.some((r) => r.some(Boolean));
    if (over) this.reset();
    return over;
  }
}
