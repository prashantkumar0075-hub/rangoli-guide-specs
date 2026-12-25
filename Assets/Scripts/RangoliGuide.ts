import {Button} from "UIKit.lspkg/Scripts/Components/Button/Button"
import {addContentToElement} from "UIKit.lspkg/Scripts/Components/Content/ElementContentFactory"
import {ElementContent} from "UIKit.lspkg/Scripts/Components/Content/ElementContent"
import {createChildSceneObjectWithParentLayer} from "UIKit.lspkg/Scripts/Utility/SceneUtilities"

type RGBA = [number, number, number, number]

/** Recording aid: when true, the Lens presses Next/Back itself on a timer (same code path as the buttons). */
const AUTO_DEMO = false
const DEMO_SCRIPT = ["next", "next", "back", "next", "next", "next", "next", "next", "restart"]

const WHITE: RGBA = [1, 1, 1, 1]
const GREEN: RGBA = [0.2, 0.95, 0.35, 1]
const MAGENTA: RGBA = [1, 0.2, 0.75, 1]
const ORANGE: RGBA = [1, 0.55, 0.1, 1]
const YELLOW: RGBA = [1, 0.92, 0.2, 1]
const CYAN: RGBA = [0.2, 0.85, 1, 1]

const STEPS: {title: string; colour: string; rgba: RGBA}[] = [
  {title: "Place the dots", colour: "white", rgba: WHITE},
  {title: "Outer ring", colour: "green", rgba: GREEN},
  {title: "Outer petals", colour: "pink", rgba: MAGENTA},
  {title: "Inner petals", colour: "orange", rgba: ORANGE},
  {title: "Accent dots", colour: "yellow", rgba: YELLOW},
  {title: "Centre lotus", colour: "blue", rgba: CYAN}
]

/** Rangoli Guide: a life-size rangoli drawn layer by layer on the floor. */
@component
export class RangoliGuide extends BaseScriptComponent {
  private material: Material
  private pattern: SceneObject
  private layers: SceneObject[] = []
  private flame: SceneObject
  private swatch: RenderMeshVisual
  private cardText: Text
  private nextButton: Button
  private nextContent: ElementContent
  private step = 0
  private t = 0
  private shimmer = 0
  private demoIdx = 0
  private demoTimer = 0

  onAwake() {
    this.material = requireAsset("../Materials/RangoliUnlit.mat") as Material
    this.createEvent("OnStartEvent").bind(() => this.build())
    this.createEvent("UpdateEvent").bind(() => this.animate())
  }

  /** Current step (0..5) or 6 for the finale. Exposed for tests. */
  getStep(): number {
    return this.step
  }

  next() {
    if (this.step >= STEPS.length) {
      this.setStep(0)
    } else {
      this.setStep(this.step + 1)
    }
  }

  back() {
    if (this.step > 0) this.setStep(this.step - 1)
  }

  private build() {
    const root = this.sceneObject
    // Floor pattern: 80 cm across, flat on the floor, in front of the user.
    this.pattern = createChildSceneObjectWithParentLayer("RangoliPattern", root)
    this.pattern.getTransform().setLocalPosition(new vec3(0, -40, -165))
    this.pattern.getTransform().setLocalRotation(quat.fromEulerAngles(-Math.PI / 2, 0, 0))

    const layerMeshes: ((b: MeshBuilder) => void)[] = [
      (b) => {
        for (let i = -3; i <= 3; i++)
          for (let j = -3; j <= 3; j++) if (i * i + j * j <= 10) this.disc(b, i * 11, j * 11, 1.4, WHITE, 0)
      },
      (b) => this.ring(b, 34, 38, GREEN, 0.1),
      (b) => {
        for (let k = 0; k < 8; k++) this.petal(b, (k * Math.PI) / 4, 24, 9, 4.5, MAGENTA, 0.2)
      },
      (b) => {
        for (let k = 0; k < 8; k++) this.petal(b, (k * Math.PI) / 4 + Math.PI / 8, 14, 6, 3, ORANGE, 0.3)
      },
      (b) => {
        for (let k = 0; k < 16; k++) {
          const a = (k * Math.PI) / 8
          this.disc(b, Math.cos(a) * 31, Math.sin(a) * 31, 1.6, YELLOW, 0.4)
        }
      },
      (b) => {
        this.disc(b, 0, 0, 7, CYAN, 0.5)
        this.disc(b, 0, 0, 3, WHITE, 0.6)
      }
    ]
    layerMeshes.forEach((fill, i) => {
      const o = createChildSceneObjectWithParentLayer("Layer" + (i + 1), this.pattern)
      this.meshOn(o, fill)
      this.layers.push(o)
    })

    // Diya flame at the centre, standing upright.
    this.flame = createChildSceneObjectWithParentLayer("DiyaFlame", this.pattern)
    this.flame.getTransform().setLocalRotation(quat.fromEulerAngles(Math.PI / 2, 0, 0))
    this.meshOn(this.flame, (b) => {
      this.petal(b, Math.PI / 2, 5, 5, 2.4, ORANGE, 1)
      this.petal(b, Math.PI / 2, 4.5, 3, 1.2, YELLOW, 1.2)
    })

    // Step card at the near edge of the pattern, tilted up toward the user.
    const card = createChildSceneObjectWithParentLayer("StepCard", root)
    card.getTransform().setLocalPosition(new vec3(0, -6, -95))
    card.getTransform().setLocalRotation(quat.fromEulerAngles(-0.35, 0, 0))

    const textObj = createChildSceneObjectWithParentLayer("CardText", card)
    textObj.getTransform().setLocalPosition(new vec3(0, 3, 0))
    this.cardText = textObj.createComponent("Component.Text") as Text
    this.cardText.size = 64
    this.cardText.horizontalAlignment = HorizontalAlignment.Center
    this.cardText.textFill.color = new vec4(1, 1, 1, 1)

    const swatchObj = createChildSceneObjectWithParentLayer("Swatch", card)
    swatchObj.getTransform().setLocalPosition(new vec3(0, -4, 0))
    this.swatch = swatchObj.createComponent("Component.RenderMeshVisual") as RenderMeshVisual
    this.swatch.addMaterial(this.material)

    this.makeButton(card, "BackButton", "Back", new vec3(-10, -2, 0), () => this.back())
    this.nextButton = this.makeButton(card, "NextButton", "Next", new vec3(10, -2, 0), () => this.next())

    this.setStep(0)
    print("RangoliGuide ready")
  }

  private makeButton(parent: SceneObject, name: string, label: string, pos: vec3, fn: () => void): Button {
    const o = createChildSceneObjectWithParentLayer(name, parent)
    o.getTransform().setLocalPosition(pos)
    const b = o.createComponent(Button.getTypeName()) as Button
    b.setVariant({theme: "System3", shape: "Rectangle", style: "Primary"})
    b.size = new vec3(12, 6, 1)
    b.initialize()
    const content = addContentToElement(o, {text: label})
    if (name === "NextButton") this.nextContent = content
    // Act once at pinch start; rapid preview releases can be missed.
    b.onTriggerDown.add(fn)
    return b
  }

  private setStep(s: number) {
    this.step = s
    const finale = s >= STEPS.length
    this.layers.forEach((l, i) => {
      l.enabled = finale || i <= s
      l.getTransform().setLocalScale(vec3.one())
    })
    this.flame.enabled = finale
    if (finale) {
      this.cardText.text = "Shubh Deepavali!\nYour rangoli is complete"
      this.setSwatch(YELLOW)
      this.shimmer = 1
      this.setButtonLabel("Start again")
    } else {
      const st = STEPS[s]
      this.cardText.text = "Step " + (s + 1) + " of " + STEPS.length + ": " + st.title + "\nUse " + st.colour + " powder"
      this.setSwatch(st.rgba)
      this.setButtonLabel("Next")
    }
    print("RangoliGuide step " + s)
  }

  private setButtonLabel(label: string) {
    // ElementContent owns its managed label; use the supported live property.
    this.nextContent.text = label === "Start again" ? "Restart" : label
  }

  private setSwatch(c: RGBA) {
    const b = this.newBuilder()
    this.disc(b, 0, 0, 1.6, c, 0)
    b.updateMesh()
    this.swatch.mesh = b.getMesh()
  }

  private animate() {
    this.t += getDeltaTime()
    if (AUTO_DEMO && this.demoIdx < DEMO_SCRIPT.length) {
      this.demoTimer += getDeltaTime()
      if (this.demoTimer > 2.5) {
        this.demoTimer = 0
        const a = DEMO_SCRIPT[this.demoIdx++]
        if (a === "back") this.back()
        else this.next()
      }
    }
    if (this.step < STEPS.length) {
      const k = 1 + 0.03 * Math.sin(this.t * 4)
      this.layers[this.step].getTransform().setLocalScale(new vec3(k, k, 1))
    }
    if (this.shimmer > 0) {
      this.shimmer = Math.max(0, this.shimmer - getDeltaTime())
      const k = 1 + 0.08 * Math.sin(this.shimmer * Math.PI)
      this.pattern.getTransform().setLocalScale(new vec3(k, k, k))
    }
    if (this.flame.enabled) {
      const f = 1 + 0.1 * Math.sin(this.t * 11)
      this.flame.getTransform().setLocalScale(new vec3(1, f, 1))
    }
  }

  // ---- mesh helpers ----
  private newBuilder(): MeshBuilder {
    const b = new MeshBuilder([
      {name: "position", components: 3},
      {name: "color", components: 4}
    ])
    b.topology = MeshTopology.Triangles
    b.indexType = MeshIndexType.UInt16
    return b
  }

  private meshOn(o: SceneObject, fill: (b: MeshBuilder) => void) {
    const b = this.newBuilder()
    fill(b)
    b.updateMesh()
    const r = o.createComponent("Component.RenderMeshVisual") as RenderMeshVisual
    r.mesh = b.getMesh()
    r.addMaterial(this.material)
  }

  private fan(b: MeshBuilder, pts: number[][], cx: number, cy: number, z: number, c: RGBA) {
    const base = b.getVerticesCount()
    const v: number[] = [cx, cy, z, ...c]
    pts.forEach((p) => v.push(p[0], p[1], z, ...c))
    b.appendVerticesInterleaved(v)
    const idx: number[] = []
    for (let i = 0; i < pts.length; i++) idx.push(base, base + 1 + i, base + 1 + ((i + 1) % pts.length))
    b.appendIndices(idx)
  }

  private disc(b: MeshBuilder, x: number, y: number, r: number, c: RGBA, z: number) {
    const pts: number[][] = []
    for (let i = 0; i < 20; i++) {
      const a = (i / 20) * Math.PI * 2
      pts.push([x + Math.cos(a) * r, y + Math.sin(a) * r])
    }
    this.fan(b, pts, x, y, z, c)
  }

  private petal(b: MeshBuilder, ang: number, dist: number, rx: number, ry: number, c: RGBA, z: number) {
    const cx = Math.cos(ang) * dist
    const cy = Math.sin(ang) * dist
    const pts: number[][] = []
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2
      const lx = Math.cos(a) * rx
      const ly = Math.sin(a) * ry
      pts.push([cx + lx * Math.cos(ang) - ly * Math.sin(ang), cy + lx * Math.sin(ang) + ly * Math.cos(ang)])
    }
    this.fan(b, pts, cx, cy, z, c)
  }

  private ring(b: MeshBuilder, r0: number, r1: number, c: RGBA, z: number) {
    const base = b.getVerticesCount()
    const n = 64
    const v: number[] = []
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2
      v.push(Math.cos(a) * r0, Math.sin(a) * r0, z, ...c, Math.cos(a) * r1, Math.sin(a) * r1, z, ...c)
    }
    b.appendVerticesInterleaved(v)
    const idx: number[] = []
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n
      idx.push(base + 2 * i, base + 2 * i + 1, base + 2 * j, base + 2 * j, base + 2 * i + 1, base + 2 * j + 1)
    }
    b.appendIndices(idx)
  }
}



