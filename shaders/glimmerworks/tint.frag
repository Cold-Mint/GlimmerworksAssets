#version 450
layout(location = 0) in vec2 in_uv;
layout(location = 0) out vec4 out_color;

layout(set = 2, binding = 0) uniform sampler2D inputTexture;

layout(set = 3, binding = 0) uniform TintUniform {
    vec4 u_tintColor;
};

void main() {
    vec4 texel = texture(inputTexture, in_uv);

    // 亮度越低越不透明：白底透明，灰色/暗色区域显示为 tint 颜色。
    // Lower luminance becomes more opaque: white turns transparent, gray/dark pixels show the tint.
    float luma = dot(texel.rgb, vec3(0.2126, 0.7152, 0.0722));
    float mask = texel.a * (1.0 - luma);

    out_color = vec4(u_tintColor.rgb, u_tintColor.a * mask);
}
