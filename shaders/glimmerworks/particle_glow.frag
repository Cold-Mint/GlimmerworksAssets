#version 450
layout(location = 0) in vec2 in_uv;
layout(location = 0) out vec4 out_color;

layout(set = 2, binding = 0) uniform sampler2D inputTexture;

layout(set = 3, binding = 0) uniform TintUniform {
    vec4 u_tintColor;
};

void main() {
    vec4 texel = texture(inputTexture, in_uv);

    // Soft radial falloff so solid-color textures read as glowing particles.
    // 使用径向柔和衰减，让纯色纹理呈现发光粒子的效果。
    vec2 centered = in_uv * 2.0 - 1.0;
    float radius = length(centered);
    float falloff = clamp(1.0 - radius, 0.0, 1.0);
    falloff *= falloff;

    vec3 color = texel.rgb * u_tintColor.rgb;
    float alpha = texel.a * u_tintColor.a * falloff;
    out_color = vec4(color, alpha);
}
