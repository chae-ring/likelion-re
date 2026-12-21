// 여러 페이지에서 함께 쓰는 DOM 도우미
const $ = selector => document.querySelector(selector);

function el(tag, props = {}, ...children) {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children.filter(Boolean));
  return node;
}

function linkTo(label, href) {
  const external = href[0] === '#' ? {} : { target: '_blank', rel: 'noopener' };
  return el('a', { href, textContent: label + ' ↗', ...external });
}
