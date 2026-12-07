import { TavilySearch } from "@langchain/tavily";



// tavily search data from internet the data which can be used for agents like search, chat, coding, pdf, ppt, vision etc.
export const searchTool = new TavilySearch({
  maxResults: 5,
  topic: "general",
  includeImages:true
});