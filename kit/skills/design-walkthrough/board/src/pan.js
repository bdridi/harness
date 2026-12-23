// @ts-check
// The hand: drag the board to move it, from anywhere with the right button, from anywhere that is
// not clickable with the left one; two fingers or the wheel move it too, a pinch or ctrl + wheel zooms.

/** @typedef {import("./camera.js").ViewBox} ViewBox */

const CLICKABLE = ".node.clickable, .chip, .more, .menu, .close";
const DRAG_THRESHOLD = 4;
const ZOOM_SPEED = .01;
const LEFT_BUTTON = 0, RIGHT_BUTTON = 2;

export class Hand {
  /** @type {{ id: number, x: number, y: number, isDragging: boolean } | null} */ grip = null;
  justDragged = false;

  /**
   * @param {SVGSVGElement} root
   * @param {{ viewBox: ViewBox | null, hold: (viewBox: ViewBox) => void }} camera
   */
  constructor(root, camera) {
    this.root = root;
    this.camera = camera;
    root.addEventListener("pointerdown", event => this.grab(event));
    root.addEventListener("pointermove", event => this.drag(event));
    root.addEventListener("pointerup", () => this.release());
    root.addEventListener("pointercancel", () => this.release());
    root.addEventListener("contextmenu", event => event.preventDefault());
    root.addEventListener("wheel", event => this.wheel(event), { passive: false });
    // The end of a drag is not a click on what lies under it.
    root.addEventListener("click", event => { if (this.justDragged) event.stopPropagation(); this.justDragged = false; }, { capture: true });
  }

  /** @param {PointerEvent} event */
  grab(event) {
    this.justDragged = false;
    const isOnClickable = event.target instanceof Element && isClickable(event.target);
    if (event.button !== RIGHT_BUTTON && (event.button !== LEFT_BUTTON || isOnClickable)) return;
    this.grip = { id: event.pointerId, x: event.clientX, y: event.clientY, isDragging: false };
  }

  /** @param {PointerEvent} event */
  drag(event) {
    if (!this.grip || event.pointerId !== this.grip.id || !this.camera.viewBox) return;
    const dx = event.clientX - this.grip.x, dy = event.clientY - this.grip.y;
    if (!this.grip.isDragging) {
      if (Math.hypot(dx, dy) < DRAG_THRESHOLD) return;
      this.grip.isDragging = true;
      this.root.setPointerCapture(this.grip.id);
      this.root.classList.add("dragging");
    }
    this.grip.x = event.clientX;
    this.grip.y = event.clientY;
    this.camera.hold(moved(this.camera.viewBox, dx, dy, this.unitsPerPixel()));
  }

  release() {
    this.justDragged = Boolean(this.grip?.isDragging);
    this.grip = null;
    this.root.classList.remove("dragging");
  }

  /** @param {WheelEvent} event */
  wheel(event) {
    event.preventDefault();
    const { viewBox } = this.camera;
    if (!viewBox) return;
    if (!event.ctrlKey && !event.metaKey) return this.camera.hold(moved(viewBox, -event.deltaX, -event.deltaY, this.unitsPerPixel()));
    const matrix = this.root.getScreenCTM();
    if (!matrix) return;
    const { x, y } = new DOMPoint(event.clientX, event.clientY).matrixTransform(matrix.inverse());
    this.camera.hold(zoomed(viewBox, Math.exp(event.deltaY * ZOOM_SPEED), [x, y]));
  }

  unitsPerPixel() {
    return 1 / (this.root.getScreenCTM()?.a ?? 1);
  }
}

/** The code inside an open box is read, not clicked: the hand holds there too. @param {Element} target */
const isClickable = target => Boolean(target.closest(CLICKABLE)) && !target.closest(".code");

/** @param {ViewBox} viewBox @param {number} dx @param {number} dy in pixels @param {number} unitsPerPixel @returns {ViewBox} */
export const moved = (viewBox, dx, dy, unitsPerPixel) => ({ ...viewBox, x: viewBox.x - dx * unitsPerPixel, y: viewBox.y - dy * unitsPerPixel });

/** The point under the pointer stays there. @param {ViewBox} viewBox @param {number} factor above 1 shows more @param {[number, number]} around @returns {ViewBox} */
export const zoomed = ({ x, y, width, height }, factor, [aroundX, aroundY]) =>
  ({ x: aroundX - (aroundX - x) * factor, y: aroundY - (aroundY - y) * factor, width: width * factor, height: height * factor });
