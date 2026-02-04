// U9_domain/D2/D2_1_SetResources/D2_1_core.ts

import { MusicResource, ImageResource, ResourceManifest, BeatData } from '../../D2_common_types';;

// Placeholder for a library that reads Excel files (e.g., 'xlsx')
// In a real project, you would import and use the library here.
const readExcelFile = async (path: string): Promise<any[]> => {
  console.log(`Reading Excel file from: ${path}`);
  // Mock data based on user's description
  if (path.endsWith('music.xlsx')) {
    return [{ '音乐ID': '0001_part_1' }, { '音乐ID': '0001_part_2' }];
  }
  if (path.endsWith('Configuration_table.xlsx')) {
    return [
      { '库ID': 'P03', '角色ID': 'R03', '图片ID': 'A1403040200' },
      { '库ID': 'P03', '角色ID': 'R03', '图片ID': 'A1403030600' },
      { '库ID': 'P03', '角色ID': 'R03', '图片ID': 'A1403020100' },
      { '库ID': 'P03', '角色ID': 'R03', '图片ID': 'A1402050300' },
      { '库ID': 'P03', '角色ID': 'R03', '图片ID': 'A1402030100' },
      { '库ID': 'P03', '角色ID': 'R03', '图片ID': 'A1401030600' },

      { '库ID': 'P02', '角色ID': 'R03', '图片ID': 'A1403040200' },
      { '库ID': 'P02', '角色ID': 'R03', '图片ID': 'A1403030600' },
      { '库ID': 'P02', '角色ID': 'R03', '图片ID': 'A1403020100' },
      { '库ID': 'P02', '角色ID': 'R03', '图片ID': 'A1402050300' },
      { '库ID': 'P02', '角色ID': 'R03', '图片ID': 'A1402030100' },
      { '库ID': 'P02', '角色ID': 'R03', '图片ID': 'A1401030600' },

      { '库ID': 'P03', '角色ID': 'R02', '图片ID': 'A0803050400' },
      { '库ID': 'P03', '角色ID': 'R02', '图片ID': 'A0803030100' },
      { '库ID': 'P03', '角色ID': 'R02', '图片ID': 'A0803010600' },
      { '库ID': 'P03', '角色ID': 'R02', '图片ID': 'A0802040300' },
      { '库ID': 'P03', '角色ID': 'R02', '图片ID': 'A0802030600' },
      { '库ID': 'P03', '角色ID': 'R02', '图片ID': 'A0801010300' },

      { '库ID': 'P02', '角色ID': 'R02', '图片ID': 'A0803050400' },
      { '库ID': 'P02', '角色ID': 'R02', '图片ID': 'A0803030100' },
      { '库ID': 'P02', '角色ID': 'R02', '图片ID': 'A0803010600' },
      { '库ID': 'P02', '角色ID': 'R02', '图片ID': 'A0802040300' },
      { '库ID': 'P02', '角色ID': 'R02', '图片ID': 'A0802030600' },
      { '库ID': 'P02', '角色ID': 'R02', '图片ID': 'A0801010300' },

      { '库ID': 'P03', '角色ID': 'R04', '图片ID': 'A2003010100' },
      { '库ID': 'P03', '角色ID': 'R04', '图片ID': 'A2002050500' },
      { '库ID': 'P03', '角色ID': 'R04', '图片ID': 'A2002030200' },
      { '库ID': 'P03', '角色ID': 'R04', '图片ID': 'A2002010100' },
      { '库ID': 'P03', '角色ID': 'R04', '图片ID': 'A2001050300' },
      { '库ID': 'P03', '角色ID': 'R04', '图片ID': 'A2001010500' },

      { '库ID': 'P02', '角色ID': 'R04', '图片ID': 'A2003010100' },
      { '库ID': 'P02', '角色ID': 'R04', '图片ID': 'A2002050500' },
      { '库ID': 'P02', '角色ID': 'R04', '图片ID': 'A2002030200' },
      { '库ID': 'P02', '角色ID': 'R04', '图片ID': 'A2002010100' },
      { '库ID': 'P02', '角色ID': 'R04', '图片ID': 'A2001050300' },
      { '库ID': 'P02', '角色ID': 'R04', '图片ID': 'A2001010500' },

      { '库ID': 'P03', '角色ID': 'R05', '图片ID': 'A2603050300' },
      { '库ID': 'P03', '角色ID': 'R05', '图片ID': 'A2603040200' },
      { '库ID': 'P03', '角色ID': 'R05', '图片ID': 'A2603040100' },
      { '库ID': 'P03', '角色ID': 'R05', '图片ID': 'A2603030300' },
      { '库ID': 'P03', '角色ID': 'R05', '图片ID': 'A2603020500' },
      { '库ID': 'P03', '角色ID': 'R05', '图片ID': 'A2603020300' },
      { '库ID': 'P03', '角色ID': 'R05', '图片ID': 'A2603010100' },
      { '库ID': 'P03', '角色ID': 'R05', '图片ID': 'A2602050400' },
      { '库ID': 'P03', '角色ID': 'R05', '图片ID': 'A2602030500' },
      { '库ID': 'P03', '角色ID': 'R05', '图片ID': 'A2602020100' },

      { '库ID': 'P02', '角色ID': 'R05', '图片ID': 'A2603050300' },
      { '库ID': 'P02', '角色ID': 'R05', '图片ID': 'A2603040200' },
      { '库ID': 'P02', '角色ID': 'R05', '图片ID': 'A2603040100' },
      { '库ID': 'P02', '角色ID': 'R05', '图片ID': 'A2603030300' },
      { '库ID': 'P02', '角色ID': 'R05', '图片ID': 'A2603020500' },
      { '库ID': 'P02', '角色ID': 'R05', '图片ID': 'A2603020300' },
      { '库ID': 'P02', '角色ID': 'R05', '图片ID': 'A2603010100' },
      { '库ID': 'P02', '角色ID': 'R05', '图片ID': 'A2602050400' },
      { '库ID': 'P02', '角色ID': 'R05', '图片ID': 'A2602030500' },
      { '库ID': 'P02', '角色ID': 'R05', '图片ID': 'A2602020100' },

      { '库ID': 'P01', '角色ID': 'R05', '图片ID': 'R05_EM03' },
      { '库ID': 'P01', '角色ID': 'R05', '图片ID': 'R05_EM23' },
      { '库ID': 'P01', '角色ID': 'R05', '图片ID': 'R05_EM16' },
      { '库ID': 'P01', '角色ID': 'R05', '图片ID': 'R05_EM06' },
      { '库ID': 'P01', '角色ID': 'R04', '图片ID': 'R04_EM23' },
      { '库ID': 'P01', '角色ID': 'R04', '图片ID': 'R04_EM16' },
      { '库ID': 'P01', '角色ID': 'R04', '图片ID': 'R04_EM03' },
      { '库ID': 'P01', '角色ID': 'R04', '图片ID': 'R04_EM06' },
      { '库ID': 'P01', '角色ID': 'R03', '图片ID': 'R03_EM06' },
      { '库ID': 'P01', '角色ID': 'R03', '图片ID': 'R03_EM03' },
      { '库ID': 'P01', '角色ID': 'R03', '图片ID': 'R03_EM23' },
      { '库ID': 'P01', '角色ID': 'R03', '图片ID': 'R03_EM16' },
      { '库ID': 'P01', '角色ID': 'R02', '图片ID': 'R02_EM23' },
      { '库ID': 'P01', '角色ID': 'R02', '图片ID': 'R02_EM16' },
      { '库ID': 'P01', '角色ID': 'R02', '图片ID': 'R02_EM06' },
      { '库ID': 'P01', '角色ID': 'R02', '图片ID': 'R02_EM03' },
    ];
  }
  if (path.includes('0001_part_1.xlsx')) {
    // ✅ 补全 29 个卡点（含间隔）
    return [
      { '卡点时间码(s)': 0.864,  '与上一个卡点间隔(s)': 0.864 },
      { '卡点时间码(s)': 1.408,  '与上一个卡点间隔(s)': 0.544 },
      { '卡点时间码(s)': 1.867,  '与上一个卡点间隔(s)': 0.459 },
      { '卡点时间码(s)': 2.325,  '与上一个卡点间隔(s)': 0.459 },
      { '卡点时间码(s)': 2.784,  '与上一个卡点间隔(s)': 0.459 },
      { '卡点时间码(s)': 3.264,  '与上一个卡点间隔(s)': 0.480 },
      { '卡点时间码(s)': 3.701,  '与上一个卡点间隔(s)': 0.437 },
      { '卡点时间码(s)': 4.181,  '与上一个卡点间隔(s)': 0.480 },
      { '卡点时间码(s)': 4.629,  '与上一个卡点间隔(s)': 0.448 },
      { '卡点时间码(s)': 5.099,  '与上一个卡点间隔(s)': 0.469 },
      { '卡点时间码(s)': 5.557,  '与上一个卡点间隔(s)': 0.459 },
      { '卡点时间码(s)': 6.027,  '与上一个卡点间隔(s)': 0.469 },
      { '卡点时间码(s)': 6.475,  '与上一个卡点间隔(s)': 0.448 },
      { '卡点时间码(s)': 6.944,  '与上一个卡点间隔(s)': 0.469 },
      { '卡点时间码(s)': 7.403,  '与上一个卡点间隔(s)': 0.459 },
      { '卡点时间码(s)': 7.861,  '与上一个卡点间隔(s)': 0.459 },
      { '卡点时间码(s)': 8.331,  '与上一个卡点间隔(s)': 0.469 },
      { '卡点时间码(s)': 8.800,  '与上一个卡点间隔(s)': 0.469 },
      { '卡点时间码(s)': 9.248,  '与上一个卡点间隔(s)': 0.448 },
      { '卡点时间码(s)': 9.696,  '与上一个卡点间隔(s)': 0.448 },
      { '卡点时间码(s)': 10.165, '与上一个卡点间隔(s)': 0.469 },
      { '卡点时间码(s)': 10.656, '与上一个卡点间隔(s)': 0.491 },
      { '卡点时间码(s)': 11.093, '与上一个卡点间隔(s)': 0.437 },
      { '卡点时间码(s)': 11.552, '与上一个卡点间隔(s)': 0.459 },
      { '卡点时间码(s)': 12.011, '与上一个卡点间隔(s)': 0.459 },
      { '卡点时间码(s)': 12.491, '与上一个卡点间隔(s)': 0.480 },
      { '卡点时间码(s)': 12.939, '与上一个卡点间隔(s)': 0.448 },
      { '卡点时间码(s)': 13.419, '与上一个卡点间隔(s)': 0.480 },
      { '卡点时间码(s)': 13.856, '与上一个卡点间隔(s)': 0.437 },
    ];
  }
  return [];
};

// Placeholder for file system check
const checkFileExists = async (path: string): Promise<boolean> => {
  console.log(`Checking if file exists: ${path}`);
  return true; // Assume all files exist for this example
}

export interface SetResourcesInput {
  musicId: string;
  basePath: string; // e.g., "D:\\00.前端代码\\Aidoll20250912\\static\\PMV"
}

export async function setResources(input: SetResourcesInput): Promise<ResourceManifest & { beats: BeatData[] }> {
  const { musicId, basePath } = input;

  // 1. Read Configurations
  const musicConfig = await readExcelFile(`${basePath}\\music.xlsx`);
  const imageConfig = await readExcelFile(`${basePath}\\Configuration_table.xlsx`);
  
  // 2. Validate selected music
  const selectedMusic = musicConfig.find(m => m['音乐ID'] === musicId);
  if (!selectedMusic) {
    throw new Error(`Music with ID "${musicId}" not found in music.xlsx`);
  }

  const musicPath = `${basePath}\\Music\\${musicId}.wav`;
  if (!await checkFileExists(musicPath)) {
    throw new Error(`Music file not found at: ${musicPath}`);
  }
  
  // 3. Load beat data
  const beatTablePath = `${basePath}\\Music_table\\${musicId}.xlsx`;
  const beatConfig = await readExcelFile(beatTablePath);
  if (!beatConfig.length) {
    throw new Error(`Beat data not found for music ID "${musicId}" at ${beatTablePath}`);
  }
  const beats: BeatData[] = beatConfig.map(row => ({
    timestamp: row['卡点时间码(s)'],
    interval: row['与上一个卡点间隔(s)'],
  }));

  const musicResource: MusicResource = {
    id: musicId,
    path: musicPath,
    // Mocked values, in reality you'd use a library to read audio metadata
    duration: 15.0, 
    bpm: 133.93,
  };
  
  // 4. Process and validate images
  const images: { P01: ImageResource[], P02: ImageResource[], P03: ImageResource[] } = {
    P01: [], P02: [], P03: []
  };

  for (const row of imageConfig) {
    const libraryId = row['库ID'] as 'P01' | 'P02' | 'P03';
    const roleId = row['角色ID'];
    const imageId = row['图片ID'];

    if (!['P01', 'P02', 'P03'].includes(libraryId) || !roleId || !imageId) {
      console.warn('Skipping invalid row in image config:', row);
      continue;
    }

    const imagePath = `${basePath}\\${libraryId}\\${roleId}\\${imageId}.png`;
    if (await checkFileExists(imagePath)) {
      images[libraryId].push({
        libraryId,
        roleId,
        imageId,
        path: imagePath,
      });
    } else {
      console.warn(`Image file not found, skipping: ${imagePath}`);
    }
  }

  return {
    music: musicResource,
    images,
    beats,
  };
}
