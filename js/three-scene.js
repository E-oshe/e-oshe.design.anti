/* ============================================
   E-OSHE — Three.js Interactive Particle System
   ============================================ */

class ParticleScene {
  constructor(container) {
    this.container = container;
    this.mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
    this.clock = new THREE.Clock();
    this.particleCount = 2500;
    this.init();
    this.createParticles();
    this.addEventListeners();
    this.animate();
  }

  init() {
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(75, this.container.clientWidth / this.container.clientHeight, 0.1, 1000);
    this.camera.position.z = 3;
    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    this.renderer.setSize(this.container.clientWidth, this.container.clientHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.setClearColor(0x000000, 0);
    this.container.appendChild(this.renderer.domElement);
  }

  createParticles() {
    const geo = new THREE.BufferGeometry();
    const pos = new Float32Array(this.particleCount * 3);
    const col = new Float32Array(this.particleCount * 3);
    const sizes = new Float32Array(this.particleCount);
    const rands = new Float32Array(this.particleCount);
    const cA = new THREE.Color('#00d4ff');
    const cB = new THREE.Color('#a855f7');
    const cC = new THREE.Color('#f5c842');

    for (let i = 0; i < this.particleCount; i++) {
      const i3 = i * 3;
      const r = 2 + Math.random() * 2;
      const t = Math.random() * Math.PI * 2;
      const p = Math.acos(2 * Math.random() - 1);
      pos[i3] = r * Math.sin(p) * Math.cos(t);
      pos[i3+1] = r * Math.sin(p) * Math.sin(t);
      pos[i3+2] = r * Math.cos(p);
      const c = new THREE.Color();
      if (Math.random() > 0.92) c.copy(cC);
      else c.lerpColors(cA, cB, Math.random());
      col[i3] = c.r; col[i3+1] = c.g; col[i3+2] = c.b;
      sizes[i] = Math.random() * 3 + 0.5;
      rands[i] = Math.random();
    }

    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    geo.setAttribute('size', new THREE.BufferAttribute(sizes, 1));
    geo.setAttribute('aRandom', new THREE.BufferAttribute(rands, 1));

    const vs = `
      attribute float size;
      attribute float aRandom;
      varying vec3 vColor;
      varying float vAlpha;
      uniform float uTime;
      uniform vec2 uMouse;
      void main() {
        vColor = color;
        vec3 p = position;
        float d = length(p);
        p.x += sin(uTime*0.3+aRandom*10.0)*0.08;
        p.y += cos(uTime*0.25+aRandom*8.0)*0.08;
        p.z += sin(uTime*0.2+aRandom*12.0)*0.05;
        float mi = smoothstep(2.0,0.0,length(p.xy-uMouse*2.0));
        p.xy += normalize(p.xy-uMouse*2.0+0.001)*mi*0.3;
        vec4 mv = modelViewMatrix*vec4(p,1.0);
        gl_Position = projectionMatrix*mv;
        gl_PointSize = size*(200.0/-mv.z);
        vAlpha = smoothstep(5.0,1.5,d)*(0.4+aRandom*0.6);
      }`;

    const fs = `
      varying vec3 vColor;
      varying float vAlpha;
      void main() {
        vec2 c = gl_PointCoord-0.5;
        float d = length(c);
        float a = smoothstep(0.5,0.15,d)*vAlpha;
        if(a<0.01) discard;
        vec3 g = vColor*(1.0+smoothstep(0.3,0.0,d)*0.5);
        gl_FragColor = vec4(g,a);
      }`;

    this.material = new THREE.ShaderMaterial({
      vertexShader: vs, fragmentShader: fs,
      uniforms: { uTime: {value:0}, uMouse: {value: new THREE.Vector2(0,0)} },
      vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending
    });

    this.particles = new THREE.Points(geo, this.material);
    this.scene.add(this.particles);
  }

  addEventListeners() {
    this._onResize = this.onResize.bind(this);
    this._onMouse = this.onMouseMove.bind(this);
    window.addEventListener('resize', this._onResize);
    window.addEventListener('mousemove', this._onMouse);
  }

  onResize() {
    const w = this.container.clientWidth, h = this.container.clientHeight;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h);
  }

  onMouseMove(e) {
    this.mouse.targetX = (e.clientX / window.innerWidth) * 2 - 1;
    this.mouse.targetY = -(e.clientY / window.innerHeight) * 2 + 1;
  }

  animate() {
    requestAnimationFrame(this.animate.bind(this));
    const t = this.clock.getElapsedTime();
    this.mouse.x += (this.mouse.targetX - this.mouse.x) * 0.05;
    this.mouse.y += (this.mouse.targetY - this.mouse.y) * 0.05;
    this.material.uniforms.uTime.value = t;
    this.material.uniforms.uMouse.value.set(this.mouse.x, this.mouse.y);
    this.particles.rotation.y = t * 0.04;
    this.particles.rotation.x = Math.sin(t * 0.02) * 0.1;
    this.renderer.render(this.scene, this.camera);
  }

  destroy() {
    window.removeEventListener('resize', this._onResize);
    window.removeEventListener('mousemove', this._onMouse);
    this.renderer.dispose();
  }
}

window.ParticleScene = ParticleScene;
