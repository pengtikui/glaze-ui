// 动效：基础几何。格式见 ../motion.mjs，规则见 ../SPEC.md「动效」。
export default {
  shapes: {
    say: '三角形跳一下，方块跟着转 90°',
    moves: { 0: { y: [-1.5, 0, 0] }, 2: { r: [0, 90], o: [17, 17] } },
  },
};
