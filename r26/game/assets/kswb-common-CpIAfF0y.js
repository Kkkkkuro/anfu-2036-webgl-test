import{M as O,aa as G,b as U}from"./three-JR1NA-A2.js";const C=Math.PI;function Y(e){const n=[],o=[],u=[],t=[],r=[],l=new e.Color,a=new e.Vector3,s=new e.Vector3;let x=new e.Matrix4,y=new e.Matrix3;const k=[];function P(c=0,g=0,f=0,v=0,m=0,h=0,d=1,i=d,p=d){k.push(x.clone());const w=new e.Matrix4().compose(new e.Vector3(c,g,f),new e.Quaternion().setFromEuler(new e.Euler(v,m,h,"YXZ")),new e.Vector3(d,i,p));x.multiply(w),y.getNormalMatrix(x)}function V(){x=k.pop()||new e.Matrix4,y.getNormalMatrix(x)}function B(c,g,f,v,m,h,d,i=1,p=i,w=i){P(c,g,f,v,m,h,i,p,w);try{d()}finally{V()}}function z(c,g,f,v,m,h,d,i=0){return a.set(c,g,f).applyMatrix4(x),n.push(a.x,a.y,a.z),s.set(v,m,h).applyMatrix3(y).normalize(),o.push(s.x,s.y,s.z),l.setHex(d),u.push(l.r,l.g,l.b),t.push(i),t.length-1}function M(c,g,f=0,v=!1){if(!v&&c.index){const i=c.toNonIndexed();c.dispose(),c=i}c.attributes.normal||c.computeVertexNormals();const m=c.attributes.position,h=c.attributes.normal,d=t.length;for(let i=0;i<m.count;i++)z(m.getX(i),m.getY(i),m.getZ(i),h.getX(i),h.getY(i),h.getZ(i),g,f);if(c.index){const i=c.index;for(let p=0;p<i.count;p++)r.push(d+i.getX(p))}else for(let i=0;i<m.count;i++)r.push(d+i);c.dispose()}function j(c,g,f,v,m,h,d,i=0,p=0){B(g,f,v,0,0,0,()=>{if(p>0&&p<Math.min(m,h,d)*.45){const w=I(e,m,h,d,p,2);M(w,c,i,!0)}else M(new e.BoxGeometry(m,h,d),c,i,!1)})}function q(c,g,f,v,m,h,d,i,p=5,w=0){B(g,f,v,0,0,0,()=>{const D=N(e,m,d,Math.min(i,m*.48,d*.48),p),b=new e.ExtrudeGeometry(D,{depth:h,bevelEnabled:!1,curveSegments:p});b.rotateX(C*.5),b.translate(0,h*.5,0),b.computeVertexNormals(),M(b,c,w,!1)})}function L(c,g,f,v,m,h,d,i=24,p=0,w=0,D=0,b=0){B(g,f,v,w,D,b,()=>{const F=new e.CylinderGeometry(m,h,d,i);M(F,c,p,!0)})}function A(c,g,f,v,m=16,h=v,d=0){const i=new e.Vector3(...g),p=new e.Vector3(...f),w=new e.Vector3().subVectors(p,i),D=w.length();if(D<1e-6)return;const b=new e.Vector3().addVectors(i,p).multiplyScalar(.5),F=new e.Quaternion().setFromUnitVectors(new e.Vector3(0,1,0),w.normalize()),S=new e.CylinderGeometry(h,v,D,m);S.applyQuaternion(F),S.translate(b.x,b.y,b.z),M(S,c,d,!0)}function _(c,g="batch"){const f=new e.BufferGeometry;f.setAttribute("position",new e.Float32BufferAttribute(n,3)),f.setAttribute("normal",new e.Float32BufferAttribute(o,3)),f.setAttribute("color",new e.Float32BufferAttribute(u,3)),f.setAttribute("lamp",new e.Float32BufferAttribute(t,1)),f.setIndex(r),f.computeBoundingBox(),f.computeBoundingSphere();const v=new e.Mesh(f,c);return v.name=g,v.castShadow=!0,v.receiveShadow=!0,v}return{withLocal:B,addGeometry:M,box:j,slab:q,cylinder:L,rod:A,build:_,get triCount(){return r.length/3}}}function N(e,n,o,u,t=4){const r=new e.Shape,l=n*.5,a=o*.5,s=Math.min(u,l*.95,a*.95);return r.moveTo(-l+s,-a),r.lineTo(l-s,-a),r.absarc(l-s,-a+s,s,-C*.5,0,!1),r.lineTo(l,a-s),r.absarc(l-s,a-s,s,0,C*.5,!1),r.lineTo(-l+s,a),r.absarc(-l+s,a-s,s,C*.5,C,!1),r.lineTo(-l,-a+s),r.absarc(-l+s,-a+s,s,C,C*1.5,!1),r}function I(e,n,o,u,t,r=2){const l=Math.max(5e-4,n-2*t),a=Math.max(5e-4,o-2*t),s=Math.max(5e-4,u-2*t),x=N(e,l,a,Math.min(t*.25,l*.4,a*.4),r),y=new e.ExtrudeGeometry(x,{depth:s,bevelEnabled:!0,bevelSegments:r,steps:1,bevelSize:t,bevelThickness:t,curveSegments:Math.max(4,r*2)});return y.translate(0,0,-s*.5),y.computeVertexNormals(),y}function Z(e,n={value:0},o={}){const u=new e.MeshLambertMaterial({vertexColors:!0,side:o.doubleSide?e.DoubleSide:e.FrontSide,name:o.name||"neon-matte-lamp"});return u.userData.nightUniform=n,u.onBeforeCompile=t=>{t.uniforms.uNight=n,t.vertexShader=`attribute float lamp;
varying float vLamp;
`+t.vertexShader.replace("#include <color_vertex>",`#include <color_vertex>
vLamp = lamp;`),t.fragmentShader=`uniform float uNight;
varying float vLamp;
`+t.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        totalEmissiveRadiance += diffuseColor.rgb * (vec3(0.08, 0.078, 0.075) +
          vLamp * mix(vec3(0.45, 0.42, 0.38), vec3(1.12, 0.92, 0.68), uNight));`)},u.customProgramCacheKey=()=>`neon-matte-lamp-v1-${o.doubleSide?"d":"s"}`,u}function $(e){const n=new Set,o=new Set,u=new Set;return e.traverse(t=>{if(t.geometry&&n.add(t.geometry),t.material){const r=Array.isArray(t.material)?t.material:[t.material];for(const l of r){o.add(l);for(const a of["map","alphaMap","roughnessMap","metalnessMap","normalMap","emissiveMap"])l[a]&&l[a].isTexture&&u.add(l[a]);if(l.uniforms)for(const a of Object.values(l.uniforms))a&&a.value&&a.value.isTexture&&u.add(a.value)}}}),n.forEach(t=>t.dispose()),u.forEach(t=>t.dispose()),o.forEach(t=>t.dispose()),{geometries:n.size,materials:o.size,textures:u.size}}function W(e,n,o=.34,u=.08){const t=new e.Color(n),r={h:0,s:0,l:0};t.getHSL(r);let a=.61-r.h;a>.5&&(a-=1),a<-.5&&(a+=1);const s=(r.h+a*u+1)%1,x=Math.min(.45,Math.max(.1,r.s*1.12)),y=Math.max(.06,r.l*o);return new e.Color().setHSL(s,x,y)}function X(e,n={}){const o=n.thickness??.0022,u=n.nearDist??.45,t=n.farDist??18,r=n.breakFreq??18,l=n.breakBias??.16,a=n.color?new e.Color(n.color):new e.Color(2634308),s=!!n.vertexColors;return new e.ShaderMaterial({name:"neon-broken-contour-hull",side:e.BackSide,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:2,polygonOffsetUnits:4,uniforms:{uThickness:{value:o},uNearDist:{value:u},uFarDist:{value:t},uBreakFreq:{value:r},uBreakBias:{value:l},uBaseColor:{value:a},uOpacity:{value:n.opacity??.88},uNight:n.nightUniform||{value:0},uUseVertexColor:{value:s?1:0}},vertexShader:`
      uniform float uThickness;
      uniform float uNearDist;
      uniform float uFarDist;
      uniform float uUseVertexColor;
      varying vec3 vObjPos;
      varying vec3 vObjNorm;
      varying vec3 vTint;
      varying float vCamDist;
      varying float vNdotV;

      void main() {
        vec4 worldPos = modelMatrix * vec4(position, 1.0);
        vCamDist = distance(cameraPosition, worldPos.xyz);
        float distFactor = clamp((vCamDist - uNearDist) / max(0.01, uFarDist - uNearDist), 0.0, 1.0);
        float scale = mix(1.0, 0.55, distFactor) * (1.0 + 0.08 * min(vCamDist, 12.0));
        vec3 n = normalize(normal);
        vec3 displaced = position + n * (uThickness * scale);
        vObjPos = position;
        vObjNorm = n;
        vec3 viewDir = normalize(cameraPosition - worldPos.xyz);
        vec3 wNorm = normalize(mat3(modelMatrix) * n);
        vNdotV = abs(dot(wNorm, viewDir));
        #ifdef USE_COLOR
          vTint = color;
        #else
          vTint = vec3(1.0);
        #endif
        gl_Position = projectionMatrix * modelViewMatrix * vec4(displaced, 1.0);
      }
    `,fragmentShader:`
      uniform float uNearDist;
      uniform float uFarDist;
      uniform float uBreakFreq;
      uniform float uBreakBias;
      uniform vec3 uBaseColor;
      uniform float uOpacity;
      uniform float uNight;
      uniform float uUseVertexColor;
      varying vec3 vObjPos;
      varying vec3 vObjNorm;
      varying vec3 vTint;
      varying float vCamDist;
      varying float vNdotV;

      void main() {
        // Object-space deterministic break wave (zero camera-locked swimming).
        float w1 = sin(vObjPos.x * uBreakFreq + vObjPos.y * uBreakFreq * 0.73 + vObjPos.z * uBreakFreq * 1.11);
        float w2 = cos(vObjPos.x * uBreakFreq * 0.43 - vObjPos.z * uBreakFreq * 0.67 + vObjPos.y * uBreakFreq * 0.37);
        float wave = 0.62 * w1 + 0.38 * w2;
        // Strict silhouette-only gate: zero zebra stripes or moire across flat matte faces!
        float sil = smoothstep(0.20, 0.025, vNdotV);
        float inkMask = sil * smoothstep(uBreakBias - 0.35, uBreakBias + 0.16, wave + 0.38);
        float distFade = 1.0 - smoothstep(uNearDist + (uFarDist - uNearDist) * 0.45, uFarDist, vCamDist);
        float alpha = inkMask * distFade * uOpacity;
        if (alpha < 0.08) discard;

        vec3 tint = mix(uBaseColor, vTint * 0.34 + vec3(0.03, 0.04, 0.07), uUseVertexColor);
        vec3 finalCol = mix(tint, tint * 0.72 + vec3(0.02, 0.03, 0.06), uNight);
        gl_FragColor = vec4(finalCol, alpha);
      }
    `,defines:s?{USE_COLOR:""}:{}})}function K(e,n,o={}){const u=o.thresholdAngle??26,t=new e.EdgesGeometry(n,u),r=o.color?W(e,o.color,o.darken??.34,o.coolShift??.08):new e.Color(2305344),l=new e.ShaderMaterial({name:"neon-broken-edge-lines",transparent:!0,depthWrite:!1,uniforms:{uColor:{value:r},uOpacity:{value:o.opacity??.76},uBreakFreq:{value:o.breakFreq??26},uNearDist:{value:o.nearDist??.4},uFarDist:{value:o.farDist??18},uNight:o.nightUniform||{value:0}},vertexShader:`
      varying vec3 vObjPos;
      varying float vCamDist;
      void main() {
        vObjPos = position;
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vCamDist = distance(cameraPosition, wp.xyz);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform vec3 uColor;
      uniform float uOpacity;
      uniform float uBreakFreq;
      uniform float uNearDist;
      uniform float uFarDist;
      uniform float uNight;
      varying vec3 vObjPos;
      varying float vCamDist;
      void main() {
        float w = sin(vObjPos.x * uBreakFreq + vObjPos.z * uBreakFreq * 0.87 + vObjPos.y * uBreakFreq * 1.19);
        float w2 = cos(vObjPos.y * uBreakFreq * 0.51 - vObjPos.x * uBreakFreq * 0.41);
        float mask = smoothstep(-0.32, 0.24, 0.65 * w + 0.35 * w2 + 0.22);
        float fade = 1.0 - smoothstep(uNearDist + (uFarDist - uNearDist) * 0.45, uFarDist, vCamDist);
        float a = mask * fade * uOpacity;
        if (a < 0.08) discard;
        vec3 col = mix(uColor, uColor * 0.78 + vec3(0.02, 0.03, 0.05), uNight);
        gl_FragColor = vec4(col, a);
      }
    `}),a=new e.LineSegments(t,l);return a.name="contour-edge",a.userData.isContour=!0,a.raycast=()=>{},a}function J(e,n,o={}){if(!e||!e.geometry||e.userData.noContour)return null;const u=X(n,{...o,vertexColors:!!e.geometry.attributes.color&&!o.color}),t=new n.Mesh(e.geometry,u);return t.name=`${e.name||"mesh"}_contour`,t.userData.isContour=!0,t.userData.sharesGeometry=!0,t.castShadow=!1,t.receiveShadow=!1,t.raycast=()=>{},e.add(t),t}function T(e,n){let o=0;return e.traverse(u=>{u.userData&&u.userData.isContour&&(u.visible=!!n,o++)}),o}function H(e,n){const o=new G,u=new U,t=[];return e.traverse(r=>{r instanceof O&&!r.userData.isContour&&n(r)&&t.push(r)}),(r,l,a)=>{const s=Math.min(13,innerHeight*.031);e.updateWorldMatrix(!0,!0),r.updateMatrixWorld(),o.near=r.near,o.far=r.far;for(const[x,y]of[[0,0],[1,0],[-1,0],[0,-1],[0,1],[.7,.7],[-.7,.7],[.7,-.7],[-.7,-.7]]){u.set((l+x*s)*2/innerWidth-1,1-(a+y*s)*2/innerHeight),o.setFromCamera(u,r);const k=o.intersectObjects(t,!1)[0]?.object;if(k instanceof O)return n(k)}return 0}}export{Y as a,J as b,Z as c,K as d,$ as e,H as h,T as s};
