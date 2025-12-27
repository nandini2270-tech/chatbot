'use server';
/**
 * @fileOverview This file defines a Genkit flow for answering user questions related to studies, topics, and coding courses.
 *
 * - intelligentWebSearchAndAggregation - A function that handles the question answering process using web search and suggesting YouTube videos.
 * - IntelligentWebSearchAndAggregationInput - The input type for the intelligentWebSearchAndAggregation function.
 * - IntelligentWebSearchAndAggregationOutput - The return type for the intelligentWebSearchAndAggregation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import { searchYoutube } from '@/services/youtube-search';
import { webSearch } from '@/services/web-search';

const IntelligentWebSearchAndAggregationInputSchema = z.object({
  query: z.string().describe('The user query related to studies, topics, or coding courses.'),
});
export type IntelligentWebSearchAndAggregationInput = z.infer<
  typeof IntelligentWebSearchAndAggregationInputSchema
>;

const IntelligentWebSearchAndAggregationOutputSchema = z.object({
  answer: z.string().describe('The answer to the user query.'),
  youtubeVideoSuggestions: z.array(z.string()).describe('The URLs of relevant YouTube videos.'),
});
export type IntelligentWebSearchAndAggregationOutput = z.infer<
  typeof IntelligentWebSearchAndAggregationOutputSchema
>;

export async function intelligentWebSearchAndAggregation(
  input: IntelligentWebSearchAndAggregationInput
): Promise<IntelligentWebSearchAndAggregationOutput> {
  return intelligentWebSearchAndAggregationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'intelligentWebSearchAndAggregationPrompt',
  input: {
    schema: IntelligentWebSearchAndAggregationInputSchema,
  },
  output: {
    schema: IntelligentWebSearchAndAggregationOutputSchema,
  },
  prompt: `You are an expert AI assistant designed to answer questions related to studies, topics, and coding courses.
  Use the provided web search results to formulate a comprehensive and accurate answer to the user's query.
  Also, suggest relevant YouTube videos that can further help the user understand the topic.

  User Query: {{{query}}}
  Web Search Results: {{{webSearchResults}}}

  Answer:{
    "answer": "",
    "youtubeVideoSuggestions": []
  }
  `,
});

const intelligentWebSearchAndAggregationFlow = ai.defineFlow(
  {
    name: 'intelligentWebSearchAndAggregationFlow',
    inputSchema: IntelligentWebSearchAndAggregationInputSchema,
    outputSchema: IntelligentWebSearchAndAggregationOutputSchema,
  },
  async input => {
    const webSearchResults = await webSearch(input.query);
    const youtubeVideos = await searchYoutube(input.query);

    const {output} = await prompt({
      ...input,
      webSearchResults,
      youtubeVideoSuggestions: youtubeVideos,
    });

    // If prompt doesn't return YouTube suggestions, populate with the search results.
    if (!output?.youtubeVideoSuggestions || output.youtubeVideoSuggestions.length === 0) {
      output.youtubeVideoSuggestions = youtubeVideos;
    }
    return output!;
  }
);
