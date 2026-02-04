export async function callGetRandomStory(): Promise<any> {
  try {
    return Promise.resolve({
      id: 'story_555',
      title: 'A Wild Adventure',
      content: 'Once upon a time...',
    });
  } catch (error) {
    console.error('Error en callGetRandomStory:', error);
    throw error;
  }
}