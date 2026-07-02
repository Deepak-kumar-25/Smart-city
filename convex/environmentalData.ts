import { query } from "./_generated/server";

export const getEnvironmentalData = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db
      .query("environmentalData")
      .withIndex("by_timestamp")
      .order("desc")
      .take(10);
  },
});
