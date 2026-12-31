// Link an Internet Archive copy only when its recorded checksum equals the original package’s.
export function metaDownload(build) {
  const { archive } = build;
  if (!archive) return 'No checked archive copy yet';
  if (
    !/^https:\/\/web\.archive\.org\/web\/\d{14}\/https:\/\/[a-z0-9.-]+\.fbcdn\.net\/[^\s#]+\.zip\?[^\s#]+$/.test(
      archive.url,
    ) ||
    !/^\d{4}-\d{2}-\d{2}$/.test(archive.checked)
  )
    throw new Error(`Invalid Meta archive entry: ${build.version}`);
  if (base32(Buffer.from(build.sha1, 'hex')) !== archive.sha1)
    throw new Error(`Meta archive copy has no matching checksum: ${build.version}`);
  return `[Internet Archive](${archive.url})`;
}
// The archive reports SHA-1 in base32; 20 bytes need no padding.
function base32(bytes) {
  const bits = [...bytes].map((byte) => byte.toString(2).padStart(8, '0')).join('');
  return bits.replace(/.{5}/g, (five) => 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567'[parseInt(five, 2)]);
}
