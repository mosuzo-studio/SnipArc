import { PUBLIC_RELEASES_URL } from '../data/sniparc-distribution';

export const LATEST_RELEASE_API = 'https://api.github.com/repos/mosuzo-studio/SnipArc/releases/latest';
export const RELEASES_URL = PUBLIC_RELEASES_URL;
export const LATEST_RELEASE_URL = `${RELEASES_URL}/latest`;
const DOWNLOAD_PREFIX = `${RELEASES_URL}/download/`;
// The first public Universal DMG, used when the latest release cannot supply one.
export const VERIFIED_MAC_DOWNLOAD_URL = `${DOWNLOAD_PREFIX}v8.4.0/SnipArc-8.4.0-macos-universal.dmg`;

interface GitHubRelease {
  tag_name?: string;
  assets?: { name: string; browser_download_url: string }[];
}

export function readReleaseAssets(release: GitHubRelease) {
  const tag = release.tag_name;
  if (!tag || !/^v?\d+\.\d+\.\d+$/i.test(tag)) return { tag: null, setup: null, portable: null, mac: null };
  const version = tag.replace(/^v/i, '');
  const assetUrl = (suffix: string) => {
    const name = `SnipArc-${version}-${suffix}`;
    const asset = release.assets?.find((asset) => asset.name === name);
    const expectedUrl = `${DOWNLOAD_PREFIX}${tag}/${name}`;
    return asset?.browser_download_url === expectedUrl ? expectedUrl : null;
  };
  return {
    tag,
    setup: assetUrl('windows-x64-setup.exe'),
    portable: assetUrl('windows-x64-portable.7z'),
    mac: assetUrl('macos-universal.dmg'),
  };
}
