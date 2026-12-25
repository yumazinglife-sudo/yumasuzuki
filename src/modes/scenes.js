// Fragment shaders for the live backgrounds. No library: one full-screen triangle each.
const common = `
precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform vec2 uScroll; // x: page progress 0..1, y: distance scrolled in screens
uniform sampler2D uNoise;

float hash(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * .1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}
vec2 hash2(vec2 p) { return vec2(hash(p), hash(p + 17.7)); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3. - 2. * f);
  return texture2D(uNoise, (i + f + .5) / 256.).r;
}
float fbm(vec2 p) {
  float v = 0., a = .5;
  for (int i = 0; i < 5; i++) { v += a * noise(p); p = mat2(1.6, 1.2, -1.2, 1.6) * p; a *= .5; }
  return v;
}
vec3 dither(vec3 c) { return c + (hash(gl_FragCoord.xy) - .5) / 170.; }
`

const undersea = common + `
float ridge(vec2 p) { return 1. - abs(2. * noise(p) - 1.); }

// Distant fish, seen as small silhouettes crossing the light
float school(vec2 p, float t, float asp) {
  vec2 lead = vec2((mod(t * .022 + .62, 2.) - 1.) * (asp * .5 + .5), .56 + .04 * sin(t * .13) + uScroll.y * .55);
  if (distance(p, lead) > .5) return 0.;
  float m = 0.;
  for (int i = 0; i < 30; i++) {
    float k = float(i);
    vec2 h = hash2(vec2(k, 3.)) - .5;
    float s = .0065 + .006 * hash(vec2(k, 8.));
    vec2 pos = lead + vec2(h.x * .62, h.y * .2 * (1.2 - abs(h.x))) + .012 * vec2(sin(t * .5 + k), cos(t * .42 + k * 2.1));
    vec2 q = (p - pos) / s;
    q.y += sin(q.x * 2. - t * 7. - k) * .035 * (1. - q.x);
    float body = .33 * sqrt(max(0., 1. - q.x * q.x)) * (.72 + .28 * q.x);
    float tail = q.x < -.8 && abs(q.y) > (-1.1 - q.x) * 1.1 ? (-.68 - q.x) * .55 : 0.;
    m = max(m, smoothstep(.12, -.04, abs(q.y) - max(body, tail)) * step(-1.5, q.x) * step(q.x, 1.));
  }
  return m;
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  float asp = uRes.x / uRes.y, t = uTime, down = uScroll.x;
  vec2 p = vec2((uv.x - .5) * asp, uv.y);

  // Water darkens with depth, both down the screen and down the page
  float depth = down * 1.05 + (1. - uv.y) * .34;
  vec3 c = mix(vec3(.03, .4, .5), vec3(.01, .19, .31), smoothstep(0., .42, depth));
  c = mix(c, vec3(.004, .062, .13), smoothstep(.3, .85, depth));
  c = mix(c, vec3(.001, .014, .034), smoothstep(.8, 1.3, depth));
  float light = pow(1. - down, 1.7);

  // Sunlight breaking into shafts
  vec2 d = p - vec2(.2 * asp, 1.34);
  float a = atan(d.x, -d.y);
  float shafts = noise(vec2(a * 9. + t * .06, t * .05)) * .6 + noise(vec2(a * 24. - t * .09, t * .07 + 9.)) * .4;
  c += vec3(.34, .74, .7) * smoothstep(.4, .95, shafts) * exp(-length(d) * 1.25) * light * 1.15;

  // The rippling surface seen from below
  float e = max(uv.y - .66, 0.);
  if (e > 0. && down < .2) {
    vec2 s = vec2(p.x, 1.) / (e + .11) * 1.25;
    s += .55 * vec2(noise(s * 1.2 + t * .3), noise(s * 1.2 - t * .26 + 5.));
    float web = pow(ridge(s * 1.5 + t * .2), 5.) + .5 * pow(ridge(s * 2.9 - t * .24), 5.);
    c += vec3(.5, .9, .85) * web * smoothstep(0., .34, e) * smoothstep(.2, 0., down) * .27;
  }

  if (asp > 1.) c = mix(c, c * .3, school(p, t, asp) * .8); // On phones they would cross the text

  // Drifting particles; in the deep some of them glow
  for (int i = 0; i < 3; i++) {
    float k = float(i);
    vec2 g = p * (8. + k * 6.) + vec2(sin(t * .12 + k * 2.) * .4, t * (.05 + .03 * k) - uScroll.y * (2. + k));
    vec2 id = floor(g) + k * 31.;
    float l = length(fract(g) - .5 - (hash2(id) - .5) * .7), r = hash(id + 3.);
    c += vec3(.55, .8, .8) * smoothstep(.05 + .03 * r, 0., l) * r * .22;
    c += vec3(.08, .85, .72) * step(.82, r) * exp(-l * l * 130.) * (.55 + .45 * sin(t * (.5 + r) + r * 40.)) * smoothstep(.4, .9, down) * .8;
  }

  // Bubbles
  vec2 g = p * 6. + vec2(sin(t * .9 + p.y * 9.) * .05, -t * .42 - uScroll.y * 4.);
  vec2 id = floor(g);
  if (hash(id + 71.) > .87) {
    float r = .035 + .06 * hash(id + 5.);
    vec2 o = fract(g) - .5 - (hash2(id) - .5) * .6;
    float l = length(o);
    c += vec3(.6, .92, .95) * (smoothstep(r, r * .8, l) * smoothstep(r * .45, r, l) * .34 + smoothstep(r * .3, 0., length(o - vec2(-.3, .35) * r)) * .5) * (.25 + .75 * light);
  }

  gl_FragColor = vec4(dither(c), 1.);
}
`

const astro = common + `
float noise3(vec3 p) {
  float z = floor(p.z), f = fract(p.z);
  f = f * f * (3. - 2. * f);
  return mix(noise(p.xy + z * 37.3), noise(p.xy + (z + 1.) * 37.3), f);
}
float fbm3(vec3 p) {
  float v = 0., a = .5;
  for (int i = 0; i < 5; i++) { v += a * noise3(p); p = p.yzx * 2.03 + 3.1; a *= .5; }
  return v;
}

vec3 stars(vec2 p, float size, float density, float power) {
  vec2 g = p * size, id = floor(g);
  float h = hash(id + size);
  if (h > density) return vec3(0.);
  float l = length(fract(g) - .5 - (hash2(id + 5.) - .5) * .8), px = size / uRes.y;
  float b = .16 + pow(hash(id + 9.), 7.) * power;
  float glow = smoothstep(px * 1.5, 0., l) + exp(-l * l * 300.) * b * .3;
  vec3 tint = mix(vec3(1., .8, .62), vec3(.7, .82, 1.), hash(id + 2.));
  return tint * glow * b * (.86 + .14 * sin(uTime * (1. + 2. * h / density) + h * 90.));
}

void main() {
  vec2 p = (gl_FragCoord.xy - .5 * uRes) / uRes.y;
  float asp = uRes.x / uRes.y;

  // Milky Way: a tilted band of unresolved stars with dark dust in front
  vec2 q = p - vec2(0., uScroll.y * .07);
  vec2 b = mat2(.83, -.56, .56, .83) * (q - vec2(.12, .1));
  float off = b.y + .16 * (fbm(b * 1.7) - .5);
  float wide = exp(-off * off * 9.), core = exp(-off * off * 42.);
  float cloud = fbm(b * vec2(2.4, 3.6) + .9 * fbm(b * 3.2));
  float dust = smoothstep(.4, .66, fbm(b * vec2(3., 6.) + vec2(7., 3.))) * core;
  vec3 c = vec3(.006, .008, .017);
  c += wide * pow(cloud, 1.7) * mix(vec3(.1, .14, .24), vec3(.5, .37, .28), core) * 1.15;
  c *= 1. - dust * .72;
  float clear = 1. - dust * .7;
  c += stars(q, 13., .3, 1.9) + (stars(q + 3., 31., .34, 1.) + stars(q + 7., 62., .3 + .3 * wide, .6) + stars(q + 11., 130., .5 * wide, .4)) * clear;

  // Earth at night along the bottom, with sunrise on the horizon
  float R = 2.4;
  vec2 C = vec2(.3, -2.7 - uScroll.y * .42);
  vec2 v = p - C;
  float d = length(v);
  vec2 sun = C + R * normalize(vec2(-.04, 1.));
  float toSun = distance(p, sun), lit = .1 + exp(-pow((p.x - sun.x) * 1.7, 2.));
  if (d < R) {
    vec3 n = vec3(v / R, sqrt(max(0., 1. - d * d / (R * R))));
    float turn = 1.05 + uTime * .0035;
    vec3 m = vec3(n.x, n.y * cos(turn) - n.z * sin(turn), n.y * sin(turn) + n.z * cos(turn));
    float land = smoothstep(.47, .54, fbm3(m * 3.1 + 4.));
    float clouds = smoothstep(.5, .78, fbm3(m * 6. + 11.));
    float city = land * smoothstep(.5, .85, noise3(m * 19.)) * pow(noise3(m * 95.), 2.5);
    c = vec3(.004, .009, .022) + land * vec3(.008, .009, .01) + clouds * vec3(.03, .045, .07) * (.4 + lit);
    c += vec3(1., .6, .26) * city * 2.2 * (1. - clouds * .7);
    c += vec3(.12, .34, .8) * exp(-(R - d) * 17.) * lit * .8;
  } else {
    c += vec3(.12, .34, .85) * exp(-(d - R) * 24.) * lit * .9;
  }
  c += vec3(.55, .8, 1.) * exp(-abs(d - R) * 230.) * lit * .9;
  c += vec3(1., .84, .64) * (exp(-toSun * 34.) * 1.5 + exp(-toSun * 8.) * .2);

  c = 1. - exp(-c * 1.5);
  gl_FragColor = vec4(dither(c), 1.);
}
`

const shaders = { undersea, astro }

// Smooth noise comes from a small random texture, which compiles much faster than computing it.
// The sequence is fixed so that the coastlines and nebula look the same on every visit.
function noiseTexture(gl) {
  const pixels = new Uint8Array(256 * 256)
  let seed = 7
  for (let i = 0; i < pixels.length; i++) {
    seed = (seed * 16807) % 2147483647
    pixels[i] = seed >> 12
  }
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture())
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.LUMINANCE, 256, 256, 0, gl.LUMINANCE, gl.UNSIGNED_BYTE, pixels)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
}

export function startScene(canvas, name) {
  const gl = canvas.getContext('webgl', { alpha: false, antialias: false, depth: false })
  if (!gl) return undefined // The CSS background stays visible

  const program = gl.createProgram()
  for (const [type, source] of [[gl.VERTEX_SHADER, 'attribute vec2 p; void main() { gl_Position = vec4(p, 0., 1.); }'], [gl.FRAGMENT_SHADER, shaders[name]]]) {
    const shader = gl.createShader(type)
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    gl.attachShader(program, shader)
  }
  gl.bindAttribLocation(program, 0, 'p')
  gl.linkProgram(program)

  // Compiling can take over a second, so let the browser do it off the main thread
  const background = gl.getExtension('KHR_parallel_shader_compile')
  let uniforms = null
  const prepare = () => {
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.error('Background scene unavailable:', gl.getProgramInfoLog(program))
      return false
    }
    gl.useProgram(program)
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    gl.enableVertexAttribArray(0)
    noiseTexture(gl)
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0)
    uniforms = ['uRes', 'uTime', 'uScroll'].map((key) => gl.getUniformLocation(program, key))
    canvas.classList.add('ready')
    return true
  }

  const still = window.matchMedia('(prefers-reduced-motion: reduce)')
  let scale = Math.min(window.devicePixelRatio, 1.25), frame = 0, last = 0, slow = 0, y = window.scrollY

  const draw = (now) => {
    frame = requestAnimationFrame(draw)
    const gap = now - last
    if (gap < 30) return // About 30 frames a second is plenty here
    last = now
    if (!uniforms) {
      if (background && !gl.getProgramParameter(program, background.COMPLETION_STATUS_KHR)) return
      if (!prepare()) { cancelAnimationFrame(frame); return }
    }

    // Lower the resolution on machines that cannot keep up
    slow = gap > 48 && gap < 500 ? slow + 1 : Math.max(0, slow - 1)
    if (slow > 12 && scale > .45) { scale *= .75; slow = 0 }

    const width = Math.round(window.innerWidth * scale), height = Math.round(window.innerHeight * scale)
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width
      canvas.height = height
      gl.viewport(0, 0, width, height)
    }
    y += (window.scrollY - y) * (still.matches ? 1 : .18)
    const [res, time, scroll] = uniforms
    const range = document.documentElement.scrollHeight - window.innerHeight
    gl.uniform2f(res, width, height)
    gl.uniform1f(time, still.matches ? 20 : 20 + now / 1000)
    gl.uniform2f(scroll, range > 0 ? Math.min(1, Math.max(0, y / range)) : 0, y / window.innerHeight)
    gl.drawArrays(gl.TRIANGLES, 0, 3)
  }
  frame = requestAnimationFrame(draw)
  return () => cancelAnimationFrame(frame)
}
