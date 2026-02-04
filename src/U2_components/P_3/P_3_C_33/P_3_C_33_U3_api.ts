export async function fetchChaptersApi(): Promise<any> {
  const mockChapters = [
    { id: 'ch1', title: 'Chapter 1' },
    { id: 'ch2', title: 'Chapter 2' },
    { id: 'ch3', title: 'Chapter 3' },
  ];
  await new Promise(resolve => setTimeout(resolve, 500));
  return { success: true, data: mockChapters };
}

export async function validateChapterApi(payload: { id: string }): Promise<any> {
  await new Promise(resolve => setTimeout(resolve, 500));
  return { success: true, data: { id: payload.id, status: 'unlocked' } };
}