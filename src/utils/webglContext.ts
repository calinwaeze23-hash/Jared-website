export interface WebGLSupportInfo {
  available: boolean;
  isSoftwareGl: boolean;
}

const SOFTWARE_RENDERER_RE = /SwiftShader|llvmpipe|softpipe|Software|Basic Render|Disabled/i;

let cachedSupport: WebGLSupportInfo | null = null;

/**
 * Clears the cached probe result (intended for unit tests).
 */
export function resetWebGLProbeCache(): void {
  cachedSupport = null;
}

/**
 * Classifies a WebGL renderer string to detect software rasterizers or disabled GPUs.
 */
export function isSoftwareRendererName(rendererName: string | null | undefined): boolean {
  if (!rendererName) return true;
  return SOFTWARE_RENDERER_RE.test(rendererName);
}

/**
 * Safely probes WebGL2/WebGL1 availability once per session without constructing
 * THREE.WebGLRenderer, avoiding Three.js console errors when WebGL is disabled.
 */
export function probeWebGLSupport(): WebGLSupportInfo {
  if (cachedSupport) {
    return cachedSupport;
  }

  if (typeof document === 'undefined') {
    cachedSupport = { available: false, isSoftwareGl: true };
    return cachedSupport;
  }

  let probeCanvas: HTMLCanvasElement | null = null;
  let gl: WebGLRenderingContext | WebGL2RenderingContext | null = null;

  try {
    probeCanvas = document.createElement('canvas');
    const attrs: WebGLContextAttributes = {
      alpha: true,
      antialias: false,
      powerPreference: 'high-performance',
      failIfMajorPerformanceCaveat: false,
    };
    gl =
      (probeCanvas.getContext('webgl2', attrs) as WebGL2RenderingContext | null) ||
      (probeCanvas.getContext('webgl', attrs) as WebGLRenderingContext | null) ||
      (probeCanvas.getContext('experimental-webgl', attrs) as WebGLRenderingContext | null);

    if (!gl) {
      cachedSupport = { available: false, isSoftwareGl: true };
      return cachedSupport;
    }

    let rendererName = '';
    try {
      const ext = gl.getExtension('WEBGL_debug_renderer_info');
      const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
      rendererName = String(gl.getParameter(param) ?? '');
    } catch {
      rendererName = '';
    }

    const isSoftwareGl = isSoftwareRendererName(rendererName);
    try {
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    } catch {
      // Ignore cleanup errors on sandboxed contexts
    }

    cachedSupport = { available: true, isSoftwareGl };
    return cachedSupport;
  } catch {
    cachedSupport = { available: false, isSoftwareGl: true };
    return cachedSupport;
  } finally {
    probeCanvas = null;
    gl = null;
  }
}

/**
 * Acquires a verified WebGL2/WebGL1 context directly on the target canvas so
 * Three.js never emits console.error when WebGL is disabled in sandboxed browsers.
 */
export function createVerifiedCanvasContext(
  isSoftwareGl: boolean
): { canvas: HTMLCanvasElement; context: WebGL2RenderingContext | WebGLRenderingContext } | null {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  const attrs: WebGLContextAttributes = {
    alpha: true,
    antialias: !isSoftwareGl,
    powerPreference: 'high-performance',
    failIfMajorPerformanceCaveat: false,
  };

  try {
    const context =
      (canvas.getContext('webgl2', attrs) as WebGL2RenderingContext | null) ||
      (canvas.getContext('webgl', attrs) as WebGLRenderingContext | null);
    if (!context) return null;
    return { canvas, context };
  } catch {
    return null;
  }
}
