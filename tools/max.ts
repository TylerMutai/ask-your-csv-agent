import {tool} from "@openai/agents";
import {z} from "zod/v3";
import parseAndFormatCsvData from "@/utils/parseAndFormatCsvData";

const maxTool = tool({
  name: 'max_tool',
  description: 'Finds the maximum value from a given set of data.',
  parameters: z.object({
    data: z.string(),
    columns: z.array(z.string()),
  }),
  execute: async ({data, columns}) => {

    const records = parseAndFormatCsvData({data, columns});
    const maxValues: { [key: string]: number } = {};
    for (const column of columns) {
      maxValues[column] = records.reduce((acc: number, row: {
        [key: string]: unknown
      }) => Math.max(acc, Number(row[column])), Number(records[0][column]));
    }

    return `Maximum values according to columns: ${JSON.stringify(maxValues)}`;

  },
});


export default maxTool;