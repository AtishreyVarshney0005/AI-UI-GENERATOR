let versions = [];

export function saveVersion(data) {
  versions.push(data);
}

export function getVersions() {
  return versions;
}

export function getVersion(index) {
  return versions[index];
}