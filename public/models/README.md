# 3D Models

The site currently uses **procedural 3D geometry** built with React Three Fiber (`DeliveryBox`, `ProductPackage` components). These are web-optimized and support all required animations (box open/close, product drop, floating hero).

When Blender models are ready, export optimized `.glb` files here:

| File | Description |
|---|---|
| `box.glb` | Branded delivery box with open/close lid animation |
| `smoked-catfish.glb` | Vacuum-sealed smoked catfish package |
| `stockfish.glb` | Stockfish package |
| `dried-peppers.glb` | Dried peppers package |
| `crayfish.glb` | Crayfish package |

## Export settings

- Format: glTF 2.0 Binary (.glb)
- Draco compression enabled
- Textures: max 1024px
- Target: < 15k tris per model

Replace procedural components with `useGLTF('/models/box.glb')` when assets are available.
