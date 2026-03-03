import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export interface SEOOption {
  title: string;
  description: string;
  hashtags: string[];
  cta: string;
}

export interface SEOResponse {
  options: SEOOption[];
  suggestedKeywords: string[];
}

export async function generateYouTubeSEO(topic: string, keywords: string): Promise<SEOResponse> {
  const prompt = `
    You are a YouTube SEO expert. 
    Topic: ${topic}
    Target Keywords: ${keywords}
    
    Generate 3 distinct options for a YouTube video. Each option must include:
    1. A click-worthy, SEO-optimized title.
    2. A detailed video description (at least 200 words) that naturally incorporates the keywords.
    3. 5-10 relevant hashtags.
    4. A clear call to action (CTA) like "Subscribe for more", "Check the link in bio", etc.
    
    Also, suggest 10 additional high-volume keywords related to the topic.
    
    Return the result in JSON format.
  `;

  const response = await ai.models.generateContent({
    model: "gemini-3.1-pro-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          options: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                description: { type: Type.STRING },
                hashtags: { type: Type.ARRAY, items: { type: Type.STRING } },
                cta: { type: Type.STRING },
              },
              required: ["title", "description", "hashtags", "cta"],
            },
          },
          suggestedKeywords: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
          },
        },
        required: ["options", "suggestedKeywords"],
      },
    },
  });

  try {
    return JSON.parse(response.text || "{}");
  } catch (e) {
    console.error("Failed to parse SEO response", e);
    throw new Error("Invalid response from AI");
  }
}

export interface KeywordData {
  keyword: string;
  volume: string;
  competition: 'Low' | 'Medium' | 'High';
  relevance: number;
}

export interface RankingVideo {
  title: string;
  channel: string;
  views: string;
  publishedAt: string;
  url: string;
}

export interface KeywordResearchResponse {
  relatedKeywords: KeywordData[];
  topVideos: RankingVideo[];
}

export interface CompetitorReport {
  channelName: string;
  subscribers: string;
  totalViews: string;
  popularVideos: RankingVideo[];
  engagementRate: string;
  estimatedMonthlyEarnings: string;
  growthTrend: string;
  strengths: string[];
  weaknesses: string[];
  lastUploadDate: string;
  averageViewsLatest: string;
  rankingKeywords: string[];
}

export async function performKeywordResearch(seed: string): Promise<KeywordResearchResponse> {
  const prompt = `
    Perform deep keyword research for the seed keyword: "${seed}".
    1. Find 10-15 related keywords with estimated monthly search volume and competition level (Low, Medium, High).
    2. Identify the top 5 ranking YouTube videos for this keyword currently.
    
    Use real-time data from Google Search.
  `;

  const response = await ai.models.generateContent({
    model: "gemini-3.1-pro-preview",
    contents: prompt,
    config: {
      tools: [{ googleSearch: {} }],
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          relatedKeywords: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                keyword: { type: Type.STRING },
                volume: { type: Type.STRING },
                competition: { type: Type.STRING, enum: ["Low", "Medium", "High"] },
                relevance: { type: Type.NUMBER },
              },
              required: ["keyword", "volume", "competition", "relevance"],
            },
          },
          topVideos: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                channel: { type: Type.STRING },
                views: { type: Type.STRING },
                publishedAt: { type: Type.STRING },
                url: { type: Type.STRING },
              },
              required: ["title", "channel", "views", "publishedAt", "url"],
            },
          },
        },
        required: ["relatedKeywords", "topVideos"],
      },
    },
  });

  return JSON.parse(response.text || "{}");
}

export async function analyzeCompetitor(channelUrl: string): Promise<CompetitorReport> {
  const prompt = `
    Analyze the YouTube channel at this URL: "${channelUrl}".
    Provide a detailed report including:
    1. Channel Name, Subscriber count, and Total Views.
    2. Top 3 most popular/recent high-performing videos.
    3. Estimated engagement rate and estimated monthly earnings based on view counts.
    4. Subscriber growth trends (e.g., "Rapidly growing", "Stable").
    5. A list of 3 strengths and 3 weaknesses of their content strategy.
    6. The date of their most recent video upload.
    7. The average view count for their 5 most recent videos.
    8. A list of 10-15 keywords this channel is likely ranking for or targeting based on their content.
    
    Use real-time data from Google Search to find current stats.
  `;

  const response = await ai.models.generateContent({
    model: "gemini-3.1-pro-preview",
    contents: prompt,
    config: {
      tools: [{ googleSearch: {} }],
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          channelName: { type: Type.STRING },
          subscribers: { type: Type.STRING },
          totalViews: { type: Type.STRING },
          popularVideos: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                views: { type: Type.STRING },
                url: { type: Type.STRING },
              },
              required: ["title", "views", "url"],
            },
          },
          engagementRate: { type: Type.STRING },
          estimatedMonthlyEarnings: { type: Type.STRING },
          growthTrend: { type: Type.STRING },
          strengths: { type: Type.ARRAY, items: { type: Type.STRING } },
          weaknesses: { type: Type.ARRAY, items: { type: Type.STRING } },
          lastUploadDate: { type: Type.STRING },
          averageViewsLatest: { type: Type.STRING },
          rankingKeywords: { type: Type.ARRAY, items: { type: Type.STRING } },
        },
        required: [
          "channelName", "subscribers", "totalViews", "popularVideos", 
          "engagementRate", "estimatedMonthlyEarnings", "growthTrend", 
          "strengths", "weaknesses", "lastUploadDate", "averageViewsLatest",
          "rankingKeywords"
        ],
      },
    },
  });

  return JSON.parse(response.text || "{}");
}
