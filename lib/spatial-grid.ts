// ──────────────────────────────────────────────────────────────────────────────
// SpatialHashGrid — O(N) build, O(1) 3x3 neighbor lookup using typed arrays.
// Zero per-frame heap allocations and zero recursion (immune to stack overflow).
// ──────────────────────────────────────────────────────────────────────────────

export class SpatialHashGrid {
  private cols = 1;
  private rows = 1;
  private cellSize = 64;
  private head: Int32Array = new Int32Array(1);
  private next: Int32Array = new Int32Array(0);

  configure(width: number, height: number, cellSize: number, count: number) {
    this.cellSize = Math.max(16, cellSize);
    this.cols = Math.max(1, Math.ceil(width / this.cellSize));
    this.rows = Math.max(1, Math.ceil(height / this.cellSize));

    const totalCells = this.cols * this.rows;
    if (this.head.length < totalCells) {
      this.head = new Int32Array(totalCells);
    }
    if (this.next.length < count) {
      this.next = new Int32Array(count);
    }
  }

  clear() {
    this.head.fill(-1, 0, this.cols * this.rows);
  }

  private clampCol(x: number): number {
    const cx = (x / this.cellSize) | 0;
    return cx < 0 ? 0 : cx >= this.cols ? this.cols - 1 : cx;
  }

  private clampRow(y: number): number {
    const cy = (y / this.cellSize) | 0;
    return cy < 0 ? 0 : cy >= this.rows ? this.rows - 1 : cy;
  }

  insert(index: number, x: number, y: number) {
    const cx = this.clampCol(x);
    const cy = this.clampRow(y);
    const bucket = cy * this.cols + cx;
    this.next[index] = this.head[bucket];
    this.head[bucket] = index;
  }

  /**
   * Fills `out` with neighboring particle indices from `(2 * cellRadius + 1)^2`
   * surrounding cells and returns the count (zero allocations, bounded by `out.length`).
   */
  queryNeighbors(
    x: number,
    y: number,
    out: Int32Array,
    cellRadius = 1
  ): number {
    let count = 0;
    const cap = out.length;
    const cx = this.clampCol(x);
    const cy = this.clampRow(y);

    const minX = cx > cellRadius ? cx - cellRadius : 0;
    const maxX = cx + cellRadius < this.cols ? cx + cellRadius : this.cols - 1;
    const minY = cy > cellRadius ? cy - cellRadius : 0;
    const maxY = cy + cellRadius < this.rows ? cy + cellRadius : this.rows - 1;

    for (let ny = minY; ny <= maxY; ny++) {
      const rowOffset = ny * this.cols;
      for (let nx = minX; nx <= maxX; nx++) {
        let idx = this.head[rowOffset + nx];
        while (idx !== -1 && count < cap) {
          out[count++] = idx;
          idx = this.next[idx];
        }
      }
    }
    return count;
  }
}
