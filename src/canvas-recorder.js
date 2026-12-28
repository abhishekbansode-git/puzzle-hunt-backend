/**
 * Recording Canvas 2D Context for headless Cloudflare Workers.
 * Captures exact Canvas draw commands into a compact JSON display list
 * that v2/frontend/canvas-player.js replays natively at any resolution.
 */
import { ASSET_DIMS } from './asset-dims.js';

function roundNum(v, decimals = 2) {
  if (typeof v !== 'number' || !Number.isFinite(v)) return v;
  const f = decimals === 4 ? 1e4 : (decimals === 2 ? 1e2 : Math.pow(10, decimals));
  const r = Math.round(v * f) / f;
  return Object.is(r, -0) ? 0 : r;
}

class RecordedPath2D {
  constructor(d) {
    this.__d = String(d || '');
  }
}

export function createAssetRef(src) {
  const dims = ASSET_DIMS[src];
  const w = dims ? dims[0] : 1;
  const h = dims ? dims[1] : 1;
  return { __asset: src, width: w, height: h, naturalWidth: w, naturalHeight: h };
}

export function createRecordingContext(subCanvases, nextSubIdRef) {
  const ops = [];
  let state = {
    fillStyle: undefined,
    strokeStyle: undefined,
    font: undefined,
    lineWidth: undefined,
    lineCap: undefined,
    lineJoin: undefined,
    textAlign: undefined,
    textBaseline: undefined,
    globalAlpha: undefined,
    globalCompositeOperation: undefined,
    imageSmoothingEnabled: undefined,
    imageSmoothingQuality: undefined
  };
  const stateStack = [];

  const makeProp = (name) => ({
    get() { return state[name]; },
    set(val) {
      if (state[name] !== undefined && Object.is(state[name], val)) return;
      state[name] = val;
      ops.push(['prop', name, val]);
    },
    enumerable: true,
    configurable: true
  });

  const ctx = {
    __ops: ops,
    __isRecorder: true,
    __emit(op) {
      ops.push(op);
      if (op && op[0] === 'ht') {
        state.font = undefined;
      } else if (op && op[0] === 'het') {
        state.textAlign = undefined;
        state.fillStyle = undefined;
      }
    },
    __createSubCanvas(w, h) {
      const id = nextSubIdRef.id++;
      const subCtx = createRecordingContext(subCanvases, nextSubIdRef);
      const canvas = { __subId: id, width: w, height: h, getContext: () => subCtx };
      subCanvases.push({ id, w, h, ops: subCtx.__ops });
      return canvas;
    },

    save() {
      stateStack.push({ ...state });
      ops.push(['save']);
    },
    restore() {
      if (stateStack.length > 0) state = stateStack.pop();
      ops.push(['restore']);
    },
    setTransform(a, b, c, d, e, f) { ops.push(['stf', roundNum(a, 4), roundNum(b, 4), roundNum(c, 4), roundNum(d, 4), roundNum(e), roundNum(f)]); },
    translate(x, y) { ops.push(['tr', roundNum(x), roundNum(y)]); },
    scale(x, y) { ops.push(['sc', roundNum(x, 4), roundNum(y, 4)]); },
    rotate(rad) { ops.push(['rot', roundNum(rad, 4)]); },

    beginPath() { ops.push(['bp']); },
    closePath() { ops.push(['cp']); },
    moveTo(x, y) { ops.push(['mt', roundNum(x), roundNum(y)]); },
    lineTo(x, y) { ops.push(['lt', roundNum(x), roundNum(y)]); },
    quadraticCurveTo(cpx, cpy, x, y) { ops.push(['qct', roundNum(cpx), roundNum(cpy), roundNum(x), roundNum(y)]); },
    arc(x, y, r, s, e, ccw = false) { ops.push(['arc', roundNum(x), roundNum(y), roundNum(r), roundNum(s, 4), roundNum(e, 4), ccw ? 1 : 0]); },
    rect(x, y, w, h) { ops.push(['rect', roundNum(x), roundNum(y), roundNum(w), roundNum(h)]); },

    fill(p) {
      if (p && p.__d !== undefined) ops.push(['fillP', p.__d]);
      else ops.push(['fill']);
    },
    stroke(p) {
      if (p && p.__d !== undefined) ops.push(['strokeP', p.__d]);
      else ops.push(['stroke']);
    },
    fillRect(x, y, w, h) { ops.push(['fr', roundNum(x), roundNum(y), roundNum(w), roundNum(h)]); },
    strokeRect(x, y, w, h) { ops.push(['sr', roundNum(x), roundNum(y), roundNum(w), roundNum(h)]); },
    clearRect(x, y, w, h) { ops.push(['cr', roundNum(x), roundNum(y), roundNum(w), roundNum(h)]); },
    setLineDash(arr) { ops.push(['dash', Array.isArray(arr) ? arr.map(roundNum) : []]); },

    fillText(text, x, y) { ops.push(['ft', String(text), roundNum(x), roundNum(y)]); },
    strokeText(text, x, y) { ops.push(['stxt', String(text), roundNum(x), roundNum(y)]); },

    drawImage(img, ...args) {
      const nums = args.map(roundNum);
      if (img && img.__tintMaze) {
        ops.push(['dMaze', img.__tintMaze, ...nums]);
      } else if (img && typeof img.__subId === 'number') {
        ops.push(['dSub', img.__subId, ...nums]);
      } else if (img && img.__asset) {
        ops.push(['dImg', img.__asset, ...nums]);
      }
    }
  };

  Object.keys(state).forEach((name) => Object.defineProperty(ctx, name, makeProp(name)));
  return ctx;
}

export function createCardRecorder(outW = 2480, outH = 3508) {
  const subCanvases = [];
  const nextSubIdRef = { id: 0 };
  const ctx = createRecordingContext(subCanvases, nextSubIdRef);
  return {
    ctx,
    RecordedPath2D,
    finalize(cardMeta = {}) {
      const assets = new Set();
      const collect = (opList) => {
        for (const op of opList) {
          if (op[0] === 'dImg' && typeof op[1] === 'string') assets.add(op[1]);
          else if (op[0] === 'dMaze') assets.add('assets/graphics/clue7.svg');
          else if (op[0] === 'flexRow') {
            for (const item of op[1]) {
              if (item && item.img) assets.add(item.img);
              if (item && item.lImg) assets.add(item.lImg);
              if (item && item.rImg) assets.add(item.rImg);
            }
          }
        }
      };
      subCanvases.forEach(sc => collect(sc.ops));
      collect(ctx.__ops);
      return {
        ...cardMeta,
        w: outW,
        h: outH,
        assets: [...assets],
        subs: subCanvases,
        ops: ctx.__ops
      };
    }
  };
}

export { RecordedPath2D };

