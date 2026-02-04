import { IChapter } from './P_3_C_34_inside_Obj';

// Mock API for GetStoryChapters
export async function getStoryChaptersApi(): Promise<{ success: boolean; data: IChapter[] }> {
  console.log("API: Fetching chapters...");
  await new Promise(resolve => setTimeout(resolve, 500));
  const chapters: IChapter[] = [
    { id: 'c1', name: 'Chapter 1: The Beginning', isUnlocked: true },
    { id: 'c2', name: 'Chapter 2: The Journey', isUnlocked: true },
    { id: 'c3', name: 'Chapter 3: The Climax', isUnlocked: false },
    { id: 'c4', name: 'Chapter 4: The Resolution', isUnlocked: false },
  ];
  return { success: true, data: chapters };
}

// Mock API for ValidateChapterAccess
export async function validateChapterAccessApi(chapterId: string | number): Promise<{ success: boolean; data: { chapterId: string | number; isUnlocked: boolean } }> {
  console.log(`API: Validating access for chapter ${chapterId}...`);
  await new Promise(resolve => setTimeout(resolve, 300));
  const isUnlocked = chapterId === 'c1' || chapterId === 'c2';
  return { success: true, data: { chapterId, isUnlocked } };
}