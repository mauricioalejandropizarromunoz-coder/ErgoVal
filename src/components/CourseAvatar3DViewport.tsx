import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { Eye, Layers, RotateCcw, Sliders } from 'lucide-react';
import {
  applyKatePose,
  createDefaultKatePoseParams,
  createKateRigInstance,
  KateAngleKey,
  KateMeasuredAngle,
  KatePoseParams,
  KateRigInstance,
  measureKateFullPoseSnapshot,
} from '../utils/kateAvatarEngine';

export type CourseSceneProp = 'none' | 'plumb' | 'box_far' | 'box_close' | 'workbench' | 'cart' | 'office_rosa';

export interface CourseAvatarPresetOption {
  id: string;
  label: string;
  caption: string;
  cameraView?: 'left' | 'front' | 'iso' | 'right';
  highlightKeys?: KateAngleKey[];
  sceneProp?: CourseSceneProp;
  seated?: boolean;
  /** Flexión simétrica de ambas rodillas (0° = de pie recto, 65° = semisentadilla equilibrada) */
  squatKneeDeg?: number;
  /** Paso anteroposterior equilibrado (grados de cadera opuestos entre pierna izq. y der.) */
  strideDeg?: number;
  /** Distancia horizontal aproximada de la caja al cuerpo (m) cuando sceneProp es box_* */
  boxDistM?: number;
  paramsPatch: Partial<KatePoseParams>;
}

interface Props {
  title: string;
  presets: CourseAvatarPresetOption[];
  allowInteractiveSliders?: boolean;
  passiveMode?: boolean;
  defaultCameraView?: 'left' | 'front' | 'iso' | 'right';
  showProlongationHighlight?: boolean;
  externalBoxDistCm?: number;
  onAnglesMeasured?: (angles: KateMeasuredAngle[], effective: KatePoseParams) => void;
}

const CAMERA_VIEWS: Record<'left' | 'front' | 'iso' | 'right', { label: string; pos: [number, number, number] }> = {
  left: { label: 'Perfil Izq.', pos: [-2.45, 1.05, 0.08] },
  front: { label: 'Frontal', pos: [0.06, 1.06, 2.45] },
  iso: { label: 'Vista 3/4', pos: [-1.72, 1.28, 1.82] },
  right: { label: 'Perfil Der.', pos: [2.45, 1.05, 0.08] },
};

const ANGLE_LABEL_SPANISH: Record<KateAngleKey, string> = {
  neck: 'Cuello',
  trunk: 'Tronco',
  armL: 'Brazo izq.',
  armR: 'Brazo der.',
  forearmL: 'Antebrazo izq.',
  forearmR: 'Antebrazo der.',
  hipL: 'Cadera izq.',
  hipR: 'Cadera der.',
  kneeL: 'Pierna izq.',
  kneeR: 'Pierna der.',
};

const _vecA = new THREE.Vector3();
const _vecB = new THREE.Vector3();
const _vecC = new THREE.Vector3();
const _boxTmp = new THREE.Box3();

function detectSoftwareWebGL(): boolean {
  try {
    const c = document.createElement('canvas');
    const gl = c.getContext('webgl2') || c.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const size = 256;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(size / 2, size / 2, 10, size / 2, size / 2, size / 2);
    grad.addColorStop(0, 'rgba(15, 23, 42, 0.42)');
    grad.addColorStop(0.55, 'rgba(15, 23, 42, 0.16)');
    grad.addColorStop(1, 'rgba(15, 23, 42, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function buildContextPropsGroup(): {
  root: THREE.Group;
  plumbGroup: THREE.Group;
  boxGroup: THREE.Group;
  workbenchGroup: THREE.Group;
  cartGroup: THREE.Group;
  cartHandleBar: THREE.Mesh;
  cartPostL: THREE.Mesh;
  cartPostR: THREE.Mesh;
  officeGroup: THREE.Group;
} {
  const root = new THREE.Group();

  const matSteel = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.45, metalness: 0.65 });
  const matDarkTrim = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.65, metalness: 0.2 });
  const matCardboard = new THREE.MeshStandardMaterial({ color: 0xc29b61, roughness: 0.85, metalness: 0.02 });
  const matTape = new THREE.MeshStandardMaterial({ color: 0x926e3c, roughness: 0.6, metalness: 0.05 });
  const matWood = new THREE.MeshStandardMaterial({ color: 0xd6c7b2, roughness: 0.72, metalness: 0.04 });
  const matFabric = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.85, metalness: 0.05 });
  const matPlumb = new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.35, metalness: 0.3 });
  const matScreen = new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.25, metalness: 0.1 });

  // 1. Plomada gravitacional vertical (0°)
  const plumbGroup = new THREE.Group();
  const plumbMast = new THREE.Mesh(new THREE.CylinderGeometry(0.005, 0.005, 1.85, 10), matPlumb);
  plumbMast.position.set(0, 0.925, -0.22);
  const plumbBase = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.065, 0.02, 16), matDarkTrim);
  plumbBase.position.set(0, 0.01, -0.22);
  const plumbCone = new THREE.Mesh(new THREE.ConeGeometry(0.02, 0.045, 12), matPlumb);
  plumbCone.rotation.x = Math.PI;
  plumbCone.position.set(0, 0.045, -0.22);
  plumbGroup.add(plumbMast, plumbBase, plumbCone);
  root.add(plumbGroup);

  // 2. Caja de carga ergonómica (sujetada firmemente entre ambas palmas)
  const boxGroup = new THREE.Group();
  const boxBody = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.24, 0.26), matCardboard);
  boxBody.castShadow = true;
  boxBody.receiveShadow = true;
  const boxTape = new THREE.Mesh(new THREE.BoxGeometry(0.324, 0.028, 0.05), matTape);
  boxTape.position.y = 0.11;
  const boxHandleL = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.032, 0.095), matDarkTrim);
  boxHandleL.position.set(-0.161, 0.025, 0);
  const boxHandleR = boxHandleL.clone();
  boxHandleR.position.x = 0.161;
  boxGroup.add(boxBody, boxTape, boxHandleL, boxHandleR);
  root.add(boxGroup);

  // 3. Mesa de trabajo industrial (RULA / Repetitividad)
  const workbenchGroup = new THREE.Group();
  const benchTop = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.04, 0.56), matWood);
  benchTop.position.set(0, 0.88, 0.52);
  benchTop.castShadow = true;
  benchTop.receiveShadow = true;
  workbenchGroup.add(benchTop);
  const legGeo = new THREE.BoxGeometry(0.04, 0.86, 0.04);
  [
    [-0.48, 0.43, 0.28],
    [0.48, 0.43, 0.28],
    [-0.48, 0.43, 0.76],
    [0.48, 0.43, 0.76],
  ].forEach(([lx, ly, lz]) => {
    const leg = new THREE.Mesh(legGeo, matSteel);
    leg.position.set(lx, ly, lz);
    leg.castShadow = true;
    workbenchGroup.add(leg);
  });
  const partTray = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.035, 0.18), matSteel);
  partTray.position.set(0, 0.918, 0.44);
  workbenchGroup.add(partTray);
  root.add(workbenchGroup);

  // 4. Carro industrial con manillar ajustable al agarre real (Empuje y Arrastre)
  const cartGroup = new THREE.Group();
  const cartDeck = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.045, 0.86), matSteel);
  cartDeck.position.set(0, 0.22, 0.82);
  cartDeck.castShadow = true;
  const cartCargo = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.34, 0.52), matCardboard);
  cartCargo.position.set(0, 0.41, 0.86);
  cartCargo.castShadow = true;
  const postGeo = new THREE.CylinderGeometry(0.016, 0.016, 0.8, 12);
  const cartPostL = new THREE.Mesh(postGeo, matSteel);
  cartPostL.position.set(-0.26, 0.61, 0.42);
  const cartPostR = cartPostL.clone();
  cartPostR.position.x = 0.26;
  const cartHandleBar = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.56, 14), matDarkTrim);
  cartHandleBar.rotation.z = Math.PI / 2;
  cartHandleBar.position.set(0, 1.0, 0.42);
  const wheelGeo = new THREE.CylinderGeometry(0.09, 0.09, 0.04, 16);
  [
    [-0.25, 0.09, 0.48],
    [0.25, 0.09, 0.48],
    [-0.25, 0.09, 1.16],
    [0.25, 0.09, 1.16],
  ].forEach(([wx, wy, wz]) => {
    const w = new THREE.Mesh(wheelGeo, matDarkTrim);
    w.rotation.z = Math.PI / 2;
    w.position.set(wx, wy, wz);
    w.castShadow = true;
    cartGroup.add(w);
  });
  cartGroup.add(cartDeck, cartCargo, cartPostL, cartPostR, cartHandleBar);
  root.add(cartGroup);

  // 5. Silla ergonómica + Escritorio + Monitor (ROSA)
  const officeGroup = new THREE.Group();
  const chairCol = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.032, 0.36, 12), matDarkTrim);
  chairCol.position.set(0, 0.22, -0.05);
  const chairStar = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.03, 5), matDarkTrim);
  chairStar.position.set(0, 0.045, -0.05);
  const chairSeat = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.055, 0.44), matFabric);
  chairSeat.position.set(0, 0.43, 0.0);
  chairSeat.castShadow = true;
  const chairBack = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.46, 0.05), matFabric);
  chairBack.position.set(0, 0.72, -0.22);
  chairBack.castShadow = true;
  const armRestL = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.03, 0.26), matDarkTrim);
  armRestL.position.set(-0.25, 0.63, 0.02);
  const armRestR = armRestL.clone();
  armRestR.position.x = 0.25;
  const deskTop = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.035, 0.62), matWood);
  deskTop.position.set(0, 0.74, 0.62);
  deskTop.castShadow = true;
  deskTop.receiveShadow = true;
  const deskLegL = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.72, 0.54), matSteel);
  deskLegL.position.set(-0.52, 0.36, 0.62);
  const deskLegR = deskLegL.clone();
  deskLegR.position.x = 0.52;
  const monStand = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.025, 0.24, 12), matDarkTrim);
  monStand.position.set(0, 0.87, 0.78);
  const monFrame = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.34, 0.025), matDarkTrim);
  monFrame.position.set(0, 1.04, 0.76);
  const monDisplay = new THREE.Mesh(new THREE.PlaneGeometry(0.52, 0.3), matScreen);
  monDisplay.rotation.y = Math.PI;
  monDisplay.position.set(0, 1.04, 0.746);
  const keyboard = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.015, 0.12), matDarkTrim);
  keyboard.position.set(0, 0.765, 0.45);
  officeGroup.add(
    chairCol,
    chairStar,
    chairSeat,
    chairBack,
    armRestL,
    armRestR,
    deskTop,
    deskLegL,
    deskLegR,
    monStand,
    monFrame,
    monDisplay,
    keyboard,
  );
  root.add(officeGroup);

  return { root, plumbGroup, boxGroup, workbenchGroup, cartGroup, cartHandleBar, cartPostL, cartPostR, officeGroup };
}

export const CourseAvatar3DViewport: React.FC<Props> = ({
  title,
  presets,
  allowInteractiveSliders = true,
  passiveMode = false,
  defaultCameraView = 'left',
  showProlongationHighlight = true,
  externalBoxDistCm,
  onAnglesMeasured,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const overlayCanvasRef = useRef<HTMLCanvasElement>(null);
  const rigRef = useRef<KateRigInstance | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const propsGroupRef = useRef<ReturnType<typeof buildContextPropsGroup> | null>(null);

  const [selectedPresetIdx, setSelectedPresetIdx] = useState<number>(0);
  const [cameraView, setCameraView] = useState<'left' | 'front' | 'iso' | 'right'>(defaultCameraView);
  const [showAnglesOverlay, setShowAnglesOverlay] = useState<boolean>(true);
  const [compareWrongInternal, setCompareWrongInternal] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [measuredAngles, setMeasuredAngles] = useState<KateMeasuredAngle[]>([]);
  const [interactiveTouchEnabled, setInteractiveTouchEnabled] = useState<boolean>(!passiveMode);

  // Ajustes interactivos didácticos sobre la pose actual
  const [deltaTrunk, setDeltaTrunk] = useState<number>(0);
  const [deltaArmL, setDeltaArmL] = useState<number>(0);
  const [deltaElbowL, setDeltaElbowL] = useState<number>(0);
  const [deltaKneeL, setDeltaKneeL] = useState<number>(0);

  const activePreset = presets[selectedPresetIdx] || presets[0];

  // Construcción biomecánicamente equilibrada de parámetros de Katy 3D
  const effectiveParams = useMemo<KatePoseParams>(() => {
    const base = createDefaultKatePoseParams();
    const patch = activePreset?.paramsPatch || {};
    const merged: KatePoseParams = {
      ...base,
      ...patch,
      handL: { ...base.handL, ...(patch.handL || {}) },
      handR: { ...base.handR, ...(patch.handR || {}) },
      footL: { ...base.footL, ...(patch.footL || {}) },
      footR: { ...base.footR, ...(patch.footR || {}) },
      show: { ...base.show, ...(patch.show || {}) },
    };

    const isHoldingBox = activePreset?.sceneProp === 'box_far' || activePreset?.sceneProp === 'box_close';
    const isPushingCart = activePreset?.sceneProp === 'cart';

    // Cuando sostiene la caja, sincronizar alcance de tronco, hombros y codos con la distancia H (boxDistM o slider externo)
    if (isHoldingBox) {
      const targetDistM = THREE.MathUtils.clamp(
        typeof externalBoxDistCm === 'number'
          ? externalBoxDistCm / 100
          : activePreset?.boxDistM ?? (activePreset?.sceneProp === 'box_close' ? 0.25 : 0.45),
        0.22,
        0.65,
      );
      const t = (targetDistM - 0.22) / (0.65 - 0.22); // 0 = pegada al torso, 1 = muy alejada

      const reachTrunk = Math.round(6 + t * 34); // 6° cerca -> 40° lejos
      const reachShoulder = Math.round(16 + t * 44); // 16° cerca -> 60° lejos
      const reachElbow = Math.round(78 - t * 54); // 78° flexionado -> 24° estirado

      merged.trunkFlexDeg = typeof patch.trunkFlexDeg === 'number' && typeof externalBoxDistCm !== 'number'
        ? patch.trunkFlexDeg
        : reachTrunk;
      merged.shoulderLFlexDeg = reachShoulder;
      merged.shoulderRFlexDeg = reachShoulder;
      merged.elbowLFlexDeg = reachElbow;
      merged.elbowRFlexDeg = reachElbow;
      merged.shoulderLAbdDeg = 4;
      merged.shoulderRAbdDeg = 4;
      merged.wristLInwardDeg = 8;
      merged.wristRInwardDeg = 8;
      merged.apoL = 'none';
      merged.apoR = 'none';
    }

    const trunk = THREE.MathUtils.clamp(merged.trunkFlexDeg + deltaTrunk, -20, 82);
    merged.trunkFlexDeg = trunk;
    merged.shoulderLFlexDeg = THREE.MathUtils.clamp(merged.shoulderLFlexDeg + deltaArmL, -35, 160);
    merged.elbowLFlexDeg = THREE.MathUtils.clamp(merged.elbowLFlexDeg + deltaElbowL, 0, 145);

    if (isHoldingBox || isPushingCart) {
      merged.shoulderRFlexDeg = THREE.MathUtils.clamp(merged.shoulderRFlexDeg + deltaArmL, -35, 160);
      merged.elbowRFlexDeg = THREE.MathUtils.clamp(merged.elbowRFlexDeg + deltaElbowL, 0, 145);
    }

    if (activePreset?.seated) {
      const seatKnee = THREE.MathUtils.clamp(90 + deltaKneeL * 0.35, 65, 115);
      merged.hipLFlexDeg = 88 + trunk;
      merged.hipRFlexDeg = 88 + trunk;
      merged.kneeLFlexDeg = seatKnee;
      merged.kneeRFlexDeg = seatKnee;
      merged.footL.pitchDeg = -(90 - seatKnee);
      merged.footR.pitchDeg = -(90 - seatKnee);
    } else {
      const baseSquat = activePreset?.squatKneeDeg ?? Math.max(merged.kneeLFlexDeg, merged.kneeRFlexDeg);
      const kneeTotal = THREE.MathUtils.clamp(baseSquat + deltaKneeL, 0, 110);
      const thighFwdWorld = kneeTotal * 0.48;
      const stride = activePreset?.strideDeg ?? 0;

      merged.hipLFlexDeg = THREE.MathUtils.clamp(trunk + thighFwdWorld + stride, -25, 130);
      merged.hipRFlexDeg = THREE.MathUtils.clamp(trunk + thighFwdWorld - stride, -25, 130);
      merged.kneeLFlexDeg = THREE.MathUtils.clamp(kneeTotal + (stride > 0 ? 4 : 0), 0, 130);
      merged.kneeRFlexDeg = THREE.MathUtils.clamp(kneeTotal + (stride < 0 ? 4 : 0), 0, 130);

      const shankTiltBackL = thighFwdWorld + stride - merged.kneeLFlexDeg;
      const shankTiltBackR = thighFwdWorld - stride - merged.kneeRFlexDeg;
      merged.footL.pitchDeg = shankTiltBackL;
      merged.footR.pitchDeg = shankTiltBackR;
    }

    return merged;
  }, [activePreset, deltaArmL, deltaElbowL, deltaKneeL, deltaTrunk, externalBoxDistCm]);

  const effectiveParamsRef = useRef<KatePoseParams>(effectiveParams);
  effectiveParamsRef.current = effectiveParams;

  const activePresetRef = useRef<CourseAvatarPresetOption | undefined>(activePreset);
  activePresetRef.current = activePreset;

  const showOverlayRef = useRef<boolean>(showAnglesOverlay);
  showOverlayRef.current = showAnglesOverlay;

  const compareWrongRef = useRef<boolean>(compareWrongInternal);
  compareWrongRef.current = compareWrongInternal;

  const onAnglesMeasuredRef = useRef(onAnglesMeasured);
  onAnglesMeasuredRef.current = onAnglesMeasured;

  const cameraTargetPosRef = useRef<THREE.Vector3>(new THREE.Vector3(...CAMERA_VIEWS[defaultCameraView].pos));
  const cameraTransitionActiveRef = useRef<boolean>(false);

  // Reiniciar deltas didácticos cuando cambia la diapositiva o el preset
  useEffect(() => {
    setDeltaTrunk(0);
    setDeltaArmL(0);
    setDeltaElbowL(0);
    setDeltaKneeL(0);
    if (activePreset?.cameraView) {
      setCameraView(activePreset.cameraView);
    } else {
      setCameraView(defaultCameraView);
    }
  }, [selectedPresetIdx, presets, defaultCameraView, activePreset?.cameraView]);

  useEffect(() => {
    setSelectedPresetIdx(0);
    setCompareWrongInternal(false);
  }, [presets]);

  useEffect(() => {
    if (controlsRef.current) {
      controlsRef.current.enabled = interactiveTouchEnabled;
    }
  }, [interactiveTouchEnabled]);

  useEffect(() => {
    const cfg = CAMERA_VIEWS[cameraView];
    cameraTargetPosRef.current.set(cfg.pos[0], cfg.pos[1], cfg.pos[2]);
    cameraTransitionActiveRef.current = true;
    if (controlsRef.current) {
      controlsRef.current.target.set(0, 0.88, 0.04);
      controlsRef.current.update();
    }
  }, [cameraView]);

  const syncAvatarBalanceAndProps = (rig: KateRigInstance, params: KatePoseParams, preset?: CourseAvatarPresetOption) => {
    applyKatePose(rig, params, null, null);
    rig.root.position.set(0, 0, 0);
    rig.root.updateMatrixWorld(true);

    // Centrar base de sustentación sobre X=0 y apoyar planta exactamente en Y=0
    const footL = rig.bones.get('LeftFoot')?.bone;
    const footR = rig.bones.get('RightFoot')?.bone;
    if (footL && footR) {
      footL.getWorldPosition(_vecA);
      footR.getWorldPosition(_vecB);
      const midX = (_vecA.x + _vecB.x) * 0.5;
      const midZ = (_vecA.z + _vecB.z) * 0.5;
      rig.root.position.x -= midX;
      rig.root.position.z -= midZ;
      rig.root.updateMatrixWorld(true);
    }

    _boxTmp.setFromObject(rig.root);
    if (Number.isFinite(_boxTmp.min.y)) {
      rig.root.position.y -= _boxTmp.min.y;
      rig.root.updateMatrixWorld(true);
    }

    const pg = propsGroupRef.current;
    if (pg) {
      const propMode: CourseSceneProp = preset?.sceneProp || 'plumb';
      pg.plumbGroup.visible = propMode === 'plumb' || propMode === 'none';
      pg.boxGroup.visible = propMode === 'box_far' || propMode === 'box_close';
      pg.workbenchGroup.visible = propMode === 'workbench';
      pg.cartGroup.visible = propMode === 'cart';
      pg.officeGroup.visible = propMode === 'office_rosa';

      if (pg.boxGroup.visible) {
        // Anclar la caja EXACTAMENTE entre ambas muñecas/manos de Katy para que jamás flote en el aire
        const handL = rig.bones.get('LeftHand')?.bone;
        const handR = rig.bones.get('RightHand')?.bone;
        const midL = rig.bones.get('LeftHandMiddle1')?.bone;
        const midR = rig.bones.get('RightHandMiddle1')?.bone;
        if (handL && handR) {
          (midL || handL).getWorldPosition(_vecA);
          (midR || handR).getWorldPosition(_vecB);
          _vecC.copy(_vecA).lerp(_vecB, 0.5);
          const handSpan = Math.abs(_vecA.x - _vecB.x);
          const widthScale = THREE.MathUtils.clamp(handSpan / 0.32, 0.72, 1.15);
          pg.boxGroup.scale.set(widthScale, 1, 1);
          pg.boxGroup.position.set(_vecC.x, Math.max(0.14, _vecC.y - 0.015), _vecC.z + 0.015);
        }
      }

      if (pg.cartGroup.visible) {
        // Ajustar altura y distancia del manillar del carro al agarre exacto de ambas manos
        const handL = rig.bones.get('LeftHand')?.bone;
        const handR = rig.bones.get('RightHand')?.bone;
        const midL = rig.bones.get('LeftHandMiddle1')?.bone;
        const midR = rig.bones.get('RightHandMiddle1')?.bone;
        if (handL && handR) {
          (midL || handL).getWorldPosition(_vecA);
          (midR || handR).getWorldPosition(_vecB);
          const gripY = Math.max(0.75, Math.min(1.22, (_vecA.y + _vecB.y) * 0.5));
          const gripZ = Math.max(0.28, (_vecA.z + _vecB.z) * 0.5 + 0.01);
          pg.cartHandleBar.position.set(0, gripY, gripZ);
          const postH = Math.max(0.45, gripY - 0.22);
          pg.cartPostL.scale.set(1, postH / 0.8, 1);
          pg.cartPostR.scale.set(1, postH / 0.8, 1);
          pg.cartPostL.position.set(-0.26, 0.22 + postH * 0.5, gripZ);
          pg.cartPostR.position.set(0.26, 0.22 + postH * 0.5, gripZ);
        }
      }

      if (pg.officeGroup.visible) {
        const hips = rig.bones.get('Hips')?.bone;
        if (hips) {
          hips.getWorldPosition(_vecA);
          const seatTop = Math.max(0.38, _vecA.y - 0.09);
          rig.root.position.y += 0.45 - seatTop;
          rig.root.updateMatrixWorld(true);
        }
      }
    }
  };

  // Inicialización del escenario WebGL Three.js (una sola vez)
  useEffect(() => {
    const host = containerRef.current;
    if (!host) return;
    let disposed = false;
    let rafId = 0;

    const isSoftwareGl = detectSoftwareWebGL();
    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: false,
        powerPreference: 'high-performance',
      });
    } catch {
      setLoadError('WebGL no está disponible en este dispositivo.');
      setLoading(false);
      return;
    }

    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    host.innerHTML = '';
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#e2e8f0');
    scene.fog = new THREE.Fog('#e2e8f0', 5.5, 13);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    pmrem.dispose();

    // Piso sólido de estudio técnico + cuadrícula discreta + sombra de contacto
    const floorMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.9, metalness: 0.02 });
    const floor = new THREE.Mesh(new THREE.CircleGeometry(6, 48), floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -0.002;
    floor.receiveShadow = true;
    scene.add(floor);

    const grid = new THREE.GridHelper(3.4, 17, 0x94a3b8, 0xcbd5e1);
    grid.position.y = 0.001;
    scene.add(grid);

    const contactShadowTex = createContactShadowTexture();
    const contactShadow = new THREE.Mesh(
      new THREE.PlaneGeometry(0.95, 0.95),
      new THREE.MeshBasicMaterial({ map: contactShadowTex, transparent: true, depthWrite: false }),
    );
    contactShadow.rotation.x = -Math.PI / 2;
    contactShadow.position.y = 0.003;
    scene.add(contactShadow);

    // Iluminación cálida principal + relleno frío hemisférico + contraluz de recorte
    const hemi = new THREE.HemisphereLight(0xe0f2fe, 0xcbd5e1, 0.72);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfff7ed, 1.45);
    keyLight.position.set(2.4, 4.2, 2.8);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.left = -2;
    keyLight.shadow.camera.right = 2;
    keyLight.shadow.camera.top = 2.4;
    keyLight.shadow.camera.bottom = -0.5;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xbae6fd, 0.55);
    rimLight.position.set(-2.6, 2.2, -2.5);
    scene.add(rimLight);

    const propsObj = buildContextPropsGroup();
    propsGroupRef.current = propsObj;
    scene.add(propsObj.root);

    const w = Math.max(320, host.clientWidth || 640);
    const h = Math.max(240, host.clientHeight || 280);
    renderer.setSize(w, h);

    const cam = new THREE.PerspectiveCamera(34, w / h, 0.1, 25);
    const initCfg = CAMERA_VIEWS[defaultCameraView];
    cam.position.set(initCfg.pos[0], initCfg.pos[1], initCfg.pos[2]);
    cameraRef.current = cam;

    const ctrl = new OrbitControls(cam, renderer.domElement);
    ctrl.enableDamping = !isSoftwareGl;
    ctrl.dampingFactor = 0.08;
    ctrl.target.set(0, 0.88, 0.04);
    ctrl.enablePan = false; // NUNCA panea fuera del avatar en dispositivos móviles
    ctrl.minDistance = 1.2;
    ctrl.maxDistance = 3.6;
    ctrl.minPolarAngle = Math.PI * 0.16; // Evita invertir cámara de cabeza
    ctrl.maxPolarAngle = Math.PI * 0.495; // Evita meter la cámara debajo del suelo
    ctrl.enabled = interactiveTouchEnabled;
    ctrl.update();
    ctrl.addEventListener('start', () => {
      cameraTransitionActiveRef.current = false;
    });
    controlsRef.current = ctrl;

    const syncOverlay = () => {
      const ov = overlayCanvasRef.current;
      const rig = rigRef.current;
      if (!ov || !rig) return;
      const cw = host.clientWidth || 640;
      const ch = host.clientHeight || 420;
      if (ov.width !== cw || ov.height !== ch) {
        ov.width = cw;
        ov.height = ch;
      }
      const ctx = ov.getContext('2d');
      if (!ctx) return;
      ctx.clearRect(0, 0, cw, ch);

      if (!showOverlayRef.current) return;

      const snap = measureKateFullPoseSnapshot(rig, effectiveParamsRef.current);
      const highlights = activePresetRef.current?.highlightKeys;
      const toDraw = snap.allAngles.filter((a) => {
        if (highlights && highlights.length > 0) return highlights.includes(a.key);
        return effectiveParamsRef.current.show[a.key];
      });

      const proj = (pt: THREE.Vector3) => {
        const v = pt.clone().project(cam);
        return {
          x: (v.x * 0.5 + 0.5) * cw,
          y: (-v.y * 0.5 + 0.5) * ch,
          visible: v.z < 1,
        };
      };

      const placedBoxes: Array<{ x: number; y: number; w: number; h: number }> = [];

      for (const ang of toDraw) {
        const cPt = proj(ang.vertexWorld);
        if (!cPt.visible) continue;

        const rayLen = ang.arcRadiusMeters * 1.48;
        const showWrongInternal = Boolean(ang.isProlongation) && compareWrongRef.current;
        const uDirToDraw = showWrongInternal ? ang.uDirWorld.clone().negate() : ang.uDirWorld;

        const uEnd = proj(ang.vertexWorld.clone().addScaledVector(uDirToDraw, rayLen));
        const vEnd = proj(ang.vertexWorld.clone().addScaledVector(ang.vDirWorld, rayLen));
        if (!uEnd.visible || !vEnd.visible) continue;

        const isProl = Boolean(ang.isProlongation) && showProlongationHighlight;
        const primaryColor = showWrongInternal ? '#dc2626' : isProl ? '#0284c7' : '#0f172a';
        const refColor = showWrongInternal ? '#dc2626' : isProl ? '#d97706' : '#64748b';

        ctx.save();
        ctx.strokeStyle = refColor;
        ctx.lineWidth = isProl ? 2.6 : 1.8;
        ctx.setLineDash([6, 4]);
        ctx.beginPath();
        ctx.moveTo(cPt.x, cPt.y);
        ctx.lineTo(uEnd.x, uEnd.y);
        ctx.stroke();

        ctx.setLineDash([]);
        ctx.strokeStyle = primaryColor;
        ctx.lineWidth = 2.8;
        ctx.beginPath();
        ctx.moveTo(cPt.x, cPt.y);
        ctx.lineTo(vEnd.x, vEnd.y);
        ctx.stroke();

        const rPx = Math.max(22, Math.min(54, Math.hypot(uEnd.x - cPt.x, uEnd.y - cPt.y) * 0.65));
        const a1 = Math.atan2(uEnd.y - cPt.y, uEnd.x - cPt.x);
        const a2 = Math.atan2(vEnd.y - cPt.y, vEnd.x - cPt.x);
        let diff = a2 - a1;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;

        ctx.fillStyle = showWrongInternal
          ? 'rgba(220, 38, 38, 0.18)'
          : isProl
            ? 'rgba(2, 132, 199, 0.17)'
            : 'rgba(15, 23, 42, 0.1)';
        ctx.beginPath();
        ctx.moveTo(cPt.x, cPt.y);
        ctx.arc(cPt.x, cPt.y, rPx, a1, a1 + diff, diff < 0);
        ctx.closePath();
        ctx.fill();

        ctx.strokeStyle = primaryColor;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(cPt.x, cPt.y, rPx, a1, a1 + diff, diff < 0);
        ctx.stroke();

        ctx.fillStyle = '#ffffff';
        ctx.strokeStyle = primaryColor;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(cPt.x, cPt.y, 4.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        const midA = a1 + diff * 0.5;
        const lblX = cPt.x + Math.cos(midA) * (rPx + 26);
        let lblY = cPt.y + Math.sin(midA) * (rPx + 26);

        const spanishName = ANGLE_LABEL_SPANISH[ang.key] || ang.labelEs;
        const shownVal = showWrongInternal
          ? `${Math.max(0, Math.round(180 - ang.rawDeg))}° (interno)`
          : ang.textValue;
        const badgeText = `${spanishName}: ${shownVal}`;

        ctx.font = '600 11px "IBM Plex Mono", monospace';
        const tw = ctx.measureText(badgeText).width;
        const bw = tw + 12;
        const bh = 21;
        const bx = Math.max(8, Math.min(cw - bw - 8, lblX - bw * 0.5));
        let by = Math.max(8, Math.min(ch - bh - 34, lblY - bh * 0.5));

        // Evitar colisiones verticales entre etiquetas
        for (let iter = 0; iter < 5; iter++) {
          const overlaps = placedBoxes.some(
            (b) => bx < b.x + b.w + 4 && bx + bw + 4 > b.x && by < b.y + b.h + 4 && by + bh + 4 > b.y,
          );
          if (!overlaps) break;
          by = Math.max(8, Math.min(ch - bh - 34, by - 24));
        }
        placedBoxes.push({ x: bx, y: by, w: bw, h: bh });

        ctx.fillStyle = showWrongInternal ? 'rgba(254, 242, 242, 0.96)' : 'rgba(255, 255, 255, 0.95)';
        ctx.strokeStyle = showWrongInternal ? '#dc2626' : isProl ? '#0284c7' : '#cbd5e1';
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.roundRect(bx, by, bw, bh, 4);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = showWrongInternal ? '#991b1b' : isProl ? '#0369a1' : '#0f172a';
        ctx.fillText(badgeText, bx + 6, by + 14);
        ctx.restore();
      }
    };

    const clock = new THREE.Clock();
    const animate = () => {
      if (disposed || !renderer) return;
      rafId = window.requestAnimationFrame(animate);
      const dt = Math.min(clock.getDelta(), 0.05);

      if (cameraTransitionActiveRef.current) {
        const tgt = cameraTargetPosRef.current;
        cam.position.x = THREE.MathUtils.damp(cam.position.x, tgt.x, 8, dt);
        cam.position.y = THREE.MathUtils.damp(cam.position.y, tgt.y, 8, dt);
        cam.position.z = THREE.MathUtils.damp(cam.position.z, tgt.z, 8, dt);
        if (cam.position.distanceTo(tgt) < 0.01) {
          cam.position.copy(tgt);
          cameraTransitionActiveRef.current = false;
        }
      }

      ctrl.update();
      renderer.render(scene, cam);
      syncOverlay();
    };

    createKateRigInstance()
      .then((rig) => {
        if (disposed) return;
        rig.root.traverse((obj) => {
          if ((obj as THREE.Mesh).isMesh) {
            obj.castShadow = true;
            obj.receiveShadow = true;
          }
        });
        rigRef.current = rig;
        scene.add(rig.root);
        syncAvatarBalanceAndProps(rig, effectiveParamsRef.current, activePresetRef.current);
        const snap = measureKateFullPoseSnapshot(rig, effectiveParamsRef.current);
        setMeasuredAngles(snap.visibleAngles);
        onAnglesMeasuredRef.current?.(snap.allAngles, effectiveParamsRef.current);
        setLoading(false);
        animate();
      })
      .catch(() => {
        if (disposed) return;
        setLoadError('No se pudo cargar el modelo 3D del avatar en este navegador.');
        setLoading(false);
      });

    const ro = new ResizeObserver(() => {
      if (!renderer || !host) return;
      const nw = Math.max(300, host.clientWidth);
      const nh = Math.max(280, host.clientHeight);
      cam.aspect = nw / nh;
      cam.updateProjectionMatrix();
      renderer.setSize(nw, nh);
    });
    ro.observe(host);

    return () => {
      disposed = true;
      window.cancelAnimationFrame(rafId);
      ro.disconnect();
      ctrl.dispose();
      envTex.dispose();
      contactShadowTex.dispose();
      floorMat.dispose();
      floor.geometry.dispose();
      contactShadow.geometry.dispose();
      if (renderer) renderer.dispose();
      rigRef.current = null;
      cameraRef.current = null;
      controlsRef.current = null;
      propsGroupRef.current = null;
    };
  }, [defaultCameraView, showProlongationHighlight]);

  // Aplicar postura equilibrada + sombras + utilería cada vez que cambian sliders, presets o distancia externa
  useEffect(() => {
    const rig = rigRef.current;
    if (!rig) return;
    syncAvatarBalanceAndProps(rig, effectiveParams, activePreset);
    const snap = measureKateFullPoseSnapshot(rig, effectiveParams);
    setMeasuredAngles(snap.visibleAngles);
    onAnglesMeasuredRef.current?.(snap.allAngles, effectiveParams);
  }, [effectiveParams, activePreset, externalBoxDistCm]);

  const highlightedAngles = useMemo(() => {
    const hk = activePreset?.highlightKeys;
    const baseList = hk && hk.length > 0 ? measuredAngles.filter((a) => hk.includes(a.key)) : measuredAngles;
    return baseList.slice(0, 8);
  }, [measuredAngles, activePreset]);

  const showSlidersPanel = allowInteractiveSliders && !passiveMode;

  return (
    <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
      {/* Barra superior del laboratorio 3D */}
      <div className="px-4 py-2.5 border-b border-slate-200 bg-slate-50 flex flex-wrap items-center justify-between gap-2">
        <div className="min-w-0">
          <p className="text-xs font-bold text-slate-900 truncate">{title}</p>
          {activePreset && (
            <p className="text-[11px] text-slate-600 truncate">{activePreset.caption}</p>
          )}
        </div>
        <div className="flex flex-wrap items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => setInteractiveTouchEnabled((v) => !v)}
            className={`inline-flex items-center gap-1 px-2 py-1 text-[11px] font-medium rounded border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              interactiveTouchEnabled
                ? 'bg-sky-700 text-white border-sky-700 font-semibold'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
            }`}
            title={interactiveTouchEnabled ? 'Bloquear lámina para deslizar con el dedo en celular' : 'Habilitar giro 3D táctil'}
          >
            <RotateCcw className="w-3 h-3" />
            <span>{interactiveTouchEnabled ? 'Giro 3D activo' : 'Tocar para girar 3D'}</span>
          </button>
          {!passiveMode && (['left', 'front', 'iso', 'right'] as const).map((viewKey) => (
            <button
              key={viewKey}
              type="button"
              onClick={() => setCameraView(viewKey)}
              className={`px-2 py-1 text-[11px] font-medium rounded border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                cameraView === viewKey
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
              }`}
            >
              {CAMERA_VIEWS[viewKey].label}
            </button>
          ))}
          {showProlongationHighlight && (
            <button
              type="button"
              onClick={() => setCompareWrongInternal((v) => !v)}
              className={`inline-flex items-center gap-1 px-2 py-1 text-[11px] font-medium rounded border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                compareWrongInternal
                  ? 'bg-red-700 text-white border-red-700'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
              }`}
              title="Comparar la prolongación del eje proximal contra el ángulo interno cerrado"
            >
              <Layers className="w-3 h-3" />
              <span>{compareWrongInternal ? 'Viendo ángulo interno' : 'Comparar interno'}</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => setShowAnglesOverlay((prev) => !prev)}
            className={`inline-flex items-center gap-1 px-2 py-1 text-[11px] font-medium rounded border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              showAnglesOverlay
                ? 'bg-sky-700 text-white border-sky-700'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
            }`}
          >
            <Eye className="w-3 h-3" />
            <span>Cotas 3D</span>
          </button>
        </div>
      </div>

      {/* Selector de posturas equilibradas */}
      {presets.length > 1 && (
        <div className="px-4 py-2 border-b border-slate-200 bg-white flex flex-wrap items-center gap-1.5">
          {presets.map((p, idx) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setSelectedPresetIdx(idx)}
              className={`px-2.5 py-1 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                idx === selectedPresetIdx
                  ? 'bg-sky-700 text-white border-sky-700 font-semibold'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
      )}

      {/* Escenario WebGL 3D + Overlay vectorial en Español */}
      <div
        className={`relative w-full ${
          passiveMode ? 'h-[240px] sm:h-[280px]' : 'h-[270px] sm:h-[310px]'
        } bg-slate-200 select-none overflow-hidden`}
        style={{ touchAction: interactiveTouchEnabled ? 'none' : 'pan-y' }}
      >
        <div
          ref={containerRef}
          className={`w-full h-full ${interactiveTouchEnabled ? 'pointer-events-auto' : 'pointer-events-none'}`}
        />
        <canvas ref={overlayCanvasRef} className="pointer-events-none absolute inset-0 w-full h-full" />

        {loading && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-100 text-slate-700 gap-2">
            <div className="w-6 h-6 rounded-full border-2 border-slate-300 border-t-sky-600 animate-spin" />
            <span className="text-xs font-medium">Cargando modelo anatómico 3D...</span>
          </div>
        )}

        {loadError && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-100 text-slate-700 p-6 text-center">
            <p className="text-xs font-semibold text-slate-900">{loadError}</p>
            <p className="text-xs text-slate-600 mt-1">
              Podés continuar estudiando con las láminas interactivas en español y el simulador.
            </p>
          </div>
        )}

        <div className="pointer-events-none absolute bottom-2 left-3 right-3 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-700">
          <span className="bg-white/95 px-2.5 py-1 rounded border border-slate-300">
            {interactiveTouchEnabled
              ? 'Arrastrá para rotar en 3D · Rueda para acercar'
              : 'Lámina fija (deslizá con el dedo para leer) · Tocá "Tocar para girar 3D" para rotar'}
          </span>
          {showAnglesOverlay && showProlongationHighlight && (
            <span className="bg-white/95 px-2.5 py-1 rounded border border-slate-300 font-medium">
              {compareWrongInternal
                ? 'Rojo = error común (ángulo interno entre huesos)'
                : 'Línea ámbar = prolongación del eje proximal · Arco azul = ángulo anatómico'}
            </span>
          )}
        </div>
      </div>

      {/* Lectura tabular en tiempo real 100% en español */}
      {highlightedAngles.length > 0 && (
        <div className="px-4 py-2.5 border-t border-slate-200 bg-slate-50 grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
          {highlightedAngles.map((a) => (
            <div
              key={a.key}
              className="flex items-center justify-between bg-white border border-slate-200 rounded px-2.5 py-1.5"
            >
              <span className="text-slate-700 font-medium truncate pr-2">
                {ANGLE_LABEL_SPANISH[a.key] || a.labelEs}
              </span>
              <span className="font-mono font-semibold text-slate-900 tabular-nums shrink-0">
                {a.textValue}
              </span>
            </div>
          ))}
        </div>
      )}

      {/* Sliders interactivos con compensación de equilibrio automática */}
      {showSlidersPanel && (
        <div className="px-4 py-3 border-t border-slate-200 bg-white space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-800">
              <Sliders className="w-3.5 h-3.5 text-sky-700" />
              Ajuste postural equilibrado (pies apoyados en el piso)
            </span>
            {(deltaTrunk !== 0 || deltaArmL !== 0 || deltaElbowL !== 0 || deltaKneeL !== 0) && (
              <button
                type="button"
                onClick={() => {
                  setDeltaTrunk(0);
                  setDeltaArmL(0);
                  setDeltaElbowL(0);
                  setDeltaKneeL(0);
                }}
                className="inline-flex items-center gap-1 text-[11px] font-medium text-sky-700 hover:underline cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                Restablecer postura
              </button>
            )}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
            <label className="block space-y-1">
              <div className="flex justify-between text-slate-700">
                <span>Flexión de tronco</span>
                <span className="font-mono tabular-nums font-semibold">
                  {Math.round(effectiveParams.trunkFlexDeg)}°
                </span>
              </div>
              <input
                type="range"
                min={-25}
                max={60}
                value={deltaTrunk}
                onChange={(e) => setDeltaTrunk(Number(e.target.value))}
                className="w-full"
              />
            </label>
            <label className="block space-y-1">
              <div className="flex justify-between text-slate-700">
                <span>Elevación de brazo</span>
                <span className="font-mono tabular-nums font-semibold">
                  {Math.round(effectiveParams.shoulderLFlexDeg)}°
                </span>
              </div>
              <input
                type="range"
                min={-35}
                max={105}
                value={deltaArmL}
                onChange={(e) => setDeltaArmL(Number(e.target.value))}
                className="w-full"
              />
            </label>
            <label className="block space-y-1">
              <div className="flex justify-between text-slate-700">
                <span>Antebrazo (prolong.)</span>
                <span className="font-mono tabular-nums font-semibold">
                  {Math.round(effectiveParams.elbowLFlexDeg)}°
                </span>
              </div>
              <input
                type="range"
                min={-70}
                max={85}
                value={deltaElbowL}
                onChange={(e) => setDeltaElbowL(Number(e.target.value))}
                className="w-full"
              />
            </label>
            <label className="block space-y-1">
              <div className="flex justify-between text-slate-700">
                <span>Flexión rodillas (ambas)</span>
                <span className="font-mono tabular-nums font-semibold">
                  {Math.round(effectiveParams.kneeLFlexDeg)}°
                </span>
              </div>
              <input
                type="range"
                min={-40}
                max={80}
                value={deltaKneeL}
                onChange={(e) => setDeltaKneeL(Number(e.target.value))}
                className="w-full"
              />
            </label>
          </div>
        </div>
      )}
    </div>
  );
};
