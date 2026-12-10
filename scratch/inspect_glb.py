import json
import os
import struct

path = 'src/assets/3d_models/saree_female_testing.glb'
size = os.path.getsize(path)
with open(path, 'rb') as f:
    magic, version, length = struct.unpack('<III', f.read(12))
    chunk_len, chunk_type = struct.unpack('<II', f.read(8))
    gltf = json.loads(f.read(chunk_len).decode('utf-8'))

print('File:', path)
print('Size:', size, 'bytes (', round(size / 1024 / 1024, 2), 'MB )')
meshes = gltf.get('meshes', [])
mats = gltf.get('materials', [])
nodes = gltf.get('nodes', [])
skins = gltf.get('skins', [])
anims = gltf.get('animations', [])
imgs = gltf.get('images', [])
texs = gltf.get('textures', [])
accessors = gltf.get('accessors', [])

print('Meshes:', len(meshes), [m.get('name') for m in meshes])
print('Materials:', len(mats), [m.get('name') for m in mats])
for mi, mat in enumerate(mats):
    pbr = mat.get('pbrMetallicRoughness', {})
    print('  Mat', mi, mat.get('name'), 'baseColorFactor:', pbr.get('baseColorFactor'), 'hasBaseColorTex:', 'baseColorTexture' in pbr)
print('Images:', len(imgs), [(i.get('name'), i.get('mimeType')) for i in imgs])
print('Textures:', len(texs))
print('Skins:', len(skins))
for si, s in enumerate(skins):
    joints = s.get('joints', [])
    print('  Skin', si, s.get('name'), 'joints:', len(joints))
    print('  Joint names:', [nodes[j].get('name') for j in joints])

# Print skeleton hierarchy for skin joints
parent_map = {}
for ni, n in enumerate(nodes):
    for c in n.get('children', []):
        parent_map[c] = ni

if skins:
    joint_set = set(skins[0].get('joints', []))
    roots = [j for j in skins[0].get('joints', []) if parent_map.get(j) not in joint_set]
    def dump_tree(idx, depth=0):
        n = nodes[idx]
        print('  ' * (depth + 1) + f'- {n.get("name")} (t={n.get("translation")}, r={n.get("rotation")})')
        for c in n.get('children', []):
            if c in joint_set:
                dump_tree(c, depth + 1)
    print('Skeleton hierarchy:')
    for r in roots:
        dump_tree(r)

for mi, m in enumerate(meshes):
    for pi, p in enumerate(m.get('primitives', [])):
        attrs = p.get('attributes', {})
        pos_idx = attrs.get('POSITION')
        has_joints = 'JOINTS_0' in attrs
        has_weights = 'WEIGHTS_0' in attrs
        bmin = accessors[pos_idx].get('min') if pos_idx is not None else None
        bmax = accessors[pos_idx].get('max') if pos_idx is not None else None
        print('  Mesh', mi, m.get('name'), 'prim', pi, 'JOINTS_0:', has_joints, 'WEIGHTS_0:', has_weights, 'min:', bmin, 'max:', bmax)

print('Animations:', len(anims))
for ai, a in enumerate(anims):
    samplers = a.get('samplers', [])
    dur = max([accessors[s['input']].get('max', [0])[0] for s in samplers if 'input' in s] or [0])
    target_bones = sorted(set(nodes[c['target']['node']].get('name', '?') for c in a.get('channels', []) if 'node' in c.get('target', {})))
    print(f'  Anim[{ai}] name={a.get("name")}, duration={dur:.3f}s, channels={len(a.get("channels", []))}, targetBonesCount={len(target_bones)}')
    print('    sample target bones:', target_bones[:15])
