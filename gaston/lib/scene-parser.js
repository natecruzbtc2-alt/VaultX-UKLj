// Incremental parser for the streamed scene JSON: {"lines":[{...},{...}]}
// Emits each line object as soon as its closing brace arrives, so the first
// voice can start before Claude has finished writing the whole scene.
export class SceneStreamParser {
  constructor(onLine) {
    this.onLine = onLine;
    this.buf = "";
    this.depth = 0;
    this.inString = false;
    this.escape = false;
    this.start = -1;
    this.pos = 0;
  }

  push(chunk) {
    this.buf += chunk;
    for (; this.pos < this.buf.length; this.pos++) {
      const c = this.buf[this.pos];
      if (this.inString) {
        if (this.escape) this.escape = false;
        else if (c === "\\") this.escape = true;
        else if (c === '"') this.inString = false;
        continue;
      }
      if (c === '"') this.inString = true;
      else if (c === "{" || c === "[") {
        this.depth++;
        // depth 1 = outer object, 2 = lines array, 3 = a line object
        if (c === "{" && this.depth === 3) this.start = this.pos;
      } else if (c === "}" || c === "]") {
        if (c === "}" && this.depth === 3 && this.start >= 0) {
          const text = this.buf.slice(this.start, this.pos + 1);
          this.start = -1;
          try {
            this.onLine(JSON.parse(text));
          } catch {
            /* ignore a malformed line; the final parse is the source of truth */
          }
        }
        this.depth--;
      }
    }
  }
}
