let highestZ = 1;

class Paper {
  holdingPaper = false;
  mouseTouchX = 0;
  mouseTouchY = 0;
  mouseX = 0;
  mouseY = 0;
  prevMouseX = 0;
  prevMouseY = 0;
  velX = 0;
  velY = 0;
  rotation = Math.random() * 30 - 15;
  currentPaperX = 0;
  currentPaperY = 0;
  rotating = false;

  init(paper) {
    // Função utilitária para pegar coordenadas (mouse ou toque)
    const getCoords = (e) => {
      if (e.touches && e.touches.length > 0) {
        return { x: e.touches[0].clientX, y: e.touches[0].clientY };
      } else {
        return { x: e.clientX, y: e.clientY };
      }
    };

    const moveHandler = (e) => {
      const coords = getCoords(e);
      if (!this.rotating) {
        this.mouseX = coords.x;
        this.mouseY = coords.y;
        this.velX = this.mouseX - this.prevMouseX;
        this.velY = this.mouseY - this.prevMouseY;
      }

      const dirX = coords.x - this.mouseTouchX;
      const dirY = coords.y - this.mouseTouchY;
      const dirLength = Math.sqrt(dirX * dirX + dirY * dirY);
      const dirNormalizedX = dirLength ? dirX / dirLength : 0;
      const dirNormalizedY = dirLength ? dirY / dirLength : 0;

      const angle = Math.atan2(dirNormalizedY, dirNormalizedX);
      let degrees = (360 + Math.round(180 * angle / Math.PI)) % 360;

      if (this.rotating) {
        this.rotation = degrees;
      }

      if (this.holdingPaper) {
        if (!this.rotating) {
          this.currentPaperX += this.velX;
          this.currentPaperY += this.velY;
        }
        this.prevMouseX = this.mouseX;
        this.prevMouseY = this.mouseY;

        paper.style.transform = `translateX(${this.currentPaperX}px) translateY(${this.currentPaperY}px) rotateZ(${this.rotation}deg)`;
      }
    };

    // --- Eventos de movimento (mouse + toque) ---
    document.addEventListener('mousemove', moveHandler);
    document.addEventListener('touchmove', moveHandler, { passive: false });

    // --- Pressionar (mouse + toque) ---
    const downHandler = (e) => {
      if (this.holdingPaper) return;

      const coords = getCoords(e);
      this.holdingPaper = true;
      paper.style.zIndex = highestZ;
      highestZ += 1;

      this.mouseTouchX = coords.x;
      this.mouseTouchY = coords.y;
      this.prevMouseX = coords.x;
      this.prevMouseY = coords.y;

      // Se for botão direito do mouse → rotacionar
      if (e.button === 2) {
        this.rotating = true;
      }
    };

    paper.addEventListener('mousedown', downHandler);
    paper.addEventListener('touchstart', downHandler, { passive: false });

    // --- Soltar (mouse + toque) ---
    const upHandler = () => {
      this.holdingPaper = false;
      this.rotating = false;
    };

    window.addEventListener('mouseup', upHandler);
    window.addEventListener('touchend', upHandler);
  }
}

const papers = Array.from(document.querySelectorAll('.paper'));
papers.forEach(paper => {
  const p = new Paper();
  p.init(paper);
});
