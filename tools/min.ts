import {tool} from "@openai/agents";
import {z} from "zod/v3";
import parseAndFormatCsvData from "@/utils/parseAndFormatCsvData";

const minTool = tool({
  name: 'min_tool',
  description: 'Finds the minimum value from a given set of data.',
  parameters: z.object({
    data: z.string(),
    columns: z.array(z.string()),
  }),
  execute: async ({data, columns}) => {

    const records = parseAndFormatCsvData({data, columns});
    const minValues: { [key: string]: number } = {};
    for (const column of columns) {
      minValues[column] = records.reduce((acc: number, row: {
        [key: string]: unknown
      }) => Math.min(acc, Number(row[column])), Number(records[0][column]));
    }

    return `Minimum values according to columns: ${JSON.stringify(minValues)}`;

  },
});


export default minTool;