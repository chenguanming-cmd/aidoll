// U9_domain/D2/D2_2_ConfigVideo/D2_2_core.ts

import { ResourceManifest, BeatData, Timeline, ImageResource } from '../../D2_common_types';;

export interface ConfigureVideoInput {
  resourceManifest: {
    images: ResourceManifest['images'];
    beats: BeatData[];
  };
}

// Helper function to get a unique list of Role IDs from the image resources
const getUniqueRoleIds = (images: ResourceManifest['images']): string[] => {
  const roleIdSet = new Set<string>();
  Object.values(images).flat().forEach(img => roleIdSet.add(img.roleId));
  return Array.from(roleIdSet);
};

/**
 * ✅ 修正：P02 与 P03 仅要求 roleId + imageId 匹配，
 * 但各自使用“自己的目录”与“自己的路径”。
 * 因此需要分别拿到 P02 与 P03 的 ImageResource。
 */
const findImagesForCycle = (
  roleId: string,
  images: ResourceManifest['images']
): { p03: ImageResource, p02: ImageResource, p01: ImageResource } | null => {
  const p03Pool = images.P03.filter(img => img.roleId === roleId);
  const p02Pool = images.P02.filter(img => img.roleId === roleId);
  const p01Pool = images.P01.filter(img => img.roleId === roleId);

  if (p03Pool.length === 0 || p02Pool.length === 0 || p01Pool.length === 0) return null;

  // 找到 P03 与 P02 的共同 imageId（但对象与路径分别来自各自 pool）
  const p03Ids = new Set(p03Pool.map(img => img.imageId));
  const p02Image = p02Pool.find(img => p03Ids.has(img.imageId));
  if (!p02Image) return null;

  const p03Image = p03Pool.find(img => img.imageId === p02Image.imageId)!;
  const p01Image = p01Pool[0]; // 可按需随机/轮询

  return { p03: p03Image, p02: p02Image, p01: p01Image };
};

export function configureVideo(input: ConfigureVideoInput): Timeline {
  const { images, beats } = input.resourceManifest;
  const timeline: Timeline = [];
  const availableRoleIds = getUniqueRoleIds(images);

  if (availableRoleIds.length === 0) {
    throw new Error("No roles with sufficient images available to generate video.");
  }
  
  const cycleLength = 6;
  let roleIndex = 0;

  for (let i = 0; i < beats.length; i += cycleLength) {
    const cycleBeats = beats.slice(i, i + cycleLength);
    if (cycleBeats.length === 0) break;

    // 1) 选角色 + 找图（严格分层路径）
    let cycleImages: { p03: ImageResource; p02: ImageResource; p01: ImageResource } | null = null;
    for (let j = 0; j < availableRoleIds.length; j++) {
      const selectedRoleId = availableRoleIds[(roleIndex + j) % availableRoleIds.length];
      cycleImages = findImagesForCycle(selectedRoleId, images);
      if (cycleImages) {
        roleIndex = (roleIndex + j + 1);
        break;
      }
    }
    if (!cycleImages) {
      console.warn(`Could not find matching images for any available role for cycle starting at beat ${i+1}. Skipping cycle.`);
      continue;
    }

    const { p03, p02, p01 } = cycleImages;

    // 2) 映射 6-beat 模式
    const t1 = cycleBeats[0]?.timestamp;
    const t2 = cycleBeats[1]?.timestamp;
    const t3 = cycleBeats[2]?.timestamp;
    const t4 = cycleBeats[3]?.timestamp;
    const t5 = cycleBeats[4]?.timestamp;
    const t6 = cycleBeats[5]?.timestamp;
    const nextCycleStart = beats[i + cycleLength]?.timestamp ?? beats[beats.length - 1].timestamp + 1;

    // Enter
    if (t1) {
      timeline.push({
        type: 'Enter',
        layer: 'P03',
        image: p03, // ✅ 各自图层的原始 ImageResource（带各自目录路径）
        startTime: t1,
        endTime: t4 ?? nextCycleStart,
        animation: { id: 'M0004', duration: cycleBeats[0].interval },
        vfx: { type: 'Gaussian', intensity: 1.0 }
      });
    }
    if (t2) {
      timeline.push({
        type: 'Enter',
        layer: 'P02',
        image: p02, // ✅
        startTime: t2,
        endTime: t5 ?? nextCycleStart,
        animation: { id: 'M0004', duration: cycleBeats[1].interval }
      });
    }
    if (t3) {
      timeline.push({
        type: 'Enter',
        layer: 'P01',
        image: p01, // ✅
        startTime: t3,
        endTime: t6 ?? nextCycleStart,
        animation: { id: 'M0008', duration: cycleBeats[2].interval }
      });
    }

    // Exit（快速）
    if (t4) {
      timeline.push({
        type: 'Exit',
        layer: 'P03',
        image: p03,
        startTime: t4,
        endTime: t4 + (cycleBeats[3].interval > 0.5 ? 0.5 : cycleBeats[3].interval),
        animation: { id: 'M0004', duration: cycleBeats[3].interval }
      });
    }
    if (t5) {
      timeline.push({
        type: 'Exit',
        layer: 'P02',
        image: p02,
        startTime: t5,
        endTime: t5 + (cycleBeats[4].interval > 0.5 ? 0.5 : cycleBeats[4].interval),
        animation: { id: 'M0004', duration: cycleBeats[4].interval }
      });
    }
    if (t6) {
      timeline.push({
        type: 'Exit',
        layer: 'P01',
        image: p01,
        startTime: t6,
        endTime: t6 + (cycleBeats[5].interval > 0.5 ? 0.5 : cycleBeats[5].interval),
        animation: { id: 'M0008', duration: cycleBeats[5].interval }
      });
    }
  }

  // 时间排序
  return timeline.sort((a, b) => a.startTime - b.startTime);
}
