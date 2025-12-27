'use server';

export async function searchYoutube(query: string): Promise<string[]> {
  // This is a mock implementation.
  // In a real application, this would call the YouTube Data API.
  // We return a list of video URLs.
  if (query.toLowerCase().includes('react')) {
    return [
      'https://www.youtube.com/watch?v=SqcY0GlETPk', // React in 100 Seconds
      'https://www.youtube.com/watch?v=bMknfKXIFA8', // React Full Course
      'https://www.youtube.com/watch?v=Nqdp_s8YvPA' // React Native Crash Course
    ];
  }
  return [
    'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    'https://www.youtube.com/watch?v=k_0-l_p2NDc',
    'https://www.youtube.com/watch?v=h-K2Mso_t4g'
  ];
}
