'use server';

export async function searchYoutube(query: string): Promise<string[]> {
  // This is a mock implementation.
  // In a real application, this would call the YouTube Data API.
  const queryLower = query.toLowerCase();

  if (queryLower.includes('react')) {
    return [
      'https://www.youtube.com/watch?v=SqcY0GlETPk', // React in 100 Seconds
      'https://www.youtube.com/watch?v=bMknfKXIFA8', // React Full Course
      'https://www.youtube.com/watch?v=Nqdp_s8YvPA', // React Native Crash Course
    ];
  }
  if (queryLower.includes('next.js') || queryLower.includes('nextjs')) {
    return [
      'https://www.youtube.com/watch?v=1T31Gg4g_Q0', // Next.js in 100 seconds
      'https://www.youtube.com/watch?v=7y2nL2YjppQ', // Complete Next.js course
      'https://www.youtube.com/watch?v=uQe-1_pcw2I', // Next.js 14 tutorial
    ];
  }
  if (queryLower.includes('javascript') || queryLower.includes('js')) {
     return [
      'https://www.youtube.com/watch?v=W6NZfCO5e-8', // Javascript full course
      'https://www.youtube.com/watch?v=jS4aFq5-91M', // Javascript tutorial for beginners
      'https://www.youtube.com/watch?v=PkZNo7MFNFg', // Javascript programming full course
    ];
  }
  
  // A default set of educational videos for generic queries
  return [
    'https://www.youtube.com/watch?v=iG9CE55wbtY', // How to learn to code
    'https://www.youtube.com/watch?v=zOjov-2OZ0E', // How to learn anything
    'https://www.youtube.com/watch?v=k9_s-a7mX_Q', // Free computer science courses
  ];
}
