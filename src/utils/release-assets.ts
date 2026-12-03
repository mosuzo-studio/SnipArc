import { PUBLIC_RELEASES_URL } from '../data/sniparc-distribution';

export const LATEST_RELEASE_API = 'https://api.github.com/repos/mosuzo-studio/SnipArc/releases/latest';
export const RELEASES_URL = PUBLIC_RELEASES_URL;
export const LATEST_RELEASE_URL = `${RELEASES_URL}/latest`;
const DOWNLOAD_PREFIX = `${RELEASES_URL}/download/`;
export const FALLBACK_RELEASE_TAG = 'v8.4.1';
// Verified via GitHub Releases. These work when the API cannot be reached.
export const FALLBACK_RELEASE_ASSETS = {
  setup: `${DOWNLOAD_PREFIX}${FALLBACK_RELEASE_TAG}/SnipArc-8.4.1-windows-x64-setup.exe`,
  portable: `${DOWNLOAD_PREFIX}${FALLBACK_RELEASE_TAG}/SnipArc-8.4.1-windows-x64-portable.7z`,
  mac: `${DOWNLOAD_PREFIX}${FALLBACK_RELEASE_TAG}/SnipArc-8.4.1-macos.dmg`,
};
const RECENT_RELEASES_API = 'https://api.github.com/repos/mosuzo-studio/SnipArc/releases?per_page=30';
const ASSET_KINDS = ['setup', 'portable', 'mac'] as const;

interface GitHubRelease {
  tag_name?: string;
  draft?: boolean;
  prerelease?: boolean;
  assets?: { name: string; browser_download_url: string }[];
}

export function readReleaseAssets(release: GitHubRelease) {
  const tag = release.tag_name;
  if (!tag || !/^v?\d+\.\d+\.\d+$/i.test(tag) || release.draft || release.prerelease) {
    return { tag: null, setup: null, portable: null, mac: null };
  }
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
    mac: assetUrl('macos-universal.dmg') ?? assetUrl('macos.dmg'),
  };
}

function compareTags(left: string, right: string) {
  const [major, minor, patch] = left.replace(/^v/i, '').split('.').map(Number);
  const [otherMajor, otherMinor, otherPatch] = right.replace(/^v/i, '').split('.').map(Number);
  return major - otherMajor || minor - otherMinor || patch - otherPatch;
}

export async function fetchReleaseAssets(request: (url: string) => Promise<Response>) {
  const response = await request(LATEST_RELEASE_API);
  if (!response.ok) throw new Error(`GitHub status ${response.status}`);
  const latest = readReleaseAssets(await response.json());
  const isCurrent = latest.tag && compareTags(latest.tag, FALLBACK_RELEASE_TAG) >= 0;
  if (isCurrent && ASSET_KINDS.every((kind) => latest[kind])) return latest;

  // Releases may ship one platform at a time. Check recent stable versions for
  // each package and keep v8.4.0's two-app DMG out of the current download flow.
  const current = isCurrent ? latest : { tag: null, setup: null, portable: null, mac: null };
  try {
    const recent = await request(RECENT_RELEASES_API);
    if (!recent.ok) return current;
    const releases = (await recent.json()) as GitHubRelease[];
    const candidates = [current, ...releases.map(readReleaseAssets)]
      .filter(
        (release): release is typeof release & { tag: string } =>
          release.tag !== null && compareTags(release.tag, FALLBACK_RELEASE_TAG) >= 0
      )
      .sort((left, right) => compareTags(right.tag, left.tag));

    return {
      tag: candidates[0]?.tag ?? null,
      setup: candidates.find((release) => release.setup)?.setup ?? null,
      portable: candidates.find((release) => release.portable)?.portable ?? null,
      mac: candidates.find((release) => release.mac)?.mac ?? null,
    };
  } catch {
    return current;
  }
}
