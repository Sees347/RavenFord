// 浏览器启动时同步接线。默认实现允许在 Node 中直接复演战役。
const noop = () => {};
const presentation = {
  sound: noop,
  startMusic: noop,
  flashAt: noop,
  offerDeck: noop,
  resetCamera: noop,
  viewChanged: noop,
  riverVolume: noop,
  officerPosition: ({ x, z }) => ({
    x,
    y: 0,
    z,
  }),
};

export { presentation };
