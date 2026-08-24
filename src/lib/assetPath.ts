const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function assetPath(path: string) {
  const relativePath = path.startsWith("/snapbuild/") ? path.slice("/snapbuild".length) : path;
  return `${basePath}${relativePath}`;
}

export function sitePath(path = "/") {
  return `${basePath}${path}`;
}
