// Check if text starts with ** or ends with *
export function checkHeading(str) {
  return /(^\*\*)|(\*$)/.test(str);
}

// Remove ** from start or * from end
export function replaceHeadingStarts(str) {
  return str.replace(/(^\*\*)|(\*$)/g, '').trim();
}
