// A conservative starting point for mobile GPUs. Consecutive slow seconds
// lower the cost without reacting to one-off shader compilation or loading.
export class LandscapeQuality {
  constructor({ deviceMemory, hardwareConcurrency }, coarse, dpr) {
    this.level = deviceMemory <= 2 || hardwareConcurrency <= 2 ? 0 :
      coarse || deviceMemory <= 4 || hardwareConcurrency <= 4 || dpr > 2 ? 1 : 2;
    this.elapsed = this.frames = this.slow = this.strikes = 0;
  }

  get pixelRatio() { return [1, 1.25, 1.5][this.level]; }
  get shadowSize() { return [0, 512, 1024][this.level]; }

  sample(dt) {
    if (!this.level) return false;
    this.elapsed += dt;
    this.frames++;
    if (dt > 0.025) this.slow++;
    if (this.elapsed < 1) return false;
    this.strikes = this.slow > this.frames * 0.05 ? this.strikes + 1 : 0;
    this.elapsed = this.frames = this.slow = 0;
    if (this.strikes < 2) return false;
    this.strikes = 0;
    this.level--;
    return true;
  }
}
