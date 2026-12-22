#version 330 core

layout(binding = 0) uniform sampler2D depthTex;

void main() {
    // Shader packs reconstruct LOD positions from a standard window depth.
    // Voxy renders reverse-Z, so the texture they sample has to be flipped.
    gl_FragDepth = 1.0 - texelFetch(depthTex, ivec2(gl_FragCoord.xy), 0).r;
}
