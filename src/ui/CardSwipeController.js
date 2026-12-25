/**
 * Smooth pointer/touch card-tilt drag & swipe physics controller.
 */
export class CardSwipeController {
  constructor(cardEl, callbacks = {}) {
    this.cardEl = cardEl;
    this.onPreview = callbacks.onPreview || (() => {});
    this.onCommit = callbacks.onCommit || (() => {});

    this.isDragging = false;
    this.locked = false;
    this.startX = 0;
    this.startY = 0;
    this.currentX = 0;
    this.activeSide = null;
    this.threshold = 82;

    this.handlePointerDown = this.handlePointerDown.bind(this);
    this.handlePointerMove = this.handlePointerMove.bind(this);
    this.handlePointerUp = this.handlePointerUp.bind(this);

    this.cardEl.addEventListener('pointerdown', this.handlePointerDown);
    window.addEventListener('pointermove', this.handlePointerMove);
    window.addEventListener('pointerup', this.handlePointerUp);
    window.addEventListener('pointercancel', this.handlePointerUp);
  }

  setLocked(locked) {
    this.locked = Boolean(locked);
  }

  resetPosition() {
    this.isDragging = false;
    this.currentX = 0;
    this.activeSide = null;
    this.cardEl.classList.remove('is-dragging', 'fly-left', 'fly-right', 'tilt-left', 'tilt-right');
    this.cardEl.style.transform = '';
    this.updateStamps(0);
    this.onPreview(null);
  }

  handlePointerDown(e) {
    if (this.locked) return;
    if (e.button !== undefined && e.button !== 0) return;

    this.isDragging = true;
    this.startX = e.clientX;
    this.startY = e.clientY;
    this.currentX = 0;
    this.cardEl.classList.add('is-dragging');
    this.cardEl.setPointerCapture?.(e.pointerId);
  }

  handlePointerMove(e) {
    if (!this.isDragging || this.locked) return;

    const dx = e.clientX - this.startX;
    const dy = (e.clientY - this.startY) * 0.14;
    this.currentX = dx;

    const rotate = Math.max(-18, Math.min(18, dx * 0.06));
    this.cardEl.style.transform = `translate3d(${dx}px, ${dy}px, 0) rotate(${rotate}deg)`;

    this.updateStamps(dx);

    const previewSide = dx <= -24 ? 'left' : dx >= 24 ? 'right' : null;
    if (previewSide !== this.activeSide) {
      this.activeSide = previewSide;
      this.onPreview(previewSide);
    }
  }

  handlePointerUp() {
    if (!this.isDragging) return;
    this.isDragging = false;
    this.cardEl.classList.remove('is-dragging');

    if (this.currentX <= -this.threshold) {
      this.commit('left');
    } else if (this.currentX >= this.threshold) {
      this.commit('right');
    } else {
      this.resetPosition();
    }
  }

  updateStamps(dx) {
    const leftStamp = this.cardEl.querySelector('.swipe-stamp-left');
    const rightStamp = this.cardEl.querySelector('.swipe-stamp-right');
    const leftOpacity = dx < -18 ? Math.min(1, Math.abs(dx) / this.threshold) : 0;
    const rightOpacity = dx > 18 ? Math.min(1, dx / this.threshold) : 0;

    if (leftStamp) leftStamp.style.opacity = String(leftOpacity);
    if (rightStamp) rightStamp.style.opacity = String(rightOpacity);

    this.cardEl.classList.toggle('tilt-left', dx < -24);
    this.cardEl.classList.toggle('tilt-right', dx > 24);
  }

  triggerSwipe(side) {
    if (this.locked) return;
    this.commit(side);
  }

  commit(side) {
    this.locked = true;
    this.onPreview(null);
    this.cardEl.classList.remove('is-dragging');
    this.cardEl.classList.add(side === 'left' ? 'fly-left' : 'fly-right');
    this.cardEl.style.transform =
      side === 'left'
        ? 'translate3d(-440px, 32px, 0) rotate(-24deg)'
        : 'translate3d(440px, 32px, 0) rotate(24deg)';

    window.setTimeout(() => {
      this.onCommit(side);
    }, 210);
  }

  destroy() {
    this.cardEl.removeEventListener('pointerdown', this.handlePointerDown);
    window.removeEventListener('pointermove', this.handlePointerMove);
    window.removeEventListener('pointerup', this.handlePointerUp);
    window.removeEventListener('pointercancel', this.handlePointerUp);
  }
}
