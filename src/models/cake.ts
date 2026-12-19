import * as THREE from "three";

// Creates a 3-tier wedding cake geometry
export function createCakeGeometry(): THREE.BufferGeometry {
  const group = new THREE.Group();

  // Tier 1 (bottom) - largest
  const tier1 = new THREE.CylinderGeometry(1.2, 1.3, 0.6, 16);
  tier1.translate(0, 0.3, 0);
  const mesh1 = new THREE.Mesh(tier1);
  group.add(mesh1);

  // Tier 2 (middle)
  const tier2 = new THREE.CylinderGeometry(0.8, 0.9, 0.5, 16);
  tier2.translate(0, 0.9, 0);
  const mesh2 = new THREE.Mesh(tier2);
  group.add(mesh2);

  // Tier 3 (top) - smallest
  const tier3 = new THREE.CylinderGeometry(0.4, 0.5, 0.4, 16);
  tier3.translate(0, 1.4, 0);
  const mesh3 = new THREE.Mesh(tier3);
  group.add(mesh3);

  // Merengue top (hemisphere)
  const merengue = new THREE.SphereGeometry(0.35, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2);
  merengue.translate(0, 1.7, 0);
  const meshMerengue = new THREE.Mesh(merengue);
  group.add(meshMerengue);

  // Merge all geometries
  const merged = new THREE.BufferGeometry().fromGeometry(
    new THREE.Geometry().fromBufferGeometry(
      mergeBufferGeometries([
        mesh1.geometry,
        mesh2.geometry,
        mesh3.geometry,
        meshMerengue.geometry,
      ])
    )
  );

  return merged;
}

// Creates a straight line (RETA) geometry - thin rectangular prism
export function createRetaGeometry(): THREE.BufferGeometry {
  // A thin line: 3 units long, 0.02 thick, 0.02 deep
  return new THREE.BoxGeometry(3, 0.02, 0.02);
}

// Helper to merge buffer geometries (since THREE.Geometry is deprecated)
function mergeBufferGeometries(geometries: THREE.BufferGeometry[]): THREE.BufferGeometry {
  const merged = new THREE.BufferGeometry();
  const attributes: Record<string, THREE.BufferAttribute> = {};
  let indexOffset = 0;
  const indices: number[] = [];

  for (const geom of geometries) {
    const posAttr = geom.getAttribute("position");
    const normAttr = geom.getAttribute("normal");
    const uvAttr = geom.getAttribute("uv");
    const indexAttr = geom.getIndex();

    for (const [name, attr] of [["position", posAttr], ["normal", normAttr], ["uv", uvAttr]].filter(([, a]) => a)) {
      if (!attributes[name]) {
        attributes[name] = new THREE.BufferAttribute(
          new Float32Array(geometries.reduce((sum, g) => sum + (g.getAttribute(name)?.count || 0), 0) * attr.itemSize),
          attr.itemSize
        );
      }
      attributes[name].array.set(attr.array, attributes[name].array.length - attr.count * attr.itemSize);
    }

    if (indexAttr) {
      for (let i = 0; i < indexAttr.count; i++) {
        indices.push(indexAttr.getX(i) + indexOffset);
      }
      indexOffset += posAttr.count;
    }
  }

  for (const [name, attr] of Object.entries(attributes)) {
    merged.setAttribute(name, attr);
  }
  merged.setIndex(indices);

  return merged;
}
