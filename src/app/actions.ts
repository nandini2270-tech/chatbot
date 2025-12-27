'use server';

import { intelligentWebSearchAndAggregation } from '@/ai/flows/intelligent-web-search-and-aggregation';
import type { Message } from '@/lib/types';

export async function getResponse(question: string): Promise<Message> {
  try {
    const result = await intelligentWebSearchAndAggregation({ query: question });

    if (!result.answer || result.answer.trim() === '') {
      return {
        id: crypto.randomUUID(),
        role: 'assistant',
        content: "I couldn't find a specific answer, but here are some YouTube videos that might be relevant to your query.",
        youtubeSuggestions: result.youtubeVideoSuggestions,
      }
    }

    return {
      id: crypto.randomUUID(),
      role: 'assistant',
      content: result.answer,
      youtubeSuggestions: result.youtubeVideoSuggestions,
    };
  } catch (e) {
    console.error(e);
    return {
      id: crypto.randomUUID(),
      role: 'assistant',
      content: 'Sorry, I had some trouble processing your request. Please try again.',
    };
  }
}
