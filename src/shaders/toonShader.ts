import * as THREE from "three";

export const toonVertexShader = `
  varying vec3 vNormal;
  varying vec3 vWorldPosition;
  varying vec2 vUv;
  uniform float desaturateFactor;
  
  void main() {
    vNormal = normalize(normalMatrix * normal);
    vWorldPosition = (modelMatrix * vec4(position, 1.0)).xyz;
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export const toonFragmentShader = `
  varying vec3 vNormal;
  varying vec3 vWorldPosition;
  varying vec2 vUv;
  uniform vec3 baseColor;
  uniform float desaturateFactor;
  uniform vec3 lightDirection;
  uniform vec3 lightColor;
  uniform float ambientStrength;
  
  // 3-tone toon shading
  vec3 toonShade(vec3 normal, vec3 lightDir, vec3 baseCol) {
    float NdotL = max(dot(normal, lightDir), 0.0);
    
    // Three bands: shadow, mid, highlight
    float shade;
    if (NdotL > 0.85) shade = 1.2;      // Highlight
    else if (NdotL > 0.3) shade = 1.0;  // Mid-tone
    else shade = 0.5;                    // Shadow
    
    vec3 colored = baseCol * shade;
    
    // Desaturate for "wilting" effect
    float gray = dot(colored, vec3(0.299, 0.587, 0.114));
    colored = mix(colored, vec3(gray), desaturateFactor);
    
    return colored;
  }
  
  void main() {
    vec3 normal = normalize(vNormal);
    vec3 lightDir = normalize(lightDirection);
    
    vec3 shaded = toonShade(normal, lightDir, baseColor);
    
    // Ambient
    shaded += baseColor * ambientStrength * (1.0 - desaturateFactor * 0.5);
    
    // Light color influence
    shaded *= lightColor;
    
    // Subtle vignette
    float vignette = 1.0 - length(vUv - 0.5) * 0.3;
    shaded *= vignette;
    
    gl_FragColor = vec4(shaded, 1.0);
  }
`;

export function createToonMaterial(baseColor: number, options: {
  roughness?: number;
  metalness?: number;
  desaturateFactor?: number;
} = {}): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    vertexShader: toonVertexShader,
    fragmentShader: toonFragmentShader,
    uniforms: {
      baseColor: { value: new THREE.Color(baseColor) },
      desaturateFactor: { value: options.desaturateFactor ?? 0 },
      lightDirection: { value: new THREE.Vector3(0.5, 1, 0.3).normalize() },
      lightColor: { value: new THREE.Color(0xFFF8E7) },
      ambientStrength: { value: 0.3 },
    },
    flatShading: true,
    transparent: false,
  });
}
