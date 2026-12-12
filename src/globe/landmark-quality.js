// A conservative starting point for mobile GPUs. Consecutive slow seconds
// lower the cost without reacting to one-off shader compilation or loading.
export class LandscapeQuality {
  constructor({ deviceMemory, hardwareConcurrency }, coarse, dpr) {
    this.level = deviceMemory <= 2 || hardwareConcurrency <= 2 ? 0 :
      coarse || deviceMemory <= 4 || hardwareConcurrency <= 4 || dpr > 2 ? 1 : 2;
    this.ceiling = this.level;
    this.sinceUpgrade = Infinity;
    this.elapsed = this.frames = this.slow = this.strikes = this.stable = 0;
  }

  get pixelRatio() { return [1, 1.25, 1.5][this.level]; }
  get shadowSize() { return [0, 512, 1024][this.level]; }

  sample(dt) {
    this.elapsed += dt;
    this.sinceUpgrade += dt;
    this.frames++;
    if (dt > 0.025) this.slow++;
    if (this.elapsed < 1) return false;
    this.strikes = this.slow > this.frames * 0.05 ? this.strikes + 1 : 0;
    this.stable = !this.slow && this.frames / this.elapsed >= 57 ? this.stable + 1 : 0;
    this.elapsed = this.frames = this.slow = 0;
    // Recover one step at a time, never exceeding the device's initial budget.
    if (this.stable >= 10 && this.level < this.ceiling) {
      this.level++;
      this.sinceUpgrade = 0;
      this.stable = 0;
      return true;
    }
    if (!this.level) return false;
    if (this.strikes < 2) return false;
    this.strikes = 0;
    this.level--;
    // A failed recovery establishes a ceiling for this session. Rebuilding
    // shadows every few seconds is costlier than holding a stable frame rate.
    if (this.sinceUpgrade < 15) this.ceiling = this.level;
    return true;
  }
}
