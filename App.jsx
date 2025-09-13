import { render } from "solid-js/web"

function App() {
  return (
    <>
      <link rel="stylesheet" href="assets/reset.min.css" />
      <style>{`
        @import url('https://fonts.googleapis.com/css?family=Voltaire');

        body {
          background-color: #dbe6e6;
        }

        #world {
          position: absolute;
          width: calc(100% - 220px);
          height: 100%;
          overflow: hidden;
        }
      `}</style>
      <div id="world" />
      <script src="assets/three.js"></script>
      <script src="assets/OrbitControls.js"></script>
      <script src="assets/dat.gui.min.js"></script>
      <script type="text/javascript">{`
        var scene, camera, fieldOfView, aspectRatio, nearPlane, farPlane, gobalLight, shadowLight, backLight, renderer, container, controls;
        var PI = Math.PI;
        var hero;
        var clock;
        var container;
        var gui = new dat.GUI();

        var blackMat = new THREE.MeshPhongMaterial({ color: 0x100707, shading: THREE.FlatShading });
        var orangeMat = new THREE.MeshPhongMaterial({ color: 0xb44b39, shininess: 0, shading: THREE.FlatShading });
        var lightOrangeMat = new THREE.MeshPhongMaterial({ color: 0xe07a57, shading: THREE.FlatShading });
        var whiteMat = new THREE.MeshPhongMaterial({ color: 0xa49789, shading: THREE.FlatShading });

        var parameters = { speed: 6, pawFRAmplitudeY: 4, pawFRAmplitudeZ: 8, pawFRCycleOffset: 0.2, pawFRAnkleRotationAmplitude: PI/2,
          pawFLAmplitudeY: 4, pawFLAmplitudeZ: 8, pawFLCycleOffset: -0.2, pawFLAnkleRotationAmplitude: PI/2,
          pawBRAmplitudeY: 4, pawBRAmplitudeZ: 5, pawBRCycleOffset: -0.1+PI, pawBRAnkleRotationAmplitude: PI/2,
          pawBLAmplitudeY: 4, pawBLAmplitudeZ: 5, pawBLCycleOffset: 0.1-PI, pawBLAnkleRotationAmplitude: PI/2,
          bodyYAmplitude: 4, bodyCycleOffset: -PI/2, bodyRotationAmplitude: PI*0.12,
          torsoYAmplitude: 2, torsoCycleOffset: -PI/2, torsoRotationAmplitude: PI*0.12,
          tailRotationAmplitude: PI/3, tailCycleOffset: PI/2,
          headYAmplitude: 3, headZAmplitude: 4, headCycleOffset: -PI/2, headRotationAmplitude: PI/8,
          mouthRotationAmplitude: 0.6, mouthCycleOffset: PI,
          earRightRotationAmplitude: 0.8, earRightCycleOffset: -PI/2+0.2,
          earLeftRotationAmplitude: 0.6, earLeftCycleOffset: -PI/2,
          eyeMinScale: 0.1, eyeMaxScale: 1, eyeCycleOffset: -Math.PI/4 };

        function initGUI() {
          gui.width = 250;
          gui.add(parameters, 'speed').min(0).max(20).step(1).name('Cycle speed');
        }

        function initScreenAnd3D() {
          container = document.getElementById('world');
          HEIGHT = container.offsetHeight;
          WIDTH = container.width;
          scene = new THREE.Scene();
          scene.fog = new THREE.Fog(0xd6eae6, 150, 300);
          aspectRatio = WIDTH / HEIGHT;
          fieldOfView = 50;
          nearPlane = 1;
          farPlane = 2000;
          camera = new THREE.PerspectiveCamera(fieldOfView, aspectRatio, nearPlane, farPlane);
          camera.position.x = 0;
          camera.position.z = 100;
          camera.position.y = 0;
          renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
          renderer.setSize(WIDTH, HEIGHT);
          renderer.shadowMap.enabled = true;
          container.appendChild(renderer.domElement);
          window.addEventListener('resize', handleWindowResize, false);
          controls = new THREE.OrbitControls(camera, renderer.domElement);
          controls.noPan = true;
          controls.noZoom = true;
          clock = new THREE.Clock();
          handleWindowResize();
        }

        function handleWindowResize() {
          HEIGHT = container.offsetHeight;
          WIDTH = container.offsetWidth;
          renderer.setSize(WIDTH, HEIGHT);
          camera.aspect = WIDTH / HEIGHT;
          camera.updateProjectionMatrix();
        }

        function createLights() {
          globalLight = new THREE.AmbientLight(0xffffff, 1);
          shadowLight = new THREE.DirectionalLight(0xffffff, 0.9);
          shadowLight.position.set(-8, 8, 8);
          shadowLight.castShadow = true;
          shadowLight.shadow.camera.left = -40;
          shadowLight.shadow.camera.right = 40;
          shadowLight.shadow.camera.top = 40;
          shadowLight.shadow.camera.bottom = -40;
          shadowLight.shadow.camera.near = 1;
          shadowLight.shadow.camera.far = 1000;
          shadowLight.shadow.mapSize.width = shadowLight.shadow.mapSize.height = 2048;
          scene.add(globalLight);
          scene.add(shadowLight);
        }

        function createHero() {
          hero = new Hero();
          hero.mesh.position.y = -15;
          hero.mesh.rotation.y = Math.PI/2;
          scene.add(hero.mesh);
        }

        function loop() {
          delta = clock.getDelta();
          hero.run();
          render();
          requestAnimationFrame(loop);
        }

        function render() { renderer.render(scene, camera); }

        window.addEventListener('load', init, false);
        function init() { initScreenAnd3D(); createLights(); createHero(); initGUI(); loop(); }
      `}</script>
    </>
  )
}

const root = document.createElement("div")
document.body.appendChild(root)
render(() => <App />, root)
