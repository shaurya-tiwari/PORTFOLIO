// ──────────────────────────────────────────────────────────────────────────────
// Quadtree — spatial partitioning for the hero particle system.
// Extracted from hero.tsx so it's reusable and independently testable.
// ──────────────────────────────────────────────────────────────────────────────

type Boundary = { x: number; y: number; w: number; h: number };

export class Quadtree {
  boundary: Boundary;
  capacity: number;
  points: { x: number; y: number }[];
  divided: boolean;
  northeast: Quadtree | null;
  northwest: Quadtree | null;
  southeast: Quadtree | null;
  southwest: Quadtree | null;

  constructor(boundary: Boundary, capacity: number) {
    this.boundary = boundary;
    this.capacity = capacity;
    this.points = [];
    this.divided = false;
    this.northeast = null;
    this.northwest = null;
    this.southeast = null;
    this.southwest = null;
  }

  subdivide() {
    const { x, y } = this.boundary;
    const w = this.boundary.w / 2;
    const h = this.boundary.h / 2;

    this.northeast = new Quadtree({ x: x + w, y, w, h }, this.capacity);
    this.northwest = new Quadtree({ x, y, w, h }, this.capacity);
    this.southeast = new Quadtree({ x: x + w, y: y + h, w, h }, this.capacity);
    this.southwest = new Quadtree({ x, y: y + h, w, h }, this.capacity);
    this.divided = true;
  }

  insert(point: { x: number; y: number }): boolean {
    const { x, y } = point;
    if (
      x < this.boundary.x ||
      x >= this.boundary.x + this.boundary.w ||
      y < this.boundary.y ||
      y >= this.boundary.y + this.boundary.h
    ) {
      return false;
    }

    if (this.points.length < this.capacity) {
      this.points.push(point);
      return true;
    }

    if (!this.divided) this.subdivide();
    return Boolean(
      this.northeast!.insert(point) ||
      this.northwest!.insert(point) ||
      this.southeast!.insert(point) ||
      this.southwest!.insert(point)
    );
  }

  queryRange(range: Boundary, found: { x: number; y: number }[]): { x: number; y: number }[] {
    if (!this.intersects(range)) return found;

    for (const p of this.points) {
      if (
        p.x >= range.x &&
        p.x < range.x + range.w &&
        p.y >= range.y &&
        p.y < range.y + range.h
      ) {
        found.push(p);
      }
    }

    if (this.divided) {
      this.northwest!.queryRange(range, found);
      this.northeast!.queryRange(range, found);
      this.southwest!.queryRange(range, found);
      this.southeast!.queryRange(range, found);
    }

    return found;
  }

  intersects(range: Boundary): boolean {
    return !(
      range.x > this.boundary.x + this.boundary.w ||
      range.x + range.w < this.boundary.x ||
      range.y > this.boundary.y + this.boundary.h ||
      range.y + range.h < this.boundary.y
    );
  }
}
