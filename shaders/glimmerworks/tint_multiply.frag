#version 450
layout(location = 0) in vec2 in_uv;
layout(location = 0) out vec4 out_color;

layout(set = 2, binding = 0) uniform sampler2D inputTexture;

layout(set = 3, binding = 0) uniform TintUniform {
    vec4 u_tintColor;
};

void main() {
    // Multiply keeps the raw ore's dark outline and shades the gray body with the tint.
    // 乘法染色保留粗矿的深色轮廓，并给灰色主体染上颜色。
    out_color = texture(inputTexture, in_uv) * u_tintColor;
}
